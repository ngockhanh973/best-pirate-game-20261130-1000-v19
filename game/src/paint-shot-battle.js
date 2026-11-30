// paint-shot-battle.js — shot 3, the battle: dump cargo to level the
// guns. The dashed arc is the shot BEFORE the dump (wide, high); the
// solid gold arc is the shot AFTER (on the rings). Six crates go over
// the side, ringed in white.
function gullCrate(ctx, x, y) {
  ctx.save();
  ctx.fillStyle = '#6b3a1a';
  ctx.fillRect(x, y, 62, 55);
  ctx.lineWidth = 2;
  ctx.strokeStyle = GULL_TOKENS.ink;
  ctx.strokeRect(x, y, 62, 55);
  ctx.strokeStyle = GULL_TOKENS.gold;
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(x + 4, y + 4); ctx.lineTo(x + 58, y + 51);
  ctx.moveTo(x + 58, y + 4); ctx.lineTo(x + 4, y + 51);
  ctx.stroke();
  ctx.restore();
}

function gullPaintBattle(ctx, s, phase) {
  gullSky(ctx, 505, 55);
  gullSea(ctx, phase);
  gullIsland(ctx, 105, 305, 'MARROW CAY', 40, 268);
  gullIsland(ctx, 105, 525, 'COPPERLAW', 30, 488);
  gullShipPanel(ctx, s);
  gullWindPanel(ctx, s);
  gullPill(ctx, 355, 140, 540, 70, GULL_TOKENS.crimson, GULL_TOKENS.ink);
  gullInk(ctx, 'DUMP CARGO TO LEVEL GUNS', 625, 150, 30,
    { fill: GULL_TOKENS.foam, align: 'center', weight: 900 });
  gullInk(ctx, 'HEEL 20° → 9° · SPEED 7.8 → 8.4 kn', 625, 186, 20,
    { fill: GULL_TOKENS.foam, align: 'center' });
  gullPill(ctx, 24, 190, 330, 40, GULL_TOKENS.crimson, GULL_TOKENS.ink);
  gullInk(ctx, 'BEFORE — HEEL 20° · WIDE', 189, 199, 20,
    { fill: GULL_TOKENS.foam, align: 'center', weight: 900 });
  // BEFORE (dashed, wide) and AFTER (solid gold, on target) arcs share
  // the muzzle; the rings sit at the AFTER arc's end.
  const mz = gullMuzzle(430, 400, s.heel, 1);
  ctx.save();
  ctx.strokeStyle = GULL_TOKENS.crimson;
  ctx.lineWidth = 4;
  ctx.setLineDash([10, 8]);
  ctx.beginPath();
  ctx.moveTo(mz.x, mz.y);
  ctx.quadraticCurveTo(690, 205, 790, 250);
  ctx.stroke();
  ctx.setLineDash([]);
  ctx.strokeStyle = GULL_TOKENS.gold;
  ctx.beginPath();
  ctx.moveTo(mz.x, mz.y);
  ctx.quadraticCurveTo(700, 220, 835, 320);
  ctx.stroke();
  ctx.restore();
  gullRings(ctx, 835, 320);
  gullInk(ctx, '−29', 700, 332, 30, { fill: GULL_TOKENS.crimson, weight: 900 });
  gullShip(ctx, 430, 400, s.heel, 1);
  gullInk(ctx, '−69', 140, 405, 34, { fill: GULL_TOKENS.crimson, weight: 900 });
  gullInk(ctx, 'BRINE MERIDIAN', 430, 458, 22,
    { fill: GULL_TOKENS.foam, align: 'center', weight: 900 });
  gullPill(ctx, 700, 425, 220, 40, GULL_TOKENS.ink, GULL_TOKENS.gold);
  gullInk(ctx, 'ENEMY HULL 42%', 810, 434, 20,
    { fill: GULL_TOKENS.foam, align: 'center', weight: 900 });
  gullPill(ctx, 200, 495, 400, 40, GULL_TOKENS.gold, GULL_TOKENS.ink);
  gullInk(ctx, 'AFTER DUMP — HEEL 9° · ON TARGET', 400, 504, 19,
    { align: 'center', weight: 900 });
  for (let i = 0; i < 6; i++) gullCrate(ctx, 130 + i * 70, 570);
  ctx.save();
  ctx.strokeStyle = GULL_TOKENS.foam;
  ctx.lineWidth = 3;
  ctx.beginPath(); ctx.ellipse(345, 597, 240, 48, 0, 0, Math.PI * 2); ctx.stroke();
  ctx.restore();
  gullInk(ctx, '— 6 CRATES OVERBOARD', 165, 655, 20,
    { fill: GULL_TOKENS.foam, weight: 900 });
  gullPill(ctx, 600, 575, 130, 40, GULL_TOKENS.crimson, GULL_TOKENS.ink);
  gullInk(ctx, '−29 ×2', 665, 584, 20,
    { fill: GULL_TOKENS.foam, align: 'center', weight: 900 });
  gullSloop(ctx, 950, 230, 1);
  gullInk(ctx, 'CRIMSON SLOOP', 905, 308, 20, { fill: GULL_TOKENS.foam, weight: 900 });
  gullCompass(ctx, 1115, 390, s.wind);
  gullChartBig(ctx);
  gullHint(ctx, 688);
  gullBallast(ctx, s);
  gullPill(ctx, 905, 705, 330, 44, GULL_TOKENS.gold, GULL_TOKENS.ink);
  gullInk(ctx, 'STRUCK — PRIZE +1,400g', 1070, 714, 20,
    { align: 'center', weight: 900 });
  gullFooter(ctx);
}
