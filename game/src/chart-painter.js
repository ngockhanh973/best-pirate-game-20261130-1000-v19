// chart-painter.js — the chart of the six ports. Two rows of three
// labels, each label measured and boxed in the ledger so the gaps can be
// checked by machine (≥8px apart, ≥6px from the panel edge). The route
// is one simple line: no crossings, no X over a label.
function gullChart(ctx, box, layout) {
  ctx.save();
  ctx.fillStyle = GULL_TOKENS.seaDeep;
  ctx.fillRect(box.x, box.y, box.w, box.h);
  ctx.lineWidth = 3;
  ctx.strokeStyle = GULL_TOKENS.crimson;
  ctx.strokeRect(box.x, box.y, box.w, box.h);
  ctx.restore();
  gullInk(ctx, 'CHART — 6 PORTS', box.x + 16, box.y + 12, 20,
    { fill: GULL_TOKENS.gold, weight: 900 });
  // Route first (under the dots), then dots, then labels on top.
  ctx.save();
  ctx.strokeStyle = GULL_TOKENS.gold;
  ctx.lineWidth = 2.5;
  for (const [ax, ay, bx, by] of layout.routes) {
    ctx.beginPath(); ctx.moveTo(ax, ay); ctx.lineTo(bx, by); ctx.stroke();
  }
  ctx.restore();
  for (const [dx, dy, dest] of layout.dots) {
    ctx.save();
    ctx.fillStyle = dest ? GULL_TOKENS.foam : GULL_TOKENS.gold;
    ctx.strokeStyle = GULL_TOKENS.ink;
    ctx.lineWidth = 1.5;
    ctx.beginPath(); ctx.arc(dx, dy, 7, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.restore();
  }
  for (const row of [layout.row1, layout.row2]) {
    for (const item of row) {
      gullInk(ctx, item.text, item.x, item.y, 18,
        { fill: GULL_TOKENS.foam, weight: 900, key: 'chart-' + item.key });
    }
  }
}

// Big chart: shots 1 and 3, panel (800, 478, 456, 195).
function gullChartBig(ctx) {
  gullChart(ctx, { x: 800, y: 478, w: 456, h: 195 }, {
    row1: [
      { key: 'marrow', text: 'MARROW', x: 818, y: 530 },
      { key: 'gullrest', text: 'GULLREST', x: 960, y: 530 },
      { key: 'saltpire', text: 'SALTPIRE', x: 1105, y: 530 },
    ],
    row2: [
      { key: 'copperlaw', text: 'COPPERLAW', x: 812, y: 640 },
      { key: 'wreckbell', text: 'WRECKBELL', x: 945, y: 640 },
      { key: 'blacktide', text: 'BLACKTIDE', x: 1090, y: 640 },
    ],
    dots: [
      [855, 585, false], [1007, 585, false], [1150, 585, true],
      [869, 635, false], [997, 635, false], [1142, 635, false],
    ],
    routes: [
      [869, 635, 1007, 585], [1007, 585, 1150, 585],
      [869, 635, 997, 635], [997, 635, 1142, 635],
    ],
  });
}

// Small chart: shot 4, panel (130, 304, 510, 176).
function gullChartSmall(ctx) {
  gullChart(ctx, { x: 130, y: 304, w: 510, h: 176 }, {
    row1: [
      { key: 'marrow', text: 'MARROW', x: 150, y: 345 },
      { key: 'gullrest', text: 'GULLREST', x: 305, y: 345 },
      { key: 'saltpire', text: 'SALTPIRE', x: 480, y: 345 },
    ],
    row2: [
      { key: 'copperlaw', text: 'COPPERLAW', x: 142, y: 452 },
      { key: 'wreckbell', text: 'WRECKBELL', x: 300, y: 452 },
      { key: 'blacktide', text: 'BLACKTIDE', x: 478, y: 452 },
    ],
    dots: [
      [187, 393, false], [352, 393, false], [525, 393, true],
      [199, 433, false], [352, 433, false], [530, 433, false],
    ],
    routes: [
      [199, 433, 352, 393], [352, 393, 525, 393],
      [199, 433, 352, 433], [352, 433, 530, 433],
    ],
  });
}
