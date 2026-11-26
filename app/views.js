// Home Ledger — views.js
// One render function per page. Each returns HTML for #view and wires up
// its own controls afterwards. The month shown is passed in; the router in
// main.js owns which page is live and which month is selected.

const App = { render: function () { window.HomeLedger.render(); } };

function statCard(label, value, sub, tone) {
  return (
    '<article class="stat ' + (tone || '') + '">' +
    '<p class="stat-label">' + esc(label) + '</p>' +
    '<p class="stat-value">' + esc(value) + '</p>' +
    '<p class="stat-sub">' + esc(sub) + '</p></article>'
  );
}

function monthSwitcher(currentKey) {
  const options = MONTHS.map((m) =>
    '<option value="' + m.key + '"' + (m.key === currentKey ? ' selected' : '') + '>' + m.label + '</option>'
  ).join('');
  return '<label class="month-switch">Month <select id="month-select" aria-label="Choose a month">' + options + '</select></label>';
}

function billRow(bill, withToggle) {
  const days = daysUntil(bill.due);
  const when = bill.paid
    ? 'Paid'
    : days === 0 ? 'Due today' : days === 1 ? 'Due tomorrow' : days > 0 ? 'Due in ' + days + ' days' : 'Overdue by ' + -days + ' days';
  const toggle = withToggle
    ? '<button class="btn btn-small" data-bill="' + bill.id + '">' + (bill.paid ? 'Mark unpaid' : 'Mark paid') + '</button>'
    : '';
  return (
    '<li class="bill-row' + (bill.paid ? ' bill-paid' : '') + '">' +
    '<span class="bill-dot' + (bill.paid ? ' bill-dot-paid' : '') + '"></span>' +
    '<span class="bill-main"><strong>' + esc(bill.name) + '</strong><span>' + niceDate(bill.due) + ' · ' + when + '</span></span>' +
    '<span class="bill-amount">' + money(bill.amount) + '</span>' + toggle + '</li>'
  );
}

// ---- Dashboard ------------------------------------------------------------

function renderDashboard(monthKey) {
  const t = monthTotals(monthKey);
  const cats = categoryTotals(monthKey);
  const top = Object.keys(cats).sort((a, b) => cats[b] - cats[a])[0];
  const upcoming = state.bills.filter((b) => !b.paid).sort((a, b) => a.due.localeCompare(b.due)).slice(0, 4);
  const month = state.months[monthKey];
  const recent = month.expenses.slice().sort((a, b) => b.date.localeCompare(a.date)).slice(0, 6);
  const legend = Object.keys(cats)
    .map((name) => ({ name, value: cats[name] }))
    .filter((e) => e.value > 0)
    .sort((a, b) => b.value - a.value)
    .map((e) =>
      '<li><span class="swatch" style="background:' + categoryColor(e.name) + '"></span>' +
      esc(e.name) + '<strong>' + money(e.value) + '</strong>' +
      '<span class="muted">' + pct(e.value, t.spending) + '%</span></li>'
    ).join('');

  return (
    '<section class="page-head">' +
    '<div><h1>The Alvarez household</h1>' +
    '<p class="lede">Every dollar in, every dollar out — one page the whole family can read at a glance.</p></div>' +
    monthSwitcher(monthKey) + '</section>' +
    '<section class="stats" aria-label="Month summary">' +
    statCard('Money in', money(t.income), '3 paydays and refunds in ' + monthLabel(monthKey), 'good') +
    statCard('Money out', money(t.spending), 'Across ' + month.expenses.length + ' purchases and bills') +
    statCard('Kept this month', money(t.saved), 'Saved, not spent — ' + t.rate + '% of income', 'good') +
    statCard('Savings rate', t.rate + '%', top ? 'Biggest spend: ' + top + ' at ' + money(cats[top]) : 'No spending yet') +
    '</section>' +
    '<section class="grid-2">' +
    '<article class="card"><h2>Where the money went</h2>' +
    '<div class="donut-wrap">' + donutChart(cats, 220) +
    '<ul class="legend">' + legend + '</ul></div>' +
    '<p class="card-note">Housing is the fixed anchor; groceries are the biggest bill the family can still steer.</p></article>' +
    '<article class="card"><h2>Bills coming up</h2>' +
    '<ul class="bill-list">' + upcoming.map((b) => billRow(b, false)).join('') + '</ul>' +
    '<p class="card-note">' + upcoming.length + ' bills due before the middle of December, ' +
    money(upcoming.reduce((s, b) => s + b.amount, 0)) + ' in all. <a href="#/bills">See all bills</a></p></article>' +
    '</section>' +
    '<section class="grid-2">' +
    '<article class="card"><h2>Savings goals</h2>' +
    state.goals.map((g) =>
      '<div class="goal"><div class="goal-head"><strong>' + esc(g.name) + '</strong>' +
      '<span>' + money(g.saved) + ' of ' + money(g.target) + ' · ' + pct(g.saved, g.target) + '%</span></div>' +
      progressBar(g.saved, g.target, 'goal') + '<p class="goal-note">' + esc(g.note) + '</p></div>'
    ).join('') + '</section>' +
    '<article class="card"><h2>Latest spending</h2>' +
    '<ul class="tx-list">' + recent.map((tx) =>
      '<li><span class="tx-date">' + niceDate(tx.date) + '</span><span class="tx-desc">' + esc(tx.desc) + '</span>' +
      '<span class="tx-cat">' + esc(tx.cat) + '</span><strong class="tx-amount">−' + money(tx.amount) + '</strong></li>'
    ).join('') + '</ul>' +
    '<p class="card-note"><a href="#/transactions">See all ' + month.expenses.length + ' ' + monthLabel(monthKey) + ' transactions</a></p></article>' +
    '</section>'
  );
}

// ---- Transactions ---------------------------------------------------------

let txFilterCat = 'All';
let txFilterText = '';

function renderTransactions(monthKey) {
  const month = state.months[monthKey];
  const cats = categoryTotals(monthKey);
  const shown = month.expenses
    .slice()
    .sort((a, b) => b.date.localeCompare(a.date))
    .filter((tx) => (txFilterCat === 'All' || tx.cat === txFilterCat) &&
      (txFilterText === '' || tx.desc.toLowerCase().includes(txFilterText)));
  const shownTotal = sumAmounts(shown);
  const catOptions = ['All'].concat(CATEGORIES.map((c) => c.name)).map((c) =>
    '<option' + (c === txFilterCat ? ' selected' : '') + '>' + esc(c) + '</option>'
  ).join('');

  return (
    '<section class="page-head"><div><h1>Transactions</h1>' +
    '<p class="lede">Everything the household spent in ' + monthLabel(monthKey) + ' — add a purchase, filter by category, or remove a mistake.</p></div>' +
    monthSwitcher(monthKey) + '</section>' +
    '<section class="card"><h2>Add a transaction</h2>' +
    '<form id="tx-form" class="tx-form">' +
    '<label>Date <input type="date" name="date" value="2026-11-26" required></label>' +
    '<label>What was it? <input type="text" name="desc" placeholder="e.g. GreenMart weekly shop" required maxlength="80"></label>' +
    '<label>Category <select name="cat">' + CATEGORIES.map((c) => '<option>' + esc(c.name) + '</option>').join('') + '</select></label>' +
    '<label>Amount ($) <input type="number" name="amount" min="0.01" step="0.01" placeholder="0.00" required></label>' +
    '<label>Type <select name="kind"><option value="expense">Spending</option><option value="income">Money in</option></select></label>' +
    '<button class="btn" type="submit">Add it</button></form>' +
    '<p class="card-note">Added transactions save in this browser and change the totals everywhere at once.</p></section>' +
    '<section class="card"><h2>All spending — ' + monthLabel(monthKey) + '</h2>' +
    '<div class="filters"><label>Category <select id="tx-cat">' + catOptions + '</select></label>' +
    '<label>Search <input type="search" id="tx-search" placeholder="Search purchases…" value="' + esc(txFilterText) + '"></label>' +
    '<p class="filter-total">Showing ' + shown.length + ' of ' + month.expenses.length + ' · ' + money(shownTotal) + '</p></div>' +
    (shown.length === 0
      ? '<p class="empty">Nothing matches that filter. Try another category or clear the search.</p>'
      : '<ul class="tx-list tx-list-full">' + shown.map((tx) => {
          const idx = month.expenses.indexOf(tx);
          return '<li><span class="tx-date">' + niceDate(tx.date) + '</span><span class="tx-desc">' + esc(tx.desc) + '</span>' +
            '<span class="tx-cat">' + esc(tx.cat) + '</span><strong class="tx-amount">−' + money(tx.amount) + '</strong>' +
            '<button class="btn btn-small btn-danger" data-del="' + idx + '">Delete</button></li>';
        }).join('') + '</ul>') +
    '<p class="card-note">Total spending this month: ' + money(sumAmounts(month.expenses)) + ' across ' + month.expenses.length +
    ' transactions. Money in: ' + money(sumAmounts(month.income)) + '.</p></section>'
  );
}

function wireTransactions(monthKey) {
  const form = document.getElementById('tx-form');
  if (form) {
    form.addEventListener('submit', (ev) => {
      ev.preventDefault();
      const data = new FormData(form);
      const amount = Math.round(Number(data.get('amount')) * 100) / 100;
      const desc = String(data.get('desc') || '').trim();
      const date = String(data.get('date') || monthKey + '-01');
      if (!desc || !(amount > 0)) return;
      if (data.get('kind') === 'income') {
        state.months[monthKey].income.push({ date, desc, amount });
      } else {
        state.months[monthKey].expenses.push({ date, desc, cat: String(data.get('cat')), amount });
      }
      saveState();
      form.reset();
      const dateInput = form.querySelector('input[name="date"]');
      if (dateInput) dateInput.value = '2026-11-26';
      App.render();
    });
  }
  const cat = document.getElementById('tx-cat');
  if (cat) cat.addEventListener('change', () => { txFilterCat = cat.value; App.render(); });
  const search = document.getElementById('tx-search');
  if (search) search.addEventListener('input', () => { txFilterText = search.value.trim().toLowerCase(); App.render(); });
  document.querySelectorAll('[data-del]').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.months[monthKey].expenses.splice(Number(btn.getAttribute('data-del')), 1);
      saveState();
      App.render();
    });
  });
}

// ---- Budgets --------------------------------------------------------------

function renderBudgets(monthKey) {
  const cats = categoryTotals(monthKey);
  const rows = CATEGORIES.map((c) => {
    const spent = cats[c.name] || 0;
    const b = budgetFor(monthKey, c.name);
    const left = Math.round((b.limit - spent) * 100) / 100;
    const over = spent > b.limit;
    const note = b.rolledFrom
      ? 'Rolled forward from ' + monthLabel(b.rolledFrom) + ' — no limit set for this month.'
      : 'Set for ' + monthLabel(monthKey) + '.';
    return (
      '<article class="budget-row' + (over ? ' budget-over' : '') + '">' +
      '<div class="budget-head"><strong>' + esc(c.name) + '</strong>' +
      '<span class="budget-figures">' + money(spent) + ' spent of ' + money(b.limit) + '</span></div>' +
      progressBar(spent, b.limit) +
      '<div class="budget-foot"><span class="' + (over ? 'over-text' : 'left-text') + '">' +
      (over ? money(-left) + ' over budget' : money(left) + ' left') + '</span>' +
      '<span class="muted">' + note + '</span>' +
      '<label class="budget-edit">Limit $ <input type="number" min="0" step="1" value="' + b.limit + '" data-budget-cat="' + esc(c.name) + '" aria-label="Monthly limit for ' + esc(c.name) + '"></label>' +
      '<button class="btn btn-small" data-save-budget="' + esc(c.name) + '">Save limit</button></div>' +
      '</article>'
    );
  }).join('');
  const totalLimit = CATEGORIES.reduce((t, c) => t + budgetFor(monthKey, c.name).limit, 0);
  const t = monthTotals(monthKey);
  const overCats = CATEGORIES.filter((c) => (cats[c.name] || 0) > budgetFor(monthKey, c.name).limit).length;

  return (
    '<section class="page-head"><div><h1>Budgets</h1>' +
    '<p class="lede">A limit for every category in ' + monthLabel(monthKey) + '. Change a limit and the bar, the leftover and the reports all follow.</p></div>' +
    monthSwitcher(monthKey) + '</section>' +
    '<section class="stats" aria-label="Budget summary">' +
    statCard('Planned spending', money(totalLimit), 'Sum of every category limit') +
    statCard('Actually spent', money(t.spending), 'Across ' + state.months[monthKey].expenses.length + ' transactions') +
    statCard('Still in the plan', money(Math.round((totalLimit - t.spending) * 100) / 100), overCats + ' categor' + (overCats === 1 ? 'y' : 'ies') + ' over budget', overCats ? '' : 'good') +
    '</section>' +
    '<section class="card budget-list">' + rows + '</section>' +
    '<p class="card-note">Limits are saved in this browser. A month with no limits of its own — like October — inherits the most recent month that set them.</p>'
  );
}

function wireBudgets(monthKey) {
  document.querySelectorAll('[data-save-budget]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const cat = btn.getAttribute('data-save-budget');
      const input = document.querySelector('[data-budget-cat="' + cat + '"]');
      const value = Math.max(0, Math.round(Number(input.value) || 0));
      if (!state.budgets[monthKey]) state.budgets[monthKey] = {};
      state.budgets[monthKey][cat] = value;
      saveState();
      App.render();
    });
  });
}

// ---- Reports --------------------------------------------------------------

function buildInsights(monthKey) {
  const t = monthTotals(monthKey);
  const cats = categoryTotals(monthKey);
  const ranked = Object.keys(cats).sort((a, b) => cats[b] - cats[a]);
  const top = ranked[0];
  const rates = MONTHS.map((m) => monthTotals(m.key).rate);
  const insights = [];
  if (top) {
    insights.push('<strong>' + esc(top) + '</strong> is the biggest spend at ' + money(cats[top]) + ' — about ' +
      pct(cats[top], t.spending) + '% of every dollar out in ' + monthLabel(monthKey) + '.');
  }
  if (rates[2] < rates[0]) {
    insights.push('The savings rate has slipped from ' + rates[0] + '% in September to ' + rates[2] +
      '% in November, mostly because October and November carried one-off repairs — a $400 washer fix, then $302 of brake pads.');
  }
  const overCats = CATEGORIES.filter((c) => (cats[c.name] || 0) > budgetFor(monthKey, c.name).limit);
  if (overCats.length) {
    insights.push(overCats.length + ' categor' + (overCats.length === 1 ? 'y is' : 'ies are') + ' over budget this month: ' +
      overCats.map((c) => esc(c.name)).join(', ') + '. The November limits were raised after October overspent in seven categories.');
  } else {
    insights.push('Every category is inside its limit this month — the plan is holding.');
  }
  const goal = state.goals[0];
  const monthsToGoal = Math.max(1, Math.ceil((goal.target - goal.saved) / Math.max(t.saved, 1)));
  insights.push('At November’s pace of ' + money(t.saved) + ' kept a month, the ' + esc(goal.name.toLowerCase()) +
    ' reaches ' + money(goal.target) + ' in about ' + (monthsToGoal === 1 ? 'one month' : monthsToGoal + ' months') + '.');
  insights.push('Housing takes ' + money(cats.Housing || 0) + ' of every month — fixed, planned, and never a surprise.');
  return insights;
}

function renderReports(monthKey) {
  const totalsByMonth = MONTHS.map((m) => {
    const t = monthTotals(m.key);
    return { short: m.short, income: t.income, spending: t.spending };
  });
  const rates = MONTHS.map((m) => ({ short: m.short, rate: monthTotals(m.key).rate }));
  const cats = categoryTotals(monthKey);
  const ranked = Object.keys(cats).sort((a, b) => cats[b] - cats[a]);
  const t = monthTotals(monthKey);
  const insights = buildInsights(monthKey);

  return (
    '<section class="page-head"><div><h1>Reports</h1>' +
    '<p class="lede">Three months side by side, in plain language — what came in, what went out, and what it means for the family.</p></div>' +
    monthSwitcher(monthKey) + '</section>' +
    '<section class="grid-2">' +
    '<article class="card"><h2>Money in vs money out</h2>' +
    incomeBars(totalsByMonth, 560, 300) +
    '<p class="legend-line"><span class="swatch" style="background:#1d5c43"></span> Money in &nbsp; <span class="swatch" style="background:#c05a2e"></span> Money out</p></article>' +
    '<article class="card"><h2>Savings rate — Sep to Nov</h2>' +
    rateTrend(rates, 560, 300) +
    '<p class="card-note">September 50% · October 41% · November ' + rates[2].rate + '%. Two one-off repairs pulled the rate down; the underlying habit is steady.</p></article>' +
    '</section>' +
    '<section class="grid-2">' +
    '<article class="card"><h2>Where November’s money went</h2>' +
    '<table class="cat-table"><thead><tr><th>Category</th><th>Spent</th><th>Share</th><th>Limit</th></tr></thead><tbody>' +
    ranked.map((name) =>
      '<tr><td><span class="swatch" style="background:' + categoryColor(name) + '"></span>' + esc(name) + '</td>' +
      '<td>' + money(cats[name]) + '</td><td>' + pct(cats[name], t.spending) + '%</td>' +
      '<td>' + money(budgetFor(monthKey, name).limit) + '</td></tr>'
    ).join('') + '</tbody></table></article>' +
    '<article class="card"><h2>What this means</h2><ul class="insights">' +
    insights.map((s) => '<li>' + s + '</li>').join('') + '</ul>' +
    '<p class="card-note">Figures as of ' + AS_OF_LABEL + '. <a href="#/budgets">Adjust the budgets</a> to see the plan change.</p></article>' +
    '</section>'
  );
}

// ---- Bills ----------------------------------------------------------------

function renderBills() {
  const sorted = state.bills.slice().sort((a, b) => a.due.localeCompare(b.due));
  const unpaid = sorted.filter((b) => !b.paid);
  const unpaidTotal = unpaid.reduce((s, b) => s + b.amount, 0);
  const paid = sorted.filter((b) => b.paid);
  return (
    '<section class="page-head"><div><h1>Bills</h1>' +
    '<p class="lede">Every regular bill, its due date and whether it is paid. Mark one paid and it moves to the done list — and off the dashboard’s “coming up”.</p></div></section>' +
    '<section class="stats" aria-label="Bills summary">' +
    statCard('Still to pay', money(unpaidTotal), unpaid.length + ' bills outstanding') +
    statCard('Next bill', unpaid.length ? esc(unpaid[0].name) : 'Nothing outstanding', unpaid.length ? niceDate(unpaid[0].due) + ' · ' + money(unpaid[0].amount) : '') +
    statCard('Paid this cycle', money(paid.reduce((s, b) => s + b.amount, 0)), paid.length + ' bills already settled', 'good') +
    '</section>' +
    '<section class="card"><h2>To pay</h2>' +
    (unpaid.length
      ? '<ul class="bill-list">' + unpaid.map((b) => billRow(b, true)).join('') + '</ul>'
      : '<p class="empty">Everything is paid. Nice work.</p>') + '</section>' +
    '<section class="card"><h2>Paid</h2>' +
    (paid.length
      ? '<ul class="bill-list">' + paid.map((b) => billRow(b, true)).join('') + '</ul>'
      : '<p class="empty">Nothing paid yet.</p>') + '</section>'
  );
}

function wireBills() {
  document.querySelectorAll('[data-bill]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const bill = state.bills.find((b) => b.id === btn.getAttribute('data-bill'));
      if (bill) {
        bill.paid = !bill.paid;
        saveState();
        App.render();
      }
    });
  });
}
