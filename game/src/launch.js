// launch.js — boot, keyboard + mouse, the paint loop, and the test hooks
// (render_game_to_text, advanceTime). ?shot=N renders that shot's
// canonical snapshot for screenshots; without it the game starts at
// shot 1 and the player earns every state with real keys.
const GULL_CANVAS = document.getElementById('sea');
const GULL_CTX = GULL_CANVAS.getContext('2d');
let gullPhase = 0;

function gullPaint() {
  const s = GULL_STATE;
  gullResetLedger();
  const painters = { 1: gullPaintSail, 2: gullPaintPort, 3: gullPaintBattle, 4: gullPaintTally };
  painters[s.shot](GULL_CTX, s, gullPhase);
  window.__gullduskShot = s.shot;
}

function gullKey(code) {
  const s = GULL_STATE;
  if (code === 'KeyR') { gullReset(); gullPaint(); return; }
  if (s.shot === 1) {
    if (code === 'KeyA') gullHelm(-1);
    else if (code === 'KeyD') gullHelm(1);
    else if (code === 'KeyW') gullTrimSpeed(0.2);
    else if (code === 'KeyS') gullTrimSpeed(-0.2);
    else if (code === 'Enter') s.shot = 2;
  } else if (s.shot === 2) {
    if (code === 'Digit1' || code === 'Digit2' || code === 'Digit3') gullPick(+code.slice(-1));
    else if (code === 'Enter') gullBuy();
    else if (code === 'KeyD') gullSailOn();
  } else if (s.shot === 3) {
    if (code === 'KeyC') gullDump();
    else if (code === 'Space') gullFire();
    else if (code === 'Enter') gullTally();
  } else if (s.shot === 4) {
    if (code === 'Digit1' || code === 'Digit2' || code === 'Digit3') s.nextPick = +code.slice(-1);
  }
  gullPaint();
}

function gullClick(x, y) {
  const s = GULL_STATE;
  const inside = (rx, ry, rw, rh) => x >= rx && x <= rx + rw && y >= ry && y <= ry + rh;
  if (s.shot === 2) {
    const cardX = [130, 485, 840];
    cardX.forEach((cx, i) => { if (inside(cx, 170, 290, 372)) gullPick(i + 1); });
    if (inside(830, 650, 150, 44)) gullBuy();
  } else if (s.shot === 3) {
    if (inside(355, 140, 540, 70)) gullDump();
    else if (inside(770, 250, 140, 140)) gullFire();
  } else if (s.shot === 4) {
    [618, 648, 678].forEach((ry, i) => { if (inside(690, ry, 460, 30)) s.nextPick = i + 1; });
  }
  gullPaint();
}

window.render_game_to_text = function () {
  const s = GULL_STATE;
  return JSON.stringify({
    shot: s.shot, gold: s.gold, tally: s.tally, heel: s.heel,
    speed: s.speed, wind: s.wind, windKt: s.windKt, reload: s.reload,
    ballast: s.ballast, cacao: s.cacao, powder: s.powder, crew: s.crew,
    hull: s.hull, ports: s.ports, kills: s.kills, enemyHull: s.enemyHull,
    picked: s.picked, bought: s.bought, dumped: s.dumped, struck: s.struck,
    nextPick: s.nextPick,
  });
};

window.advanceTime = function (ms) {
  gullPhase += ms / 1000;
  gullPaint();
};

document.addEventListener('keydown', (e) => {
  if (['Space', 'ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight'].includes(e.code)) e.preventDefault();
  gullKey(e.code);
});
GULL_CANVAS.addEventListener('click', (e) => {
  const r = GULL_CANVAS.getBoundingClientRect();
  gullClick((e.clientX - r.left) * (1280 / r.width), (e.clientY - r.top) * (800 / r.height));
});

const GULL_SHOT_PARAM = new URLSearchParams(location.search).get('shot');
if (GULL_SHOT_PARAM) gullSnapshot(+GULL_SHOT_PARAM);
gullPaint();
