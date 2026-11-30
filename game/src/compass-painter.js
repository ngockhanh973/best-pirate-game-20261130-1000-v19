// compass-painter.js — the wind compass. The gold needle points where
// the wind blows FROM the dial's edge: NW leans up-left, W points left.
// Letters sit outside the needle's sampling circle on purpose.
function gullCompass(ctx, cx, cy, wind) {
  ctx.save();
  ctx.fillStyle = GULL_TOKENS.ink;
  ctx.beginPath(); ctx.arc(cx, cy, 58, 0, Math.PI * 2); ctx.fill();
  ctx.lineWidth = 3;
  ctx.strokeStyle = GULL_TOKENS.parchment;
  ctx.stroke();
  ctx.beginPath(); ctx.arc(cx, cy, 48, 0, Math.PI * 2);
  ctx.lineWidth = 1.5;
  ctx.strokeStyle = GULL_TOKENS.gold;
  ctx.stroke();
  // Needle: long kite toward the wind, short tail behind it.
  const ang = wind === 'W' ? Math.PI : -Math.PI * 0.75;
  const dx = Math.cos(ang), dy = Math.sin(ang);
  const px = -dy, py = dx;
  ctx.beginPath();
  ctx.moveTo(cx + dx * 52, cy + dy * 52);
  ctx.lineTo(cx + px * 9, cy + py * 9);
  ctx.lineTo(cx - dx * 20, cy - dy * 20);
  ctx.lineTo(cx - px * 9, cy - py * 9);
  ctx.closePath();
  ctx.fillStyle = GULL_TOKENS.gold;
  ctx.fill();
  ctx.fillStyle = GULL_TOKENS.foam;
  ctx.beginPath(); ctx.arc(cx, cy, 6, 0, Math.PI * 2); ctx.fill();
  ctx.restore();
  gullInk(ctx, 'N', cx, cy - 96, 22, { fill: GULL_TOKENS.goldBright, align: 'center', weight: 900 });
  gullInk(ctx, 'S', cx, cy + 62, 22, { fill: GULL_TOKENS.goldBright, align: 'center', weight: 900 });
  gullInk(ctx, 'E', cx + 80, cy - 11, 22, { fill: GULL_TOKENS.goldBright, align: 'center', weight: 900 });
  gullInk(ctx, 'W', cx - 80, cy - 11, 22, { fill: GULL_TOKENS.goldBright, align: 'center', weight: 900 });
}
