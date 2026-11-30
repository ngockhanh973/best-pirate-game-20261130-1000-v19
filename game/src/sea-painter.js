// sea-painter.js — sky band, sun, charted sea (grid + swell), named
// islands and the target rings. The sea is drawn first; everything else
// paints over it.
function gullSky(ctx, sunX, sunY) {
  const grad = ctx.createLinearGradient(0, 0, 0, 100);
  grad.addColorStop(0, GULL_TOKENS.skyTop);
  grad.addColorStop(1, GULL_TOKENS.skyBottom);
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 1280, 100);
  ctx.save();
  ctx.globalAlpha = 0.35;
  ctx.fillStyle = GULL_TOKENS.gold;
  ctx.beginPath(); ctx.arc(sunX, sunY, 46, 0, Math.PI * 2); ctx.fill();
  ctx.restore();
  ctx.fillStyle = GULL_TOKENS.foam;
  ctx.beginPath(); ctx.arc(sunX, sunY, 28, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = GULL_TOKENS.goldBright;
  ctx.beginPath(); ctx.arc(sunX, sunY, 20, 0, Math.PI * 2); ctx.fill();
}

function gullSea(ctx, phase) {
  const grad = ctx.createLinearGradient(0, 100, 0, 800);
  grad.addColorStop(0, GULL_TOKENS.sea);
  grad.addColorStop(1, GULL_TOKENS.seaDeep);
  ctx.fillStyle = grad;
  ctx.fillRect(0, 100, 1280, 700);
  ctx.save();
  ctx.strokeStyle = 'rgba(248,243,226,0.07)';
  ctx.lineWidth = 1;
  for (let x = 64; x < 1280; x += 64) {
    ctx.beginPath(); ctx.moveTo(x, 100); ctx.lineTo(x, 800); ctx.stroke();
  }
  for (let y = 164; y < 800; y += 64) {
    ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(1280, y); ctx.stroke();
  }
  ctx.restore();
  // Slow swell: three faint arcs low on the water, drifting with phase.
  ctx.save();
  ctx.strokeStyle = 'rgba(248,243,226,0.28)';
  ctx.lineWidth = 2;
  const drift = Math.sin(phase) * 3;
  for (const [wx, wy, wr] of [[600 + drift, 748, 130], [1050 - drift, 762, 150], [150 + drift, 770, 110]]) {
    ctx.beginPath(); ctx.arc(wx, wy, wr, Math.PI * 1.15, Math.PI * 1.85); ctx.stroke();
  }
  ctx.restore();
}

function gullIsland(ctx, cx, cy, label, labelX, labelY) {
  ctx.save();
  ctx.fillStyle = GULL_TOKENS.parchment;
  ctx.strokeStyle = GULL_TOKENS.ink;
  ctx.lineWidth = 2;
  ctx.beginPath(); ctx.ellipse(cx, cy, 76, 13, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
  ctx.fillStyle = GULL_TOKENS.ink;
  for (const dx of [-38, 0, 38]) {
    ctx.beginPath(); ctx.arc(cx + dx, cy, 3.5, 0, Math.PI * 2); ctx.fill();
  }
  ctx.fillStyle = GULL_TOKENS.gold;
  ctx.beginPath(); ctx.arc(cx - 19, cy, 3.5, 0, Math.PI * 2); ctx.fill();
  ctx.restore();
  gullInk(ctx, label, labelX, labelY, 20, { fill: GULL_TOKENS.foam, weight: 900 });
}

function gullRings(ctx, cx, cy) {
  ctx.save();
  ctx.strokeStyle = GULL_TOKENS.parchment;
  ctx.lineWidth = 3;
  for (const r of [26, 44, 62]) {
    ctx.beginPath(); ctx.arc(cx, cy, r, 0, Math.PI * 2); ctx.stroke();
  }
  ctx.fillStyle = GULL_TOKENS.crimson;
  ctx.beginPath(); ctx.arc(cx, cy, 5, 0, Math.PI * 2); ctx.fill();
  ctx.restore();
}
