// sloop-painter.js — the crimson enemy sloop: two red triangle sails,
// one mast, a low dark hull. The ship you can tell apart by silhouette.
function gullSloop(ctx, cx, cy, scale) {
  const sc = scale || 1;
  ctx.save();
  ctx.translate(cx, cy);
  ctx.scale(sc, sc);
  ctx.fillStyle = GULL_TOKENS.crimson;
  ctx.strokeStyle = GULL_TOKENS.ink;
  ctx.lineWidth = 2;
  // Port sail (tall triangle) and starboard sail (low triangle).
  ctx.beginPath();
  ctx.moveTo(0, -62); ctx.lineTo(-38, 8); ctx.lineTo(0, 8);
  ctx.closePath(); ctx.fill(); ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(0, -62); ctx.lineTo(36, 8); ctx.lineTo(0, 8);
  ctx.closePath(); ctx.fill(); ctx.stroke();
  // Mast + hull.
  ctx.strokeStyle = GULL_TOKENS.woodDark;
  ctx.lineWidth = 4;
  ctx.beginPath(); ctx.moveTo(0, -62); ctx.lineTo(0, 10); ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(-46, 8); ctx.lineTo(46, 8); ctx.lineTo(36, 22); ctx.lineTo(-36, 22);
  ctx.closePath();
  ctx.fillStyle = GULL_TOKENS.wood;
  ctx.fill();
  ctx.lineWidth = 2;
  ctx.strokeStyle = GULL_TOKENS.ink;
  ctx.stroke();
  ctx.restore();
}
