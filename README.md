# ⚽ Fantasy World Cup 2026

Fantasy football for the **United 2026** World Cup (June 11 – July 19), built for the
**$FANTASY** community. Managers pick a 15-man squad, score points all tournament, and the
**top 10 on the leaderboard split the creator-fee prize pool** — paid out manually by the team.

100% static site — no backend, no build step. Host it on GitHub Pages, Netlify, Vercel, anywhere.

## Files

| File | What it is |
|---|---|
| `index.html` | The whole site (home, squad builder, scoring, leaderboard, prizes) |
| `styles.css` | Theme — navy / gold / neon, matching the project artwork |
| `app.js` | Game logic (budget, squad rules, captain, saving, points) |
| `data.js` | **The only file you ever need to edit** |
| `media/shield.svg` | Logo |

## Game rules (as shipped)

- 15 players: **2 GK · 5 DEF · 5 MID · 3 FWD**
- **100.0M** budget · max **3 players per nation**
- Captain scores **double** (vice-captain takes over if the captain never plays)
- Unlimited edits until the opener on June 11, then squads lock
- All 15 players score — see the Scoring page for the points table

Squads are saved in each visitor's browser (`localStorage`) along with their team name
and SOL wallet. Points and the global leaderboard are driven by `data.js`, which you
update by hand.

## How to run it (your weekly routine)

Everything lives at the top and bottom of **`data.js`**:

1. **Launch day** — fill in `CONFIG`:
   - `contractAddress` — paste the CA (shows "TBA" until you do)
   - `buyUrl`, `twitterUrl`, `telegramUrl` — your links
   - `ticker` — if it's not `$FANTASY`
2. **Collect entries** — have holders post their squad in your Telegram/X using the
   site's **"Copy squad"** button, plus their wallet. That post (and the saved wallet in
   their browser) is your record of who picked what before the deadline.
3. **After every matchday** — add total tournament points per player to
   `PLAYER_POINTS` (keyed by the exact player name from the pool). Every visitor's
   squad total updates automatically on their next visit.
4. **Update standings** — score the submitted squads and paste the top teams into
   `LEADERBOARD`. They appear on the Leaderboard page with their prize share.
5. **After the Final (July 19)** — airdrop the fee pool to the top 10 wallets using the
   split on the Prizes page (30 / 20 / 12 / 9 / 7 / 6 / 5 / 4 / 4 / 3).

Cheap to tweak: budget, squad shape, nation cap, deadline and the prize split are all
constants in `data.js`.

## Deploy on Vercel

The repo is zero-config for Vercel (static site, no build):

1. Go to [vercel.com/new](https://vercel.com/new) and **import this GitHub repo**.
2. Leave everything as detected — Framework Preset **"Other"**, no build command,
   output directory empty (root). Click **Deploy**.
3. Done — you'll get a `*.vercel.app` URL (add a custom domain in the project
   settings if you have one).

From then on **every push to your production branch redeploys automatically** —
which is exactly how you publish matchday points: edit `PLAYER_POINTS` /
`LEADERBOARD` in `data.js`, commit, push, and the site updates in seconds.

CLI alternative: `npx vercel --prod` from the repo root.

`vercel.json` ships with security headers; caching is left on Vercel's defaults so
every deployment instantly busts the cache. A 1200×630 social card
(`media/og.png`) is wired up via Open Graph / Twitter meta tags, so the link
previews nicely when shared on X and Telegram.

## Local preview

```bash
python3 -m http.server 8000
# open http://localhost:8000
```

## Disclaimer

Community fantasy game. Not affiliated with FIFA, any federation, club or player.
