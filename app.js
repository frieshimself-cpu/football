/* ============================================================
   FANTASY WORLD CUP — app logic
   Static site: squads are saved in the visitor's browser
   (localStorage). Points & leaderboard come from data.js,
   which the team updates manually after every matchday.
   ============================================================ */

(() => {
  "use strict";

  /* ---------------- helpers ---------------- */
  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];
  const fmtM = (n) => `${n.toFixed(1)}M`;

  const byName = new Map(PLAYERS.map((p) => [p.name, p]));
  const POS_ORDER = ["GK", "DEF", "MID", "FWD"];
  const POS_LABEL = { GK: "Goalkeeper", DEF: "Defender", MID: "Midfielder", FWD: "Forward" };
  const STORAGE_KEY = "fwc_squad_v1";
  const hasPoints = () => Object.keys(PLAYER_POINTS).length > 0;

  // flag duplicate names early — points & saves are keyed by name
  {
    const seen = new Set();
    PLAYERS.forEach((p) => {
      if (seen.has(p.name)) console.warn(`[FWC] duplicate player name in data.js: ${p.name}`);
      seen.add(p.name);
    });
  }

  /* ---------------- state ---------------- */
  const state = {
    picks: [],            // player names
    captain: null,
    vice: null,
    filters: { pos: "ALL", nation: "ALL", q: "", sort: "price-desc" },
  };

  /* ---------------- toast ---------------- */
  const toastEl = $("#toast");
  let toastTimer = null;
  function toast(msg, isError = false) {
    toastEl.textContent = msg;
    toastEl.classList.toggle("is-error", isError);
    toastEl.classList.add("is-show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove("is-show"), 2600);
  }

  /* ---------------- header: ticker, CA, socials ---------------- */
  function initHeader() {
    $("#brandTicker").textContent = CONFIG.ticker;
    $("#buyTicker").textContent = CONFIG.ticker;

    const caText = $("#caText");
    caText.textContent = CONFIG.contractAddress || "TBA";
    $("#caBox").addEventListener("click", () => {
      if (!CONFIG.contractAddress) return toast("Contract address drops soon 👀");
      copyText(CONFIG.contractAddress).then(
        () => toast("Contract address copied ✓"),
        () => toast("Couldn't copy — long-press to select", true)
      );
    });

    const buyBtn = $("#buyBtn");
    if (CONFIG.buyUrl) buyBtn.href = CONFIG.buyUrl;
    else { buyBtn.href = "#prizes"; buyBtn.removeAttribute("target"); }

    const socials = [
      [CONFIG.twitterUrl, "𝕏", "Follow on X"],
      [CONFIG.telegramUrl, "✈", "Join the Telegram"],
    ].filter(([url]) => url);
    const wrap = $("#socialLinks");
    wrap.innerHTML = socials
      .map(([url, icon, label]) => `<a href="${url}" target="_blank" rel="noopener noreferrer" title="${label}" aria-label="${label}">${icon}</a>`)
      .join("");
  }

  function copyText(text) {
    if (navigator.clipboard?.writeText) return navigator.clipboard.writeText(text);
    return new Promise((res, rej) => {
      const ta = document.createElement("textarea");
      ta.value = text;
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      try { document.execCommand("copy") ? res() : rej(); }
      catch (e) { rej(e); }
      finally { ta.remove(); }
    });
  }

  /* ---------------- router ---------------- */
  const VIEWS = ["home", "squad", "scoring", "leaderboard", "prizes"];
  function route() {
    const hash = location.hash.replace("#", "") || "home";
    const view = VIEWS.includes(hash) ? hash : "home";
    VIEWS.forEach((v) => { $(`#view-${v}`).hidden = v !== view; });
    $$(".nav-link").forEach((a) => a.classList.toggle("is-active", a.dataset.nav === view));
    closeSlotMenu();
    window.scrollTo({ top: 0, behavior: "instant" in window ? "instant" : "auto" });
  }

  /* ---------------- countdown ---------------- */
  function initCountdown() {
    const deadline = new Date(CONFIG.deadline).getTime();
    const els = { d: $("#cdDays"), h: $("#cdHours"), m: $("#cdMins"), s: $("#cdSecs") };
    const wrap = $("#countdown");
    const label = $("#deadlineLabel");
    const pad = (n) => String(n).padStart(2, "0");

    function tick() {
      const diff = deadline - Date.now();
      if (diff <= 0) {
        els.d.textContent = "0"; els.h.textContent = "00";
        els.m.textContent = "00"; els.s.textContent = "00";
        wrap.classList.add("is-live");
        label.textContent = "TOURNAMENT LIVE — SQUADS LOCKED";
        return;
      }
      const s = Math.floor(diff / 1000);
      els.d.textContent = String(Math.floor(s / 86400));
      els.h.textContent = pad(Math.floor((s % 86400) / 3600));
      els.m.textContent = pad(Math.floor((s % 3600) / 60));
      els.s.textContent = pad(s % 60);
      requestAnimationFrame(() => setTimeout(tick, 250));
    }
    tick();
  }
  const isLocked = () => Date.now() >= new Date(CONFIG.deadline).getTime();

  /* ---------------- squad maths ---------------- */
  const picksByPos = (pos) => state.picks.filter((n) => byName.get(n)?.pos === pos);
  const spent = () => state.picks.reduce((sum, n) => sum + (byName.get(n)?.price || 0), 0);
  const budgetLeft = () => CONFIG.budget - spent();
  const nationCount = (nat) => state.picks.filter((n) => byName.get(n)?.nation === nat).length;
  const squadSize = () => Object.values(CONFIG.squadShape).reduce((a, b) => a + b, 0);

  function canAdd(player) {
    if (state.picks.includes(player.name)) return "Already in your squad";
    if (picksByPos(player.pos).length >= CONFIG.squadShape[player.pos])
      return `All ${POS_LABEL[player.pos].toLowerCase()} slots are full`;
    if (nationCount(player.nation) >= CONFIG.maxPerNation)
      return `Max ${CONFIG.maxPerNation} players from ${NATIONS[player.nation].name}`;
    if (player.price > budgetLeft())
      return `Over budget — ${fmtM(budgetLeft())} left`;
    return null;
  }

  function addPlayer(name) {
    const player = byName.get(name);
    if (!player) return;
    const err = canAdd(player);
    if (err) return toast(err, true);
    state.picks.push(name);
    if (state.picks.length === squadSize()) toast("Squad complete! Pick a captain, then save 🏆");
    renderAll();
  }

  function removePlayer(name) {
    state.picks = state.picks.filter((n) => n !== name);
    if (state.captain === name) state.captain = null;
    if (state.vice === name) state.vice = null;
    renderAll();
  }

  function setCaptain(name) {
    if (state.vice === name) state.vice = null;
    state.captain = name;
    toast(`${name} is your captain — double points 🅒`);
    renderAll();
  }

  function setVice(name) {
    if (state.captain === name) state.captain = null;
    state.vice = name;
    toast(`${name} is your vice-captain`);
    renderAll();
  }

  /* points: full squad scores; captain ×2 (vice steps in if the
     captain never features, i.e. has no entry in PLAYER_POINTS) */
  function squadPoints() {
    if (!hasPoints()) return null;
    let total = state.picks.reduce((sum, n) => sum + (PLAYER_POINTS[n] || 0), 0);
    const capPlayed = state.captain && state.captain in PLAYER_POINTS;
    const armband = capPlayed ? state.captain : state.vice;
    if (armband) total += PLAYER_POINTS[armband] || 0;
    return total;
  }

  /* ---------------- pitch ---------------- */
  function renderPitch() {
    POS_ORDER.forEach((pos) => {
      const row = $(`.pitch-row[data-row="${pos}"]`);
      const picked = picksByPos(pos);
      const slots = [];
      for (let i = 0; i < CONFIG.squadShape[pos]; i++) {
        const name = picked[i];
        slots.push(name ? filledSlot(name) : emptySlot(pos));
      }
      row.innerHTML = slots.join("");
    });

    $$(".slot.is-filled", $("#pitch")).forEach((el) => {
      el.addEventListener("click", (e) => openSlotMenu(e.currentTarget));
    });
    $$(".slot.is-empty", $("#pitch")).forEach((el) => {
      el.addEventListener("click", () => {
        setPosFilter(el.dataset.pos);
        $("#marketSearch").focus({ preventScroll: true });
        $(".market").scrollIntoView({ behavior: "smooth", block: "nearest" });
      });
    });
  }

  function filledSlot(name) {
    const p = byName.get(name);
    const nat = NATIONS[p.nation];
    const cap = state.captain === name ? `<span class="slot-cap">C</span>`
      : state.vice === name ? `<span class="slot-cap is-vice">V</span>` : "";
    const pts = hasPoints() ? `<span>${PLAYER_POINTS[name] || 0}pts</span>` : "";
    return `
      <button type="button" class="slot is-filled" data-name="${escAttr(name)}" style="--nat:${nat.c}">
        <span class="slot-jersey">👕${cap}<span class="slot-pos">${p.pos}</span></span>
        <span class="slot-name">${esc(shortName(name))}</span>
        <span class="slot-meta"><span class="m-nat">${p.nation}</span><span>${fmtM(p.price)}</span>${pts}</span>
      </button>`;
  }

  function emptySlot(pos) {
    return `
      <button type="button" class="slot is-empty" data-pos="${pos}">
        <span class="slot-jersey">＋<span class="slot-pos">${pos}</span></span>
        <span class="slot-name">Add ${pos}</span>
        <span class="slot-meta">— —</span>
      </button>`;
  }

  function shortName(name) {
    if (name.length <= 14) return name;
    const parts = name.split(" ");
    if (parts.length === 1) return name;
    return `${parts[0][0]}. ${parts.slice(1).join(" ")}`;
  }

  const esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  const escAttr = (s) => esc(s).replace(/"/g, "&quot;");

  /* slot popover menu */
  const slotMenu = $("#slotMenu");
  function openSlotMenu(slotEl) {
    const name = slotEl.dataset.name;
    slotMenu.innerHTML = `
      <p class="menu-title">${esc(name)}</p>
      <button type="button" data-act="captain">🅒 Make captain</button>
      <button type="button" data-act="vice">Ⓥ Make vice-captain</button>
      <button type="button" data-act="remove" class="danger">✕ Remove from squad</button>`;
    slotMenu.hidden = false;
    const r = slotEl.getBoundingClientRect();
    const mw = 200;
    let left = window.scrollX + r.left + r.width / 2 - mw / 2;
    left = Math.max(10, Math.min(left, window.scrollX + window.innerWidth - mw - 10));
    slotMenu.style.left = `${left}px`;
    slotMenu.style.top = `${window.scrollY + r.bottom + 8}px`;
    slotMenu.querySelector('[data-act="captain"]').onclick = () => { closeSlotMenu(); setCaptain(name); };
    slotMenu.querySelector('[data-act="vice"]').onclick = () => { closeSlotMenu(); setVice(name); };
    slotMenu.querySelector('[data-act="remove"]').onclick = () => { closeSlotMenu(); removePlayer(name); };
  }
  function closeSlotMenu() { slotMenu.hidden = true; }
  document.addEventListener("click", (e) => {
    if (!slotMenu.hidden && !slotMenu.contains(e.target) && !e.target.closest(".slot.is-filled")) closeSlotMenu();
  });
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") closeSlotMenu(); });
  window.addEventListener("scroll", closeSlotMenu, { passive: true });

  /* ---------------- builder bar ---------------- */
  function renderBar() {
    const left = budgetLeft();
    const el = $("#budgetLeft");
    el.textContent = fmtM(left);
    el.classList.toggle("is-over", left < 0);
    const fill = $("#budgetFill");
    fill.style.width = `${Math.min(100, (spent() / CONFIG.budget) * 100)}%`;
    fill.classList.toggle("is-over", left < 0);
    $("#pickCount").textContent = `${state.picks.length} / ${squadSize()}`;
    const pts = squadPoints();
    $("#squadPoints").textContent = pts === null ? "—" : pts;
  }

  /* ---------------- market ---------------- */
  function initMarketControls() {
    $("#posTabs").addEventListener("click", (e) => {
      const btn = e.target.closest(".pos-tab");
      if (btn) setPosFilter(btn.dataset.pos);
    });
    const natSel = $("#nationFilter");
    const nations = [...new Set(PLAYERS.map((p) => p.nation))]
      .map((code) => ({ code, name: NATIONS[code].name }))
      .sort((a, b) => a.name.localeCompare(b.name));
    natSel.insertAdjacentHTML("beforeend",
      nations.map((n) => `<option value="${n.code}">${n.name}</option>`).join(""));
    natSel.addEventListener("change", () => { state.filters.nation = natSel.value; renderMarket(); });
    $("#sortSelect").addEventListener("change", (e) => { state.filters.sort = e.target.value; renderMarket(); });
    $("#marketSearch").addEventListener("input", (e) => { state.filters.q = e.target.value.trim().toLowerCase(); renderMarket(); });
    $("#marketList").addEventListener("click", (e) => {
      const btn = e.target.closest(".mk-add");
      if (btn && !btn.disabled) addPlayer(btn.dataset.name);
    });
  }

  function setPosFilter(pos) {
    state.filters.pos = pos;
    $$(".pos-tab").forEach((t) => t.classList.toggle("is-active", t.dataset.pos === pos));
    renderMarket();
  }

  function renderMarket() {
    const { pos, nation, q, sort } = state.filters;
    let list = PLAYERS.filter((p) =>
      (pos === "ALL" || p.pos === pos) &&
      (nation === "ALL" || p.nation === nation) &&
      (!q || p.name.toLowerCase().includes(q) || NATIONS[p.nation].name.toLowerCase().includes(q) || p.nation.toLowerCase().includes(q))
    );

    const sorters = {
      "price-desc": (a, b) => b.price - a.price || a.name.localeCompare(b.name),
      "price-asc": (a, b) => a.price - b.price || a.name.localeCompare(b.name),
      "name": (a, b) => a.name.localeCompare(b.name),
      "points": (a, b) => (PLAYER_POINTS[b.name] || 0) - (PLAYER_POINTS[a.name] || 0) || b.price - a.price,
    };
    list.sort(sorters[sort] || sorters["price-desc"]);

    const showPts = hasPoints();
    $("#marketList").innerHTML = list.map((p) => {
      const picked = state.picks.includes(p.name);
      const err = picked ? "In your squad" : canAdd(p);
      const pts = showPts ? `<span class="mk-pts">${PLAYER_POINTS[p.name] || 0} pts</span>` : "";
      return `
        <li class="mk-row ${picked ? "is-picked" : ""}" style="--nat:${NATIONS[p.nation].c}">
          <span class="mk-nat">${p.nation}</span>
          <span class="mk-main">
            <span class="mk-name">${esc(p.name)}</span>
            <span class="mk-sub">${POS_LABEL[p.pos]} · ${NATIONS[p.nation].name}</span>
          </span>
          ${pts}
          <span class="mk-price">${p.price.toFixed(1)}</span>
          <button type="button" class="mk-add" data-name="${escAttr(p.name)}"
            ${err ? `disabled title="${escAttr(err)}"` : `title="Add to squad"`}>${picked ? "✓" : "+"}</button>
        </li>`;
    }).join("") + `<li class="market-count">${list.length} players</li>`;
  }

  /* ---------------- autofill / clear ---------------- */
  function autofill() {
    const minPrice = {};
    POS_ORDER.forEach((pos) => {
      minPrice[pos] = Math.min(...PLAYERS.filter((p) => p.pos === pos).map((p) => p.price));
    });

    for (let attempt = 0; attempt < 40; attempt++) {
      const picks = [...state.picks];
      const counts = {};
      picks.forEach((n) => { const nat = byName.get(n).nation; counts[nat] = (counts[nat] || 0) + 1; });
      let left = CONFIG.budget - picks.reduce((s, n) => s + byName.get(n).price, 0);

      const need = [];
      POS_ORDER.forEach((pos) => {
        const have = picks.filter((n) => byName.get(n).pos === pos).length;
        for (let i = have; i < CONFIG.squadShape[pos]; i++) need.push(pos);
      });
      need.sort(() => Math.random() - 0.5);

      let ok = true;
      for (let i = 0; i < need.length; i++) {
        const pos = need[i];
        const minRest = need.slice(i + 1).reduce((s, p2) => s + minPrice[p2], 0);
        const options = PLAYERS.filter((p) =>
          p.pos === pos &&
          !picks.includes(p.name) &&
          (counts[p.nation] || 0) < CONFIG.maxPerNation &&
          p.price <= left - minRest
        );
        if (!options.length) { ok = false; break; }
        const pick = options[Math.floor(Math.random() * options.length)];
        picks.push(pick.name);
        counts[pick.nation] = (counts[pick.nation] || 0) + 1;
        left -= pick.price;
      }

      if (ok) {
        state.picks = picks;
        if (!state.captain) {
          state.captain = [...picks].sort((a, b) => byName.get(b).price - byName.get(a).price)[0];
        }
        toast("Squad auto-filled ⚡ Tweak it, then save");
        renderAll();
        return;
      }
    }
    toast("Couldn't auto-fill around your picks — free up some budget", true);
  }

  function clearSquad() {
    state.picks = [];
    state.captain = null;
    state.vice = null;
    renderAll();
    toast("Squad cleared");
  }

  /* ---------------- save / share ---------------- */
  function loadSaved() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return;
      const data = JSON.parse(raw);
      state.picks = (data.picks || []).filter((n) => byName.has(n));
      state.captain = byName.has(data.captain) ? data.captain : null;
      state.vice = byName.has(data.vice) ? data.vice : null;
      $("#teamName").value = data.teamName || "";
      $("#walletAddr").value = data.wallet || "";
      if (state.picks.length) {
        const status = $("#saveStatus");
        status.textContent = `Loaded your saved squad ✓ (${new Date(data.savedAt).toLocaleString()})`;
      }
    } catch (e) { console.warn("[FWC] could not load saved squad", e); }
  }

  function saveSquad(e) {
    e.preventDefault();
    const status = $("#saveStatus");
    const fail = (msg) => { status.textContent = msg; status.classList.add("is-error"); toast(msg, true); };
    status.classList.remove("is-error");

    const teamName = $("#teamName").value.trim();
    const wallet = $("#walletAddr").value.trim();

    if (state.picks.length !== squadSize()) return fail(`Pick all ${squadSize()} players first — you have ${state.picks.length}.`);
    if (budgetLeft() < 0) return fail("You're over budget.");
    if (!state.captain) return fail("Pick a captain — tap a player on the pitch.");
    if (!teamName) return fail("Give your team a name.");
    if (wallet && !/^[1-9A-HJ-NP-Za-km-z]{32,44}$/.test(wallet))
      return fail("That doesn't look like a Solana address — check it (prizes are paid there).");

    const payload = {
      picks: state.picks, captain: state.captain, vice: state.vice,
      teamName, wallet, savedAt: new Date().toISOString(),
    };
    localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));

    status.textContent = wallet
      ? "Squad saved ✓ You're in — prize share lands in that wallet if you finish top 10."
      : "Squad saved ✓ Add your SOL wallet before the Final so we can pay you if you win!";
    toast(isLocked() ? "Saved — note: the deadline has passed ⏰" : "Squad saved ✓ Good luck, manager 🏆");
  }

  function shareSquad() {
    if (!state.picks.length) return toast("Pick some players first", true);
    const teamName = $("#teamName").value.trim() || "My squad";
    const lines = [`🏆 FANTASY WORLD CUP 2026 — ${teamName}`, ""];
    POS_ORDER.forEach((pos) => {
      const names = picksByPos(pos).map((n) => {
        const tag = n === state.captain ? " (C)" : n === state.vice ? " (V)" : "";
        return `${shortName(n)}${tag}`;
      });
      if (names.length) lines.push(`${pos}: ${names.join(", ")}`);
    });
    lines.push("", `💰 ${fmtM(spent())} of ${fmtM(CONFIG.budget)} · ${CONFIG.ticker}`);
    const pts = squadPoints();
    if (pts !== null) lines.push(`📈 ${pts} pts`);
    copyText(lines.join("\n")).then(
      () => toast("Squad copied — paste it in the Telegram 📋"),
      () => toast("Couldn't copy on this browser", true)
    );
  }

  /* ---------------- scoring table ---------------- */
  function renderScoring() {
    $("#scoreRows").innerHTML = SCORING.map((r) => {
      const minus = r.pts.startsWith("-");
      return `<tr><td>${r.action}</td><td class="score-pts ${minus ? "is-minus" : "is-plus"}">${r.pts}</td></tr>`;
    }).join("");
  }

  /* ---------------- leaderboard ---------------- */
  function renderLeaderboard() {
    const table = $("#lbTable");
    const empty = $("#lbEmpty");
    if (!LEADERBOARD.length) { table.style.display = "none"; empty.style.display = ""; return; }
    table.style.display = "";
    empty.style.display = "none";
    const medals = ["🥇", "🥈", "🥉"];
    $("#lbRows").innerHTML = [...LEADERBOARD]
      .sort((a, b) => (a.rank || 99) - (b.rank || 99))
      .map((row) => {
        const medal = row.rank <= 3 ? `<span class="lb-medal">${medals[row.rank - 1]}</span>` : "";
        const prize = row.rank <= PRIZE_SPLIT.length ? `${PRIZE_SPLIT[row.rank - 1]}%` : "—";
        return `<tr class="${row.rank <= 3 ? "lb-top" : ""}">
          <td class="lb-rank">${medal}${row.rank}</td>
          <td>${esc(row.team)}</td>
          <td class="lb-manager">${esc(row.manager || "")}</td>
          <td class="lb-pts">${row.points}</td>
          <td class="lb-prize">${prize}</td>
        </tr>`;
      }).join("");
  }

  /* ---------------- prizes ---------------- */
  function renderPrizes() {
    $("#poolNote").textContent = CONFIG.prizePoolNote;
    $("#payoutNote").textContent = CONFIG.payoutNote;
    $$(".prize-ticker").forEach((el) => (el.textContent = CONFIG.ticker));
    const max = PRIZE_SPLIT[0];
    const suffix = ["st", "nd", "rd"];
    $("#prizeRows").innerHTML = PRIZE_SPLIT.map((pct, i) => `
      <tr>
        <td class="pz-rank">${i + 1}${suffix[i] || "th"} place</td>
        <td class="pz-bar-cell"><div class="pz-bar" style="width:${(pct / max) * 100}%"></div></td>
        <td class="pz-share">${pct}%</td>
      </tr>`).join("");
  }

  /* ---------------- render all ---------------- */
  function renderAll() {
    renderBar();
    renderPitch();
    renderMarket();
  }

  /* ---------------- init ---------------- */
  function init() {
    initHeader();
    initCountdown();
    initMarketControls();
    renderScoring();
    renderLeaderboard();
    renderPrizes();
    loadSaved();
    renderAll();

    $("#savePanel").addEventListener("submit", saveSquad);
    $("#shareBtn").addEventListener("click", shareSquad);
    $("#autofillBtn").addEventListener("click", autofill);
    $("#clearBtn").addEventListener("click", clearSquad);

    window.addEventListener("hashchange", route);
    route();
  }

  document.addEventListener("DOMContentLoaded", init);
})();
