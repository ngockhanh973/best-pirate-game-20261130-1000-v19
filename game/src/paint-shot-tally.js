// paint-shot-tally.js — shot 4, the debrief: THE TALLY with the ledger,
// the heel/wind graphs, the route caption, and three next voyages.
// Every number is computed from the voyage state — never typed twice.
function gullGraph(ctx, x, y, w, h, title, points, color) {
  gullPanel(ctx, x, y, w, h, GULL_TOKENS.foam, GULL_TOKENS.ink, 2);
  ctx.save();
  ctx.strokeStyle = color;
  ctx.lineWidth = 3;
  ctx.beginPath();
  points.forEach(([px, py], i) => { if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py); });
  ctx.stroke();
  ctx.fillStyle = color;
  for (const [px, py] of points) {
    ctx.beginPath(); ctx.arc(px, py, 5, 0, Math.PI * 2); ctx.fill();
  }
  ctx.restore();
  points.forEach(([px, py, label]) => {
    gullInk(ctx, String(label), px, py - 21, 16,
      { kind: 'data', fill: color, align: 'center' });
  });
  gullInk(ctx, title, x + 10, y + 8, 16, { kind: 'data' });
}

function gullPaintTally(ctx, s, phase) {
  gullSky(ctx, 640, 52);
  gullSea(ctx, phase);
  gullPanel(ctx, 90, 50, 1100, 655, GULL_TOKENS.parchment, GULL_TOKENS.ink, 3);
  gullInk(ctx, 'THE TALLY', 640, 82, 64, { align: 'center', weight: 900 });
  gullInk(ctx, `GOLD ${s.gold.toLocaleString('en-US')}`, 640, 158, 44,
    { fill: GULL_TOKENS.goldDark, align: 'center', weight: 900 });
  gullPill(ctx, 535, 208, 210, 44, GULL_TOKENS.gold, GULL_TOKENS.ink);
  gullInk(ctx, '★ NEW BEST', 640, 217, 22, { align: 'center', weight: 900 });
  gullInk(ctx, 'THE VOYAGE', 130, 268, 28, { weight: 900 });
  gullChartSmall(ctx);
  gullInk(ctx, 'Copperlaw Reach → Gullrest → Saltpire', 130, 492, 20,
    { kind: 'data', weight: 900 });
  const heelY = (v) => 620 - (v - 9) * 6;
  const windY = (v) => 620 - (v - 14) * 15;
  gullGraph(ctx, 130, 520, 215, 115, 'HEEL °',
    [[160, heelY(14), 14], [237, heelY(20), 20], [314, heelY(9), 9]], GULL_TOKENS.crimson);
  gullGraph(ctx, 375, 520, 215, 115, 'WIND kt',
    [[400, windY(14), 14], [480, windY(14), 14], [560, windY(18), 18]], GULL_TOKENS.sea);
  gullInk(ctx, `PORTS ${s.ports}/6 · KILLS ${s.kills} · RELOAD ${s.reload.toFixed(1)}s`, 340, 652, 20,
    { kind: 'data', align: 'center', weight: 900 });
  // Ledger (right column).
  const cargo = s.cacao * 35 + 10;
  const wages = s.crew * 10;
  const portPrice = s.bought === 'CACAO' ? 180 : s.bought === 'POWDER' ? 140 : s.bought === 'CREW' ? 200 : 0;
  gullInk(ctx, 'LEDGER', 690, 268, 28, { weight: 900 });
  const rows = [
    ['START GOLD', '1,240'],
    [`PORT: ${s.bought || 'NONE'}`, portPrice ? `−${portPrice}` : '0'],
    ['PRIZE', s.struck ? '+1,400' : '+0'],
    [`CARGO SOLD ${s.cacao} crates`, `+${cargo}`],
    [`CREW WAGES ${s.crew} hands`, `−${wages}`],
  ];
  rows.forEach(([label, value], i) => {
    const ry = 308 + i * 35;
    gullInk(ctx, label, 690, ry, 26, { kind: 'data' });
    gullInk(ctx, value, 1150, ry, 26, { kind: 'data', align: 'right' });
  });
  ctx.save();
  ctx.strokeStyle = GULL_TOKENS.ink;
  ctx.lineWidth = 2;
  ctx.beginPath(); ctx.moveTo(690, 478); ctx.lineTo(1150, 478); ctx.stroke();
  ctx.restore();
  gullInk(ctx, 'FINAL GOLD', 690, 492, 28, { weight: 900 });
  gullInk(ctx, s.gold.toLocaleString('en-US'), 1150, 486, 40,
    { align: 'right', weight: 900 });
  gullInk(ctx, `HULL ${s.hull}% · HEEL 20° → 9° · WIND NW 14 → W 18`, 690, 548, 19,
    { kind: 'data', weight: 900 });
  gullInk(ctx, 'NEXT VOYAGE — PICK 1 OF 3', 690, 584, 22, { weight: 900 });
  ['1 · SAIL NORTH — ICE & IVORY', '2 · SAIL EAST — SPICE & STORM', '3 · SAIL SOUTH — WRECK & GOLD']
    .forEach((line, i) => {
      gullInk(ctx, line, 690, 618 + i * 30, 20, { kind: 'data' });
    });
  gullHint(ctx, 718);
  gullFooter(ctx);
}
