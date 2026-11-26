// Home Ledger — charts.js
// Small SVG chart builders with no dependencies: a spending donut, grouped
// bars for income against spending, and a savings-rate trend line. Each
// function returns an SVG string the views drop into the page.

function esc(text) {
  return String(text)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

// Donut: one arc per category with a share above 1% of the month's spending.
// Returns the SVG plus a legend list the view renders beside it.
function donutChart(totals, size) {
  const entries = Object.keys(totals)
    .map((name) => ({ name, value: totals[name], color: categoryColor(name) }))
    .filter((e) => e.value > 0)
    .sort((a, b) => b.value - a.value);
  const total = entries.reduce((t, e) => t + e.value, 0) || 1;
  const r = 78;
  const cx = size / 2;
  const cy = size / 2;
  const stroke = 30;
  let angle = -Math.PI / 2;
  let arcs = '';
  for (const e of entries) {
    const share = e.value / total;
    const a0 = angle;
    const a1 = angle + share * Math.PI * 2;
    // A hair of gap between slices so the donut reads as separate wedges.
    const gap = 0.012;
    const x0 = cx + r * Math.cos(a0 + gap);
    const y0 = cy + r * Math.sin(a0 + gap);
    const x1 = cx + r * Math.cos(a1 - gap);
    const y1 = cy + r * Math.sin(a1 - gap);
    const large = a1 - a0 - gap * 2 > Math.PI ? 1 : 0;
    arcs +=
      '<path d="M ' + x0.toFixed(1) + ' ' + y0.toFixed(1) +
      ' A ' + r + ' ' + r + ' 0 ' + large + ' 1 ' + x1.toFixed(1) + ' ' + y1.toFixed(1) +
      '" fill="none" stroke="' + e.color + '" stroke-width="' + stroke + '" />\n';
    angle = a1;
  }
  const center =
    '<text x="' + cx + '" y="' + (cy - 6) + '" text-anchor="middle" class="donut-total">' +
    money(total) + '</text>' +
    '<text x="' + cx + '" y="' + (cy + 18) + '" text-anchor="middle" class="donut-label">spent</text>';
  return (
    '<svg viewBox="0 0 ' + size + ' ' + size + '" role="img" aria-label="Spending by category donut chart">' +
    arcs + center + '</svg>'
  );
}

// Grouped bars: income beside spending for each month in MONTHS.
function incomeBars(totalsByMonth, width, height) {
  const max = Math.max.apply(null, totalsByMonth.map((m) => Math.max(m.income, m.spending))) || 1;
  const padL = 58;
  const padB = 28;
  const padT = 24;
  const plotH = height - padT - padB;
  const plotW = width - padL - 12;
  const groupW = plotW / totalsByMonth.length;
  const barW = Math.min(34, (groupW - 36) / 2);
  let bars = '';
  let labels = '';
  totalsByMonth.forEach((m, i) => {
    const gx = padL + i * groupW + groupW / 2;
    const ih = (m.income / max) * plotH;
    const sh = (m.spending / max) * plotH;
    bars +=
      '<rect x="' + (gx - barW - 3).toFixed(1) + '" y="' + (padT + plotH - ih).toFixed(1) +
      '" width="' + barW + '" height="' + ih.toFixed(1) + '" rx="3" fill="#1d5c43" />' +
      '<rect x="' + (gx + 3).toFixed(1) + '" y="' + (padT + plotH - sh).toFixed(1) +
      '" width="' + barW + '" height="' + sh.toFixed(1) + '" rx="3" fill="#c05a2e" />';
    labels +=
      '<text x="' + gx.toFixed(1) + '" y="' + (height - 8) + '" text-anchor="middle" class="chart-axis">' +
      m.short + '</text>' +
      '<text x="' + (gx - barW / 2 - 3).toFixed(1) + '" y="' + (padT + plotH - ih - 5).toFixed(1) +
      '" text-anchor="middle" class="chart-value">' + money(m.income) + '</text>' +
      '<text x="' + (gx + barW / 2 + 3).toFixed(1) + '" y="' + (padT + plotH - sh - 5).toFixed(1) +
      '" text-anchor="middle" class="chart-value">' + money(m.spending) + '</text>';
  });
  const grid = [0.25, 0.5, 0.75, 1].map((f) => {
    const y = padT + plotH - f * plotH;
    return (
      '<line x1="' + padL + '" y1="' + y.toFixed(1) + '" x2="' + (width - 12) + '" y2="' + y.toFixed(1) + '" class="chart-grid" />' +
      '<text x="' + (padL - 6) + '" y="' + (y + 4).toFixed(1) + '" text-anchor="end" class="chart-axis">$' +
      Math.round((max * f) / 1000) + 'k</text>'
    );
  }).join('');
  return (
    '<svg viewBox="0 0 ' + width + ' ' + height + '" role="img" aria-label="Income against spending by month">' +
    grid + bars + labels + '</svg>'
  );
}

// Savings-rate trend: a line with a dot per month, Sep 50% → Oct 41% → Nov 39%.
function rateTrend(rates, width, height) {
  const padL = 44;
  const padB = 28;
  const padT = 22;
  const plotH = height - padT - padB;
  const plotW = width - padL - 16;
  const max = 60;
  const xs = rates.map((r, i) => padL + (i / (rates.length - 1)) * plotW);
  const ys = rates.map((r) => padT + plotH - (r.rate / max) * plotH);
  const grid = [0, 20, 40, 60].map((v) => {
    const y = padT + plotH - (v / max) * plotH;
    return (
      '<line x1="' + padL + '" y1="' + y.toFixed(1) + '" x2="' + (width - 16) + '" y2="' + y.toFixed(1) + '" class="chart-grid" />' +
      '<text x="' + (padL - 6) + '" y="' + (y + 4).toFixed(1) + '" text-anchor="end" class="chart-axis">' + v + '%</text>'
    );
  }).join('');
  const line = xs.map((x, i) => (i === 0 ? 'M ' : 'L ') + x.toFixed(1) + ' ' + ys[i].toFixed(1)).join(' ');
  const dots = rates.map((r, i) =>
    '<circle cx="' + xs[i].toFixed(1) + '" cy="' + ys[i].toFixed(1) + '" r="5" fill="#1d5c43" stroke="#fff" stroke-width="2" />' +
    '<text x="' + xs[i].toFixed(1) + '" y="' + (ys[i] - 12).toFixed(1) + '" text-anchor="middle" class="chart-value-strong">' + r.rate + '%</text>' +
    '<text x="' + xs[i].toFixed(1) + '" y="' + (height - 8) + '" text-anchor="middle" class="chart-axis">' + r.short + '</text>'
  ).join('');
  return (
    '<svg viewBox="0 0 ' + width + ' ' + height + '" role="img" aria-label="Savings rate trend chart">' +
    grid + '<path d="' + line + '" fill="none" stroke="#1d5c43" stroke-width="3" stroke-linecap="round" />' + dots + '</svg>'
  );
}

// A labelled progress bar: used for budget limits and savings goals.
function progressBar(used, limit, tone) {
  const ratio = limit > 0 ? Math.min(used / limit, 1) : 0;
  const over = limit > 0 && used > limit;
  const cls = over ? 'bar-fill bar-over' : tone === 'goal' ? 'bar-fill bar-goal' : 'bar-fill';
  return (
    '<div class="bar-track" role="img" aria-label="' + pct(used, limit) + '% used">' +
    '<div class="' + cls + '" style="width:' + (ratio * 100).toFixed(1) + '%"></div></div>'
  );
}
