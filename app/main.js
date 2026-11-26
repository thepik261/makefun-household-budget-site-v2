// Home Ledger — main.js
// The router: hash routes (#/, #/transactions, #/budgets, #/reports,
// #/bills) pick a view, the month selector picks the month, and render()
// rebuilds #view from the data. Nothing here fetches anything — the whole
// site runs from its own files.

(function () {
  let currentMonth = CURRENT_MONTH;

  const ROUTES = {
    '': { title: 'Dashboard', render: renderDashboard },
    transactions: { title: 'Transactions', render: renderTransactions, wire: wireTransactions },
    budgets: { title: 'Budgets', render: renderBudgets, wire: wireBudgets },
    reports: { title: 'Reports', render: renderReports },
    bills: { title: 'Bills', render: renderBills, wire: wireBills },
  };

  function routeKey() {
    const hash = window.location.hash || '#/';
    const key = hash.replace(/^#\/?/, '').split('?')[0].split('/')[0];
    return ROUTES[key] ? key : '';
  }

  function render() {
    const key = routeKey();
    const route = ROUTES[key];
    const view = document.getElementById('view');
    view.innerHTML = route.render(currentMonth);
    document.title = 'Home Ledger — ' + route.title;
    document.querySelectorAll('.nav-link').forEach((a) => {
      a.classList.toggle('active', a.getAttribute('href') === '#/' + key);
    });
    if (route.wire) route.wire(currentMonth);
    const select = document.getElementById('month-select');
    if (select) {
      select.addEventListener('change', () => {
        currentMonth = select.value;
        render();
      });
    }
    const reset = document.getElementById('reset-demo');
    if (reset) {
      reset.addEventListener('click', () => {
        resetState();
        currentMonth = CURRENT_MONTH;
        render();
      });
    }
    window.scrollTo(0, 0);
  }

  window.HomeLedger = { render: render };

  window.addEventListener('hashchange', render);
  document.addEventListener('DOMContentLoaded', render);
  if (document.readyState !== 'loading') render();
})();
