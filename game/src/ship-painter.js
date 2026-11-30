// ship-painter.js — the whole ship (hull + masts + sails) rotated by the
// heel angle, the bow cannon it fires from, and the three-streak wake.
// The gold deck trim is one straight line: the machine heel check fits it.
function gullRotatePoint(cx, cy, heel, lx, ly, scale) {
  const t = (heel * Math.PI) / 180;
  const c = Math.cos(t), s = Math.sin(t);
  return {
    x: cx + (lx * c - ly * s) * scale,
    y: cy + (lx * s + ly * c) * scale,
  };
}

function gullMuzzle(cx, cy, heel, scale) {
  return gullRotatePoint(cx, cy, heel, 124, -54, scale);
}

function gullStern(cx, cy, heel, scale) {
  return gullRotatePoint(cx, cy, heel, -105, 4, scale);
}

function gullWake(ctx, cx, cy, heel, scale) {
  const st = gullStern(cx, cy, heel, scale);
  const dirs = [[-128, 6, 130], [-104, 18, 105], [-84, 30, 80]];
  ctx.save();
  ctx.lineCap = 'round';
  for (const [dx, dy, len] of dirs) {
    const n = Math.hypot(dx, dy);
    const ux = (dx / n) * scale, uy = (dy / n) * scale;
    ctx.strokeStyle = 'rgba(248,243,226,0.55)';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(st.x + -uy * 7, st.y + ux * 7);
    ctx.lineTo(st.x + ux * len + -uy * 7, st.y + uy * len + ux * 7);
    ctx.stroke();
    ctx.strokeStyle = GULL_TOKENS.foam;
    ctx.lineWidth = 5;
    ctx.beginPath();
    ctx.moveTo(st.x, st.y);
    ctx.lineTo(st.x + ux * len, st.y + uy * len);
    ctx.stroke();
  }
  ctx.restore();
}

function gullSail(ctx, x0, x1, yTop, yBot) {
  ctx.beginPath();
  ctx.moveTo(x0, yBot);
  ctx.quadraticCurveTo((x0 + x1) / 2, yBot - 8, x1, yBot);
  ctx.lineTo(x1, yTop);
  ctx.quadraticCurveTo((x0 + x1) / 2, yTop + 8, x0, yTop);
  ctx.closePath();
  ctx.fillStyle = GULL_TOKENS.parchment;
  ctx.fill();
  ctx.lineWidth = 2;
  ctx.strokeStyle = GULL_TOKENS.ink;
  ctx.stroke();
  ctx.save();
  ctx.strokeStyle = 'rgba(33,20,16,0.4)';
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(x0, (yTop + yBot) / 2);
  ctx.lineTo(x1, (yTop + yBot) / 2);
  ctx.stroke();
  ctx.restore();
}

function gullShip(ctx, cx, cy, heel, scale) {
  const sc = scale || 1;
  gullWake(ctx, cx, cy, heel, sc);
  ctx.save();
  ctx.translate(cx, cy);
  ctx.rotate((heel * Math.PI) / 180);
  ctx.scale(sc, sc);
  // Hull: dark wood body, gold deck trim on top, five gold portholes.
  ctx.beginPath();
  ctx.moveTo(-105, -8); ctx.lineTo(105, -8); ctx.lineTo(96, 14); ctx.lineTo(-96, 14);
  ctx.closePath();
  ctx.fillStyle = GULL_TOKENS.wood;
  ctx.fill();
  ctx.lineWidth = 2.5;
  ctx.strokeStyle = GULL_TOKENS.ink;
  ctx.stroke();
  ctx.beginPath(); ctx.moveTo(-105, -8); ctx.lineTo(105, -8);
  ctx.strokeStyle = GULL_TOKENS.gold;
  ctx.lineWidth = 4;
  ctx.stroke();
  ctx.fillStyle = GULL_TOKENS.gold;
  for (const px of [-80, -40, 0, 40, 80]) {
    ctx.beginPath(); ctx.arc(px, 4, 4.5, 0, Math.PI * 2); ctx.fill();
  }
  // Stern block + bowsprit.
  ctx.fillStyle = GULL_TOKENS.woodDark;
  ctx.fillRect(-105, -26, 20, 18);
  ctx.beginPath(); ctx.moveTo(105, -8); ctx.lineTo(128, -16);
  ctx.strokeStyle = GULL_TOKENS.woodDark;
  ctx.lineWidth = 4;
  ctx.stroke();
  // Masts.
  ctx.strokeStyle = GULL_TOKENS.woodDark;
  ctx.lineWidth = 5;
  ctx.beginPath(); ctx.moveTo(-30, -8); ctx.lineTo(-30, -152); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(55, -8); ctx.lineTo(55, -136); ctx.stroke();
  // Sails: two per mast, parchment with a seam each.
  gullSail(ctx, -72, 12, -78, -14);
  gullSail(ctx, -66, 6, -142, -80);
  gullSail(ctx, 22, 92, -70, -12);
  gullSail(ctx, 28, 86, -128, -72);
  // Bow cannon, angled up from the bow: the arc starts at its muzzle.
  ctx.beginPath(); ctx.moveTo(100, -14); ctx.lineTo(124, -54);
  ctx.strokeStyle = GULL_TOKENS.woodDark;
  ctx.lineWidth = 6;
  ctx.stroke();
  ctx.fillStyle = GULL_TOKENS.ink;
  ctx.beginPath(); ctx.arc(124, -54, 4.5, 0, Math.PI * 2); ctx.fill();
  // Red flag on the main mast.
  ctx.fillStyle = GULL_TOKENS.crimson;
  ctx.beginPath(); ctx.moveTo(-30, -152); ctx.lineTo(-30, -132); ctx.lineTo(-8, -142);
  ctx.closePath(); ctx.fill();
  ctx.restore();
}
