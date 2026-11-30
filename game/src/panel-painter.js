// panel-painter.js — shared drawing helpers: tokens, text ledger, panels,
// pills, gauges, and the chrome every shot reuses (hint, footer, ballast,
// ship + wind panels). All text passes through gullInk so the per-shot
// ledger (window.__drawnTexts / __drawnBoxes) stays complete for checks.
const GULL_TOKENS = {
  ink: '#211410', sea: '#14424b', seaDeep: '#0b262e',
  skyTop: '#d08a3e', skyBottom: '#7e3b4e',
  parchment: '#f5e3b3', parchmentDeep: '#e9cd8f',
  gold: '#f0a63c', goldBright: '#f7c65c', crimson: '#a81f16',
  foam: '#f8f3e2', tealLight: '#86b8a9',
  wood: '#4a2c12', woodDark: '#2e1a08', hullGood: '#2e7d5b',
  goldDark: '#8a5a12',
};

function gullResetLedger() {
  window.__drawnTexts = [];
  window.__drawnBoxes = [];
}

function gullFont(size, kind, weight) {
  const fam = kind === 'data'
    ? 'Georgia, "Times New Roman", serif'
    : '"Trebuchet MS", Verdana, sans-serif';
  return `${weight || 700} ${size}px ${fam}`;
}

// Draw text with y = TOP of the glyphs; record its box in the ledger.
function gullInk(ctx, text, x, y, size, opts) {
  const o = opts || {};
  ctx.save();
  ctx.font = gullFont(size, o.kind || 'display', o.weight);
  ctx.fillStyle = o.fill || GULL_TOKENS.ink;
  ctx.textBaseline = 'alphabetic';
  const w = ctx.measureText(text).width;
  let left = x;
  if (o.align === 'center') { ctx.textAlign = 'center'; left = x - w / 2; }
  else if (o.align === 'right') { ctx.textAlign = 'right'; left = x - w; }
  else ctx.textAlign = 'left';
  ctx.fillText(text, x, y + size * 0.92);
  ctx.restore();
  window.__drawnTexts.push({ text, x: Math.round(left), y: Math.round(y) });
  if (o.key) window.__drawnBoxes.push({ key: o.key, x: Math.round(left), y: Math.round(y), w: Math.round(w), h: size });
  return w;
}

function gullRoundPath(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

function gullPanel(ctx, x, y, w, h, fill, stroke, width) {
  gullRoundPath(ctx, x, y, w, h, 10);
  ctx.fillStyle = fill;
  ctx.fill();
  ctx.lineWidth = width || 3;
  ctx.strokeStyle = stroke || GULL_TOKENS.ink;
  ctx.stroke();
}

function gullPill(ctx, x, y, w, h, fill, stroke) {
  gullRoundPath(ctx, x, y, w, h, h / 2);
  ctx.fillStyle = fill;
  ctx.fill();
  ctx.lineWidth = 2.5;
  ctx.strokeStyle = stroke || GULL_TOKENS.ink;
  ctx.stroke();
}

function gullBar(ctx, x, y, w, h, frac, fill) {
  gullRoundPath(ctx, x, y, w, h, h / 2);
  ctx.fillStyle = GULL_TOKENS.parchmentDeep;
  ctx.fill();
  ctx.lineWidth = 2;
  ctx.strokeStyle = GULL_TOKENS.ink;
  ctx.stroke();
  if (frac > 0) {
    gullRoundPath(ctx, x + 2, y + 2, Math.max(6, (w - 4) * frac), h - 4, (h - 4) / 2);
    ctx.fillStyle = fill;
    ctx.fill();
  }
}

function gullHint(ctx, y) {
  gullInk(ctx, 'WASD HELM · SPACE FIRE · C DUMP', 24, y || 688, 20,
    { fill: GULL_TOKENS.foam, weight: 900 });
}

function gullFooter(ctx) {
  gullPill(ctx, 24, 752, 380, 36, GULL_TOKENS.ink, GULL_TOKENS.gold);
  gullInk(ctx, 'CHART OF THE SIX PORTS — GULLDUSK', 212, 760, 19,
    { fill: GULL_TOKENS.foam, align: 'center' });
}

function gullBallast(ctx, s) {
  const pct = Math.round((s.ballast / 120) * 100);
  gullPill(ctx, 445, 705, 400, 44, GULL_TOKENS.parchment);
  gullInk(ctx, `BALLAST ${s.ballast}t / 120t · HEEL ${s.heel}°`, 465, 713, 20,
    { kind: 'data' });
  gullInk(ctx, `${pct}%`, 825, 713, 20, { kind: 'data', fill: GULL_TOKENS.goldDark, align: 'right' });
  ctx.fillStyle = GULL_TOKENS.gold;
  ctx.fillRect(455, 742, 380 * (s.ballast / 120), 4);
}

function gullShipPanel(ctx, s) {
  gullPanel(ctx, 24, 16, 315, 140, GULL_TOKENS.parchment);
  gullInk(ctx, 'BRINE MERIDIAN', 40, 28, 27, { weight: 900 });
  gullInk(ctx, `GOLD ${s.gold.toLocaleString('en-US')}`, 40, 62, 27, { weight: 900 });
  gullInk(ctx, `HULL ${s.hull}%`, 40, 98, 18, { kind: 'data' });
  gullBar(ctx, 140, 99, 150, 14, s.hull / 100, s.hull >= 50 ? GULL_TOKENS.hullGood : GULL_TOKENS.crimson);
  gullInk(ctx, `CREW ${s.crew} · CACAO ${s.cacao} · POWDER ${s.powder}`, 40, 122, 18, { kind: 'data' });
}

function gullWindPanel(ctx, s) {
  gullPanel(ctx, 915, 16, 340, 140, GULL_TOKENS.parchment);
  gullInk(ctx, `HEEL ${s.heel}°`, 931, 28, 27, { weight: 900 });
  gullInk(ctx, `SPEED ${s.speed.toFixed(1)} kn`, 931, 62, 27, { weight: 900 });
  gullInk(ctx, `WIND ${s.wind} ${s.windKt} kt`, 931, 96, 27, { weight: 900 });
  gullInk(ctx, `Reload ${s.reload.toFixed(1)}s · Kills ${s.kills} · Ports ${s.ports}/6`, 931, 124, 17, { kind: 'data' });
}
