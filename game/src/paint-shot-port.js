// paint-shot-port.js — shot 2, the decision: pick 1 of 3 at Copperlaw
// Reach. The picked offer's effect shows in the centre panel; the
// ballast gauge, the enemy sloop and the sail-on button stay in view.
function gullOfferCard(ctx, offer, x, y, picked, index) {
  const w = 290, h = 372;
  gullPanel(ctx, x, y, w, h, GULL_TOKENS.parchment,
    picked ? GULL_TOKENS.gold : GULL_TOKENS.ink, picked ? 4 : 2);
  const cx = x + w / 2;
  gullInk(ctx, offer.name, cx, y + 28, 34, { align: 'center', weight: 900 });
  gullInk(ctx, offer.gain, cx, y + 80, 26,
    { kind: 'data', fill: GULL_TOKENS.crimson, align: 'center' });
  gullInk(ctx, offer.cost, cx, y + 118, 34, { align: 'center', weight: 900 });
  ctx.save();
  ctx.strokeStyle = GULL_TOKENS.ink;
  ctx.lineWidth = 2;
  ctx.beginPath(); ctx.moveTo(x + 30, y + 158); ctx.lineTo(x + w - 30, y + 158); ctx.stroke();
  ctx.restore();
  offer.lines.forEach((line, i) => {
    gullInk(ctx, line, cx, y + 178 + i * 32, 20, { kind: 'data', align: 'center' });
  });
  gullInk(ctx, `Press ${index} · ENTER to buy`, cx, y + 318, 18,
    { kind: 'data', align: 'center' });
}

function gullPaintPort(ctx, s, phase) {
  gullSky(ctx, 145, 60);
  gullSea(ctx, phase);
  gullInk(ctx, 'COPPERLAW REACH', 640, 46, 64,
    { fill: GULL_TOKENS.parchment, align: 'center', weight: 900 });
  gullInk(ctx, 'Cheap cacao here — load deep, sell far.', 640, 114, 24,
    { kind: 'data', fill: GULL_TOKENS.gold, align: 'center' });
  gullInk(ctx, `PICK 1 OF 3 — GOLD ${s.gold.toLocaleString('en-US')}`, 640, 140, 26,
    { fill: GULL_TOKENS.goldBright, align: 'center', weight: 900 });
  const cardX = [130, 485, 840];
  GULL_OFFERS.forEach((offer, i) => {
    gullOfferCard(ctx, offer, cardX[i], 170, s.picked === i + 1, i + 1);
  });
  const pickX = cardX[s.picked - 1] + 145;
  gullPill(ctx, pickX - 60, 153, 120, 34, GULL_TOKENS.gold, GULL_TOKENS.ink);
  gullInk(ctx, '✓ PICKED', pickX, 162, 18, { align: 'center', weight: 900 });
  gullPill(ctx, 880, 102, 190, 40, GULL_TOKENS.ink, GULL_TOKENS.gold);
  gullInk(ctx, 'ENEMY 4.5 nm', 975, 111, 20,
    { fill: GULL_TOKENS.foam, align: 'center', weight: 900 });
  // Centre panel: what the picked offer does to the ship.
  gullPanel(ctx, 340, 556, 480, 82, GULL_TOKENS.parchment);
  gullInk(ctx, GULL_OFFERS[s.picked - 1].big, 580, 568, 26,
    { align: 'center', weight: 900 });
  gullInk(ctx, `HOLD NOW — CACAO ${s.cacao} · POWDER ${s.powder} · CREW ${s.crew}`, 580, 604, 18,
    { kind: 'data', align: 'center' });
  gullShip(ctx, 140, 615, 14, 0.55);
  gullInk(ctx, 'BRINE MERIDIAN', 140, 660, 20,
    { fill: GULL_TOKENS.foam, align: 'center', weight: 900 });
  gullSloop(ctx, 1090, 615, 0.75);
  gullInk(ctx, 'CRIMSON SLOOP', 1005, 540, 20, { fill: GULL_TOKENS.foam, weight: 900 });
  gullBallast(ctx, s);
  gullPill(ctx, 830, 650, 150, 44, GULL_TOKENS.gold, GULL_TOKENS.ink);
  gullInk(ctx, 'SAIL ON', 905, 659, 22, { align: 'center', weight: 900 });
  gullHint(ctx, 688);
  gullFooter(ctx);
}
