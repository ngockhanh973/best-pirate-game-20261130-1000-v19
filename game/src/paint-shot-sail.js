// paint-shot-sail.js — shot 1, the gameplay thesis: ship under sail on a
// charted sea, crew/cargo panel, enemy sail on the horizon, cannon arc
// drawn on the water. THE FIX vs v18: the dashed arc ENDS at the X (the
// miss point, ~158px short of the rings), it never touches the target.
function gullPaintSail(ctx, s, phase) {
  gullSky(ctx, 505, 55);
  gullSea(ctx, phase);
  gullIsland(ctx, 105, 305, 'MARROW CAY', 40, 268);
  gullIsland(ctx, 575, 140, 'GULLREST', 528, 108);
  gullRings(ctx, 790, 145);
  gullInk(ctx, 'SALTPIRE', 860, 178, 20, { fill: GULL_TOKENS.foam, weight: 900 });
  gullIsland(ctx, 105, 612, 'COPPERLAW REACH', 30, 575);
  gullIsland(ctx, 475, 642, 'WRECKBELL SOUND', 395, 605);
  gullShipPanel(ctx, s);
  gullWindPanel(ctx, s);
  // The miss pill, clear of the sails below it.
  gullPill(ctx, 325, 180, 390, 44, GULL_TOKENS.ink, GULL_TOKENS.gold);
  gullInk(ctx, 'ARC BENDS WITH HEEL — MISS', 520, 190, 22,
    { fill: GULL_TOKENS.goldBright, align: 'center', weight: 900 });
  // Arc: muzzle -> X. The X is the shot's landing point, short of the
  // rings on SALTPIRE, so the MISS pill reads true.
  const mz = gullMuzzle(430, 400, s.heel, 1);
  const X = { x: 672, y: 250 };
  ctx.save();
  ctx.strokeStyle = GULL_TOKENS.crimson;
  ctx.lineWidth = 4;
  ctx.setLineDash([10, 8]);
  ctx.beginPath();
  ctx.moveTo(mz.x, mz.y);
  ctx.quadraticCurveTo(712, 282, X.x, X.y);
  ctx.stroke();
  ctx.restore();
  ctx.save();
  ctx.fillStyle = GULL_TOKENS.crimson;
  ctx.strokeStyle = GULL_TOKENS.foam;
  ctx.lineWidth = 2;
  ctx.beginPath(); ctx.arc(X.x, X.y, 14, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
  ctx.strokeStyle = GULL_TOKENS.foam;
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(X.x - 7, X.y - 7); ctx.lineTo(X.x + 7, X.y + 7);
  ctx.moveTo(X.x + 7, X.y - 7); ctx.lineTo(X.x - 7, X.y + 7);
  ctx.stroke();
  ctx.restore();
  gullShip(ctx, 430, 400, s.heel, 1);
  gullInk(ctx, 'BRINE MERIDIAN', 430, 458, 22,
    { fill: GULL_TOKENS.foam, align: 'center', weight: 900 });
  gullPill(ctx, 715, 430, 170, 40, GULL_TOKENS.ink, GULL_TOKENS.gold);
  gullInk(ctx, 'ENEMY 2.1 nm', 800, 439, 20,
    { fill: GULL_TOKENS.foam, align: 'center', weight: 900 });
  gullSloop(ctx, 1050, 300, 1);
  gullInk(ctx, 'CRIMSON SLOOP', 880, 345, 20, { fill: GULL_TOKENS.foam, weight: 900 });
  gullCompass(ctx, 1115, 390, s.wind);
  gullChartBig(ctx);
  gullHint(ctx, 688);
  gullBallast(ctx, s);
  gullFooter(ctx);
}
