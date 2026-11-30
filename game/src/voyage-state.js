// voyage-state.js — the voyage numbers (canon) and every key transition.
// GOLD 1,240 → 1,060 (−180 cacao) → 2,460 (+1,400 prize) → 2,860 (+640
// cargo −240 wages). Prize = 100 hull × 14g. Cargo = 18 crates × 35g +
// 2 × 5g = 640. Wages = 24 hands × 10g = 240. No profit number is ever
// printed: the net change (+1,620) is not a profit line.
const GULL_OFFERS = [
  { name: 'CACAO', gain: '+12 crates', cost: '−180g', price: 180,
    lines: ['HEEL 14° → 20°', 'SPEED 9.2 → 7.8 kn', 'GOLD → 1,060'],
    big: 'HEEL 14° → 20°' },
  { name: 'POWDER', gain: '+8 kegs', cost: '−140g', price: 140,
    lines: ['RELOAD 3.6s → 1.6s', 'HEEL 14° → 17°', 'AMMO FOR 8 VOLLEYS'],
    big: 'RELOAD 3.6s → 1.6s' },
  { name: 'CREW', gain: '+6 hands', cost: '−200g', price: 200,
    lines: ['RELOAD 3.6s → 2.6s', 'SPEED 9.2 → 9.8 kn', 'WAGES +60g A VOYAGE'],
    big: 'RELOAD 3.6s → 2.6s' },
];

function gullFreshState() {
  return {
    shot: 1, gold: 1240, tally: 0, heel: 14, speed: 9.2,
    wind: 'NW', windKt: 14, reload: 3.6, ballast: 44,
    cacao: 12, powder: 8, crew: 24, hull: 100,
    ports: 1, kills: 0, enemyHull: 100,
    picked: 1, bought: null, dumped: false, struck: false, nextPick: 0,
  };
}

let GULL_STATE = gullFreshState();

function gullReset() { GULL_STATE = gullFreshState(); }

function gullHelm(delta) {
  GULL_STATE.heel = Math.max(5, Math.min(25, GULL_STATE.heel + delta));
}

function gullTrimSpeed(delta) {
  GULL_STATE.speed = Math.max(5, Math.min(12,
    Math.round((GULL_STATE.speed + delta) * 10) / 10));
}

function gullPick(n) { GULL_STATE.picked = n; }

function gullEnterBattle() {
  GULL_STATE.wind = 'W';
  GULL_STATE.windKt = 18;
  GULL_STATE.ports = 2;
  GULL_STATE.shot = 3;
}

function gullBuy() {
  const s = GULL_STATE;
  const offer = GULL_OFFERS[s.picked - 1];
  if (s.gold < offer.price) return;
  s.gold -= offer.price;
  s.bought = offer.name;
  if (s.picked === 1) { s.cacao += 12; s.heel = 20; s.speed = 7.8; s.ballast = 60; }
  if (s.picked === 2) { s.powder += 8; s.reload = 1.6; s.heel = 17; }
  if (s.picked === 3) { s.crew += 6; s.reload = 2.6; s.speed = 9.8; }
  gullEnterBattle();
}

function gullSailOn() { gullEnterBattle(); }

function gullDump() {
  const s = GULL_STATE;
  if (s.dumped) return;
  s.dumped = true;
  s.heel = 9;
  s.speed = 8.4;
  s.cacao = Math.max(0, s.cacao - 6);
}

function gullFire() {
  const s = GULL_STATE;
  if (s.struck) return;
  s.struck = true;
  s.gold += 1400;
  s.hull = 31;
  s.kills = 1;
  s.enemyHull = 42;
  s.powder = Math.max(0, s.powder - 2);
  s.reload = 4.1;
}

function gullTally() {
  const s = GULL_STATE;
  const cargo = s.cacao * 35 + 10;
  const wages = s.crew * 10;
  s.tally = s.gold + cargo - wages;
  s.gold = s.tally;
  s.shot = 4;
}

// Canonical snapshot for a direct ?shot=N render (screenshots only);
// the live keyboard walk starts at shot 1 and earns each state by play.
function gullSnapshot(n) {
  gullReset();
  const s = GULL_STATE;
  if (n === 2) { s.shot = 2; return; }
  if (n === 3 || n === 4) {
    s.gold = 1060; s.cacao = 24; s.heel = 20; s.speed = 7.8; s.ballast = 60;
    s.bought = 'CACAO'; s.shot = 3;
    gullEnterBattle();
    gullDump();
    gullFire();
    if (n === 4) gullTally();
  }
}
