/* ============================================================
   FANTASY WORLD CUP — DATA & CONFIG
   ------------------------------------------------------------
   Everything the site owner needs to edit by hand lives here:
     1. CONFIG            — ticker, contract address, links, deadline
     2. PLAYERS           — the selectable player pool & prices
     3. PLAYER_POINTS     — update after every matchday (manual)
     4. LEADERBOARD       — update standings by hand (manual)
     5. SCORING / PRIZES  — rules shown on the site
   ============================================================ */

const CONFIG = {
  projectName: "FANTASY WORLD CUP",
  ticker: "$FANTASY",

  // Paste your contract address here. Empty string shows "TBA".
  contractAddress: "77jhB2NKLBjdRoUygvEnw3fTkrgjgoEBe2q8FxVHpump",

  // Social / buy links. Empty string hides the button.
  buyUrl: "https://pump.fun/coin/77jhB2NKLBjdRoUygvEnw3fTkrgjgoEBe2q8FxVHpump",
  twitterUrl: "https://x.com/wcfantasycoin",
  telegramUrl: "",  // e.g. https://t.me/yourproject

  // Squad rules
  budget: 100.0,      // million
  maxPerNation: 3,
  squadShape: { GK: 2, DEF: 5, MID: 5, FWD: 3 }, // 15 players total

  // Squads lock at the opening match — Estadio Azteca, June 11 2026.
  deadline: "2026-06-12T01:00:00Z",

  // Shown in the hero / prizes page
  prizePoolNote: "100% of creator fees",
  payoutNote:
    "Prizes are paid in SOL, manually airdropped by the team to the wallets of the top managers after the Final on July 19, 2026.",
};

/* ---------- Tournament facts used around the site ---------- */
const TOURNAMENT = {
  edition: "United 2026",
  hosts: "USA · Mexico · Canada",
  teams: 48,
  matches: 104,
  start: "June 11, 2026",
  final: "July 19, 2026 · MetLife Stadium",
};

/* ---------- Prize split for the top 10 managers (%) -------- */
const PRIZE_SPLIT = [30, 20, 12, 9, 7, 6, 5, 4, 4, 3];

/* ---------- Scoring rules (display + used for the math) ----- */
const SCORING = [
  { action: "Played up to 60 minutes", pts: "+1" },
  { action: "Played 60+ minutes", pts: "+2" },
  { action: "Goal scored by GK / DEF", pts: "+6" },
  { action: "Goal scored by MID", pts: "+5" },
  { action: "Goal scored by FWD", pts: "+4" },
  { action: "Assist", pts: "+3" },
  { action: "Clean sheet — GK / DEF", pts: "+4" },
  { action: "Clean sheet — MID", pts: "+1" },
  { action: "Every 3 saves (GK)", pts: "+1" },
  { action: "Penalty saved", pts: "+5" },
  { action: "Man of the Match", pts: "+3" },
  { action: "Winning goal in a knockout game", pts: "+2" },
  { action: "Every 2 goals conceded — GK / DEF", pts: "-1" },
  { action: "Penalty missed", pts: "-2" },
  { action: "Own goal", pts: "-2" },
  { action: "Yellow card", pts: "-1" },
  { action: "Red card", pts: "-3" },
];

/* ---------- Nations in the player pool ----------------------
   c = accent color used for the little nation chip            */
const NATIONS = {
  ALG: { name: "Algeria",       c: "#3fae6a" },
  ARG: { name: "Argentina",     c: "#74c0f0" },
  AUS: { name: "Australia",     c: "#f2c200" },
  AUT: { name: "Austria",       c: "#e0455a" },
  BEL: { name: "Belgium",       c: "#e8323e" },
  BRA: { name: "Brazil",        c: "#f7c531" },
  CAN: { name: "Canada",        c: "#e03a3a" },
  CIV: { name: "Ivory Coast",   c: "#f5821f" },
  COL: { name: "Colombia",      c: "#ffd23e" },
  CPV: { name: "Cape Verde",    c: "#3a6fd8" },
  CRO: { name: "Croatia",       c: "#e8546a" },
  CUW: { name: "Curaçao",       c: "#3f8de0" },
  ECU: { name: "Ecuador",       c: "#ffd23e" },
  EGY: { name: "Egypt",         c: "#e0455a" },
  ENG: { name: "England",       c: "#e8edf5" },
  ESP: { name: "Spain",         c: "#e8323e" },
  FRA: { name: "France",        c: "#3a6fd8" },
  GER: { name: "Germany",       c: "#d7dde8" },
  GHA: { name: "Ghana",         c: "#f2c200" },
  HAI: { name: "Haiti",         c: "#3a6fd8" },
  IRN: { name: "Iran",          c: "#3fae6a" },
  JOR: { name: "Jordan",        c: "#e0455a" },
  JPN: { name: "Japan",         c: "#4a6de0" },
  KOR: { name: "South Korea",   c: "#e8323e" },
  KSA: { name: "Saudi Arabia",  c: "#3fae6a" },
  MAR: { name: "Morocco",       c: "#2aa05a" },
  MEX: { name: "Mexico",        c: "#1a9050" },
  NED: { name: "Netherlands",   c: "#ff7a1a" },
  NOR: { name: "Norway",        c: "#d63a4a" },
  PAN: { name: "Panama",        c: "#e0455a" },
  PAR: { name: "Paraguay",      c: "#e0455a" },
  POR: { name: "Portugal",      c: "#c0273d" },
  QAT: { name: "Qatar",         c: "#8a1538" },
  RSA: { name: "South Africa",  c: "#3fae6a" },
  SCO: { name: "Scotland",      c: "#3a6fd8" },
  SEN: { name: "Senegal",       c: "#3fae6a" },
  SUI: { name: "Switzerland",   c: "#e0455a" },
  TUN: { name: "Tunisia",       c: "#e0455a" },
  URU: { name: "Uruguay",       c: "#74c0f0" },
  USA: { name: "United States", c: "#4a7de2" },
  UZB: { name: "Uzbekistan",    c: "#3fae6a" },
};

/* ---------- Player pool --------------------------------------
   { name (must be unique), nation, pos: GK|DEF|MID|FWD, price } */
const P = (name, nation, pos, price) => ({ name, nation, pos, price });

const PLAYERS = [
  // ---------------- France ----------------
  P("Mike Maignan", "FRA", "GK", 5.5),
  P("William Saliba", "FRA", "DEF", 6.0),
  P("Dayot Upamecano", "FRA", "DEF", 5.5),
  P("Théo Hernandez", "FRA", "DEF", 6.0),
  P("Jules Koundé", "FRA", "DEF", 5.5),
  P("Aurélien Tchouaméni", "FRA", "MID", 5.5),
  P("Eduardo Camavinga", "FRA", "MID", 5.5),
  P("Michael Olise", "FRA", "MID", 9.5),
  P("Désiré Doué", "FRA", "MID", 8.5),
  P("Kylian Mbappé", "FRA", "FWD", 12.5),
  P("Ousmane Dembélé", "FRA", "FWD", 11.5),
  P("Marcus Thuram", "FRA", "FWD", 9.0),

  // ---------------- England ----------------
  P("Jordan Pickford", "ENG", "GK", 5.5),
  P("John Stones", "ENG", "DEF", 5.5),
  P("Marc Guéhi", "ENG", "DEF", 5.0),
  P("Trent Alexander-Arnold", "ENG", "DEF", 6.0),
  P("Declan Rice", "ENG", "MID", 6.5),
  P("Jude Bellingham", "ENG", "MID", 11.0),
  P("Cole Palmer", "ENG", "MID", 10.5),
  P("Bukayo Saka", "ENG", "MID", 10.0),
  P("Phil Foden", "ENG", "MID", 9.0),
  P("Harry Kane", "ENG", "FWD", 12.0),
  P("Ollie Watkins", "ENG", "FWD", 7.5),
  P("Marcus Rashford", "ENG", "FWD", 8.5),

  // ---------------- Spain ----------------
  P("Unai Simón", "ESP", "GK", 5.0),
  P("Marc Cucurella", "ESP", "DEF", 5.5),
  P("Dani Carvajal", "ESP", "DEF", 5.0),
  P("Dean Huijsen", "ESP", "DEF", 5.5),
  P("Pau Cubarsí", "ESP", "DEF", 5.0),
  P("Rodri", "ESP", "MID", 6.5),
  P("Pedri", "ESP", "MID", 8.5),
  P("Dani Olmo", "ESP", "MID", 8.0),
  P("Fabián Ruiz", "ESP", "MID", 7.0),
  P("Lamine Yamal", "ESP", "FWD", 11.5),
  P("Nico Williams", "ESP", "FWD", 9.0),
  P("Mikel Oyarzabal", "ESP", "FWD", 8.0),

  // ---------------- Portugal ----------------
  P("Diogo Costa", "POR", "GK", 5.5),
  P("Rúben Dias", "POR", "DEF", 6.0),
  P("Nuno Mendes", "POR", "DEF", 6.0),
  P("João Cancelo", "POR", "DEF", 5.5),
  P("Bruno Fernandes", "POR", "MID", 9.5),
  P("Bernardo Silva", "POR", "MID", 8.5),
  P("Vitinha", "POR", "MID", 8.0),
  P("João Neves", "POR", "MID", 7.5),
  P("Cristiano Ronaldo", "POR", "FWD", 10.0),
  P("Rafael Leão", "POR", "FWD", 9.0),
  P("Gonçalo Ramos", "POR", "FWD", 7.5),

  // ---------------- Brazil ----------------
  P("Alisson", "BRA", "GK", 5.5),
  P("Ederson", "BRA", "GK", 5.0),
  P("Marquinhos", "BRA", "DEF", 5.5),
  P("Gabriel Magalhães", "BRA", "DEF", 6.0),
  P("Éder Militão", "BRA", "DEF", 5.5),
  P("Casemiro", "BRA", "MID", 5.5),
  P("Bruno Guimarães", "BRA", "MID", 7.0),
  P("Vinícius Júnior", "BRA", "FWD", 11.5),
  P("Raphinha", "BRA", "FWD", 10.5),
  P("Rodrygo", "BRA", "FWD", 9.5),
  P("Estêvão", "BRA", "FWD", 8.5),
  P("Matheus Cunha", "BRA", "FWD", 8.0),

  // ---------------- Argentina ----------------
  P("Emiliano Martínez", "ARG", "GK", 5.5),
  P("Cristian Romero", "ARG", "DEF", 5.5),
  P("Nicolás Tagliafico", "ARG", "DEF", 5.0),
  P("Nahuel Molina", "ARG", "DEF", 4.5),
  P("Enzo Fernández", "ARG", "MID", 8.0),
  P("Alexis Mac Allister", "ARG", "MID", 8.0),
  P("Rodrigo De Paul", "ARG", "MID", 6.5),
  P("Franco Mastantuono", "ARG", "MID", 7.5),
  P("Lionel Messi", "ARG", "FWD", 11.0),
  P("Julián Álvarez", "ARG", "FWD", 10.0),
  P("Lautaro Martínez", "ARG", "FWD", 10.0),

  // ---------------- Germany ----------------
  P("Marc-André ter Stegen", "GER", "GK", 5.0),
  P("Antonio Rüdiger", "GER", "DEF", 5.5),
  P("Nico Schlotterbeck", "GER", "DEF", 5.5),
  P("Joshua Kimmich", "GER", "MID", 6.5),
  P("Aleksandar Pavlović", "GER", "MID", 6.0),
  P("Florian Wirtz", "GER", "MID", 10.5),
  P("Jamal Musiala", "GER", "MID", 9.0),
  P("Serge Gnabry", "GER", "FWD", 7.0),
  P("Nick Woltemade", "GER", "FWD", 8.0),
  P("Karim Adeyemi", "GER", "FWD", 7.5),

  // ---------------- Netherlands ----------------
  P("Bart Verbruggen", "NED", "GK", 5.0),
  P("Virgil van Dijk", "NED", "DEF", 6.0),
  P("Denzel Dumfries", "NED", "DEF", 6.0),
  P("Nathan Aké", "NED", "DEF", 5.0),
  P("Matthijs de Ligt", "NED", "DEF", 5.0),
  P("Frenkie de Jong", "NED", "MID", 7.0),
  P("Tijjani Reijnders", "NED", "MID", 7.5),
  P("Xavi Simons", "NED", "MID", 8.0),
  P("Cody Gakpo", "NED", "FWD", 9.0),
  P("Memphis Depay", "NED", "FWD", 8.0),
  P("Donyell Malen", "NED", "FWD", 7.0),

  // ---------------- Belgium ----------------
  P("Thibaut Courtois", "BEL", "GK", 6.0),
  P("Timothy Castagne", "BEL", "DEF", 4.5),
  P("Arthur Theate", "BEL", "DEF", 4.5),
  P("Maxim De Cuyper", "BEL", "DEF", 4.5),
  P("Kevin De Bruyne", "BEL", "MID", 9.0),
  P("Youri Tielemans", "BEL", "MID", 6.5),
  P("Amadou Onana", "BEL", "MID", 6.0),
  P("Charles De Ketelaere", "BEL", "MID", 7.5),
  P("Leandro Trossard", "BEL", "MID", 7.0),
  P("Jérémy Doku", "BEL", "FWD", 9.0),
  P("Romelu Lukaku", "BEL", "FWD", 8.5),
  P("Loïs Openda", "BEL", "FWD", 7.5),

  // ---------------- Norway ----------------
  P("Ørjan Nyland", "NOR", "GK", 4.5),
  P("Kristoffer Ajer", "NOR", "DEF", 4.5),
  P("Julian Ryerson", "NOR", "DEF", 4.5),
  P("Martin Ødegaard", "NOR", "MID", 8.5),
  P("Sander Berge", "NOR", "MID", 5.0),
  P("Antonio Nusa", "NOR", "MID", 7.0),
  P("Oscar Bobb", "NOR", "MID", 6.5),
  P("Erling Haaland", "NOR", "FWD", 12.5),
  P("Alexander Sørloth", "NOR", "FWD", 8.0),

  // ---------------- Croatia ----------------
  P("Dominik Livaković", "CRO", "GK", 5.0),
  P("Joško Gvardiol", "CRO", "DEF", 6.0),
  P("Josip Šutalo", "CRO", "DEF", 4.5),
  P("Josip Stanišić", "CRO", "DEF", 4.5),
  P("Luka Modrić", "CRO", "MID", 7.0),
  P("Mateo Kovačić", "CRO", "MID", 6.0),
  P("Petar Sučić", "CRO", "MID", 6.5),
  P("Martin Baturina", "CRO", "MID", 6.0),
  P("Andrej Kramarić", "CRO", "FWD", 7.0),
  P("Ante Budimir", "CRO", "FWD", 6.5),

  // ---------------- Morocco ----------------
  P("Yassine Bounou", "MAR", "GK", 5.0),
  P("Achraf Hakimi", "MAR", "DEF", 6.5),
  P("Nayef Aguerd", "MAR", "DEF", 5.0),
  P("Noussair Mazraoui", "MAR", "DEF", 5.0),
  P("Sofyan Amrabat", "MAR", "MID", 5.0),
  P("Azzedine Ounahi", "MAR", "MID", 5.5),
  P("Brahim Díaz", "MAR", "MID", 7.5),
  P("Eliesse Ben Seghir", "MAR", "MID", 7.0),
  P("Bilal El Khannouss", "MAR", "MID", 7.0),
  P("Youssef En-Nesyri", "MAR", "FWD", 7.5),
  P("Soufiane Rahimi", "MAR", "FWD", 6.5),

  // ---------------- United States ----------------
  P("Matt Turner", "USA", "GK", 4.5),
  P("Sergiño Dest", "USA", "DEF", 5.0),
  P("Chris Richards", "USA", "DEF", 4.5),
  P("Antonee Robinson", "USA", "DEF", 5.0),
  P("Tyler Adams", "USA", "MID", 5.5),
  P("Weston McKennie", "USA", "MID", 5.5),
  P("Yunus Musah", "USA", "MID", 5.0),
  P("Christian Pulisic", "USA", "MID", 8.5),
  P("Gio Reyna", "USA", "MID", 6.0),
  P("Timothy Weah", "USA", "FWD", 7.0),
  P("Folarin Balogun", "USA", "FWD", 7.5),

  // ---------------- Mexico ----------------
  P("Luis Malagón", "MEX", "GK", 4.5),
  P("Jorge Sánchez", "MEX", "DEF", 4.5),
  P("César Montes", "MEX", "DEF", 4.5),
  P("Jesús Gallardo", "MEX", "DEF", 4.5),
  P("Edson Álvarez", "MEX", "MID", 5.5),
  P("Luis Romo", "MEX", "MID", 5.0),
  P("Hirving Lozano", "MEX", "MID", 6.5),
  P("Gilberto Mora", "MEX", "MID", 7.0),
  P("Santiago Giménez", "MEX", "FWD", 8.0),
  P("Raúl Jiménez", "MEX", "FWD", 7.0),
  P("Alexis Vega", "MEX", "FWD", 6.5),

  // ---------------- Canada ----------------
  P("Maxime Crépeau", "CAN", "GK", 4.5),
  P("Alistair Johnston", "CAN", "DEF", 5.0),
  P("Moïse Bombito", "CAN", "DEF", 4.5),
  P("Alphonso Davies", "CAN", "DEF", 6.5),
  P("Stephen Eustáquio", "CAN", "MID", 5.0),
  P("Ismaël Koné", "CAN", "MID", 5.5),
  P("Tajon Buchanan", "CAN", "MID", 6.5),
  P("Jacob Shaffelburg", "CAN", "MID", 6.0),
  P("Jonathan David", "CAN", "FWD", 8.5),
  P("Cyle Larin", "CAN", "FWD", 6.5),

  // ---------------- Japan ----------------
  P("Zion Suzuki", "JPN", "GK", 5.0),
  P("Ko Itakura", "JPN", "DEF", 4.5),
  P("Koki Machida", "JPN", "DEF", 4.5),
  P("Yukinari Sugawara", "JPN", "DEF", 4.5),
  P("Wataru Endo", "JPN", "MID", 5.0),
  P("Daichi Kamada", "JPN", "MID", 6.0),
  P("Takefusa Kubo", "JPN", "MID", 8.0),
  P("Kaoru Mitoma", "JPN", "MID", 7.5),
  P("Ritsu Doan", "JPN", "MID", 7.0),
  P("Takumi Minamino", "JPN", "MID", 6.5),
  P("Ayase Ueda", "JPN", "FWD", 7.0),

  // ---------------- South Korea ----------------
  P("Jo Hyeon-woo", "KOR", "GK", 4.5),
  P("Kim Min-jae", "KOR", "DEF", 5.5),
  P("Lee Kang-in", "KOR", "MID", 7.5),
  P("Hwang In-beom", "KOR", "MID", 5.5),
  P("Son Heung-min", "KOR", "FWD", 8.5),
  P("Hwang Hee-chan", "KOR", "FWD", 6.5),
  P("Oh Hyeon-gyu", "KOR", "FWD", 6.0),

  // ---------------- Egypt ----------------
  P("Mohamed El Shenawy", "EGY", "GK", 4.5),
  P("Mohamed Abdelmonem", "EGY", "DEF", 4.5),
  P("Mohamed Salah", "EGY", "FWD", 10.5),
  P("Omar Marmoush", "EGY", "FWD", 9.0),
  P("Trezeguet", "EGY", "MID", 5.5),
  P("Ahmed Sayed Zizo", "EGY", "MID", 5.5),

  // ---------------- Senegal ----------------
  P("Édouard Mendy", "SEN", "GK", 5.0),
  P("Kalidou Koulibaly", "SEN", "DEF", 5.0),
  P("Moussa Niakhaté", "SEN", "DEF", 4.5),
  P("Pape Matar Sarr", "SEN", "MID", 6.0),
  P("Idrissa Gana Gueye", "SEN", "MID", 4.5),
  P("Ismaïla Sarr", "SEN", "MID", 7.0),
  P("Iliman Ndiaye", "SEN", "MID", 7.0),
  P("Sadio Mané", "SEN", "FWD", 7.5),
  P("Nicolas Jackson", "SEN", "FWD", 7.5),
  P("Boulaye Dia", "SEN", "FWD", 6.5),

  // ---------------- Uruguay ----------------
  P("Sergio Rochet", "URU", "GK", 4.5),
  P("Ronald Araújo", "URU", "DEF", 5.5),
  P("José María Giménez", "URU", "DEF", 5.0),
  P("Mathías Olivera", "URU", "DEF", 4.5),
  P("Federico Valverde", "URU", "MID", 8.5),
  P("Manuel Ugarte", "URU", "MID", 5.5),
  P("Giorgian de Arrascaeta", "URU", "MID", 6.5),
  P("Facundo Pellistri", "URU", "MID", 5.5),
  P("Maxi Araújo", "URU", "MID", 6.0),
  P("Darwin Núñez", "URU", "FWD", 8.5),

  // ---------------- Colombia ----------------
  P("Camilo Vargas", "COL", "GK", 4.5),
  P("Daniel Muñoz", "COL", "DEF", 5.5),
  P("Jhon Lucumí", "COL", "DEF", 5.0),
  P("James Rodríguez", "COL", "MID", 7.5),
  P("Jefferson Lerma", "COL", "MID", 5.0),
  P("Juan Fernando Quintero", "COL", "MID", 5.5),
  P("Luis Díaz", "COL", "FWD", 9.5),
  P("Jhon Durán", "COL", "FWD", 7.5),
  P("Jhon Córdoba", "COL", "FWD", 7.0),

  // ---------------- Switzerland ----------------
  P("Gregor Kobel", "SUI", "GK", 5.0),
  P("Manuel Akanji", "SUI", "DEF", 5.5),
  P("Nico Elvedi", "SUI", "DEF", 4.5),
  P("Ricardo Rodríguez", "SUI", "DEF", 4.5),
  P("Granit Xhaka", "SUI", "MID", 6.0),
  P("Remo Freuler", "SUI", "MID", 5.0),
  P("Rubén Vargas", "SUI", "MID", 6.0),
  P("Dan Ndoye", "SUI", "MID", 6.5),
  P("Breel Embolo", "SUI", "FWD", 6.5),
  P("Zeki Amdouni", "SUI", "FWD", 6.0),

  // ---------------- Austria ----------------
  P("Alexander Schlager", "AUT", "GK", 4.5),
  P("Philipp Lienhart", "AUT", "DEF", 4.5),
  P("Stefan Posch", "AUT", "DEF", 4.5),
  P("Nicolas Seiwald", "AUT", "MID", 5.0),
  P("Christoph Baumgartner", "AUT", "MID", 6.5),
  P("Konrad Laimer", "AUT", "MID", 5.5),
  P("Marcel Sabitzer", "AUT", "MID", 6.0),
  P("Romano Schmid", "AUT", "MID", 5.5),
  P("Marko Arnautović", "AUT", "FWD", 6.0),
  P("Michael Gregoritsch", "AUT", "FWD", 5.5),

  // ---------------- Scotland ----------------
  P("Angus Gunn", "SCO", "GK", 4.5),
  P("Andrew Robertson", "SCO", "DEF", 5.5),
  P("Aaron Hickey", "SCO", "DEF", 4.5),
  P("John Souttar", "SCO", "DEF", 4.5),
  P("Scott McTominay", "SCO", "MID", 7.0),
  P("Billy Gilmour", "SCO", "MID", 5.0),
  P("John McGinn", "SCO", "MID", 5.5),
  P("Ben Doak", "SCO", "MID", 5.5),
  P("Che Adams", "SCO", "FWD", 5.5),
  P("Lyndon Dykes", "SCO", "FWD", 4.5),

  // ---------------- Ecuador ----------------
  P("Hernán Galíndez", "ECU", "GK", 4.5),
  P("Willian Pacho", "ECU", "DEF", 5.5),
  P("Piero Hincapié", "ECU", "DEF", 5.5),
  P("Pervis Estupiñán", "ECU", "DEF", 5.0),
  P("Moisés Caicedo", "ECU", "MID", 6.5),
  P("Kendry Páez", "ECU", "MID", 7.0),
  P("Gonzalo Plata", "ECU", "MID", 6.0),
  P("Jeremy Sarmiento", "ECU", "MID", 5.5),
  P("Enner Valencia", "ECU", "FWD", 6.5),

  // ---------------- Australia ----------------
  P("Mathew Ryan", "AUS", "GK", 4.5),
  P("Harry Souttar", "AUS", "DEF", 4.5),
  P("Aziz Behich", "AUS", "DEF", 4.0),
  P("Jackson Irvine", "AUS", "MID", 5.0),
  P("Craig Goodwin", "AUS", "MID", 5.0),
  P("Mitchell Duke", "AUS", "FWD", 4.5),

  // ---------------- Paraguay ----------------
  P("Roberto Fernández", "PAR", "GK", 4.0),
  P("Gustavo Gómez", "PAR", "DEF", 4.5),
  P("Miguel Almirón", "PAR", "MID", 5.5),
  P("Julio Enciso", "PAR", "MID", 5.5),
  P("Antonio Sanabria", "PAR", "FWD", 4.5),

  // ---------------- Ghana ----------------
  P("Lawrence Ati-Zigi", "GHA", "GK", 4.0),
  P("Alexander Djiku", "GHA", "DEF", 4.0),
  P("Mohammed Salisu", "GHA", "DEF", 4.5),
  P("Thomas Partey", "GHA", "MID", 5.5),
  P("Mohammed Kudus", "GHA", "MID", 7.5),
  P("Antoine Semenyo", "GHA", "FWD", 7.5),
  P("Jordan Ayew", "GHA", "FWD", 5.0),

  // ---------------- Ivory Coast ----------------
  P("Yahia Fofana", "CIV", "GK", 4.0),
  P("Odilon Kossounou", "CIV", "DEF", 4.5),
  P("Evan Ndicka", "CIV", "DEF", 4.5),
  P("Franck Kessié", "CIV", "MID", 5.0),
  P("Seko Fofana", "CIV", "MID", 5.0),
  P("Simon Adingra", "CIV", "MID", 5.5),
  P("Sébastien Haller", "CIV", "FWD", 5.5),

  // ---------------- Algeria ----------------
  P("Rayan Aït-Nouri", "ALG", "DEF", 5.5),
  P("Ramy Bensebaini", "ALG", "DEF", 4.5),
  P("Aïssa Mandi", "ALG", "DEF", 4.0),
  P("Ismaël Bennacer", "ALG", "MID", 5.0),
  P("Riyad Mahrez", "ALG", "MID", 7.0),
  P("Farès Chaïbi", "ALG", "MID", 5.0),
  P("Amine Gouiri", "ALG", "FWD", 6.5),

  // ---------------- Tunisia ----------------
  P("Aymen Dahmen", "TUN", "GK", 4.0),
  P("Montassar Talbi", "TUN", "DEF", 4.0),
  P("Hannibal Mejbri", "TUN", "MID", 4.5),
  P("Elias Achouri", "TUN", "MID", 5.0),

  // ---------------- Iran ----------------
  P("Alireza Beiranvand", "IRN", "GK", 4.0),
  P("Mehdi Taremi", "IRN", "FWD", 6.5),
  P("Sardar Azmoun", "IRN", "FWD", 5.5),

  // ---------------- Saudi Arabia ----------------
  P("Mohammed Al-Owais", "KSA", "GK", 4.0),
  P("Saud Abdulhamid", "KSA", "DEF", 4.0),
  P("Salem Al-Dawsari", "KSA", "MID", 5.5),
  P("Firas Al-Buraikan", "KSA", "FWD", 4.5),

  // ---------------- Qatar ----------------
  P("Meshaal Barsham", "QAT", "GK", 4.0),
  P("Akram Afif", "QAT", "MID", 5.5),
  P("Almoez Ali", "QAT", "FWD", 4.5),

  // ---------------- Uzbekistan ----------------
  P("Abdukodir Khusanov", "UZB", "DEF", 5.0),
  P("Abbosbek Fayzullaev", "UZB", "MID", 5.0),
  P("Eldor Shomurodov", "UZB", "FWD", 5.0),

  // ---------------- South Africa ----------------
  P("Ronwen Williams", "RSA", "GK", 4.0),
  P("Aubrey Modiba", "RSA", "DEF", 4.0),
  P("Teboho Mokoena", "RSA", "MID", 4.5),
  P("Lyle Foster", "RSA", "FWD", 5.0),

  // ---------------- Panama ----------------
  P("Orlando Mosquera", "PAN", "GK", 4.0),
  P("Michael Murillo", "PAN", "DEF", 4.5),
  P("Adalberto Carrasquilla", "PAN", "MID", 4.5),

  // ---------------- Jordan ----------------
  P("Musa Al-Taamari", "JOR", "MID", 4.5),
  P("Yazan Al-Naimat", "JOR", "FWD", 4.0),

  // ---------------- Cape Verde ----------------
  P("Vozinha", "CPV", "GK", 4.0),
  P("Garry Rodrigues", "CPV", "MID", 4.0),

  // ---------------- Curaçao ----------------
  P("Eloy Room", "CUW", "GK", 4.0),
  P("Leandro Bacuna", "CUW", "MID", 4.0),

  // ---------------- Haiti ----------------
  P("Johny Placide", "HAI", "GK", 4.0),
  P("Duckens Nazon", "HAI", "FWD", 4.0),
];

// Algeria has no GK above — give them one so the pool stays balanced.
PLAYERS.push(P("Alexis Guendouz", "ALG", "GK", 4.0));

/* ============================================================
   MANUAL UPDATES — edit these after every matchday
   ============================================================ */

/* Total tournament points per player, keyed by the EXACT name
   used in PLAYERS above. Players not listed = haven't played yet.
   Every visitor's saved squad recalculates automatically.

   Example:
   const PLAYER_POINTS = {
     "Kylian Mbappé": 12,
     "Lionel Messi": 9,
     "Erling Haaland": 7,
   };
*/
const PLAYER_POINTS = {};

/* Global standings — paste the top squads here after each matchday.
   Rows: { rank, team, manager, points }  (wallets stay private)

   Example:
   const LEADERBOARD = [
     { rank: 1, team: "Diamond Hands FC", manager: "@degentrader", points: 87 },
     { rank: 2, team: "Moon Squad XI",    manager: "@hodlking",    points: 81 },
   ];
*/
const LEADERBOARD = [];
