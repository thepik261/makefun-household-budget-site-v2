// Home Ledger — the household's money, held in one place.
// data.js owns the seed data for the Alvarez household (September–November
// 2026) and the little store that keeps the family's edits in localStorage.
// Every figure on the site is computed from this file, so the dashboard,
// the transactions list, the budgets and the reports can never disagree.

const CATEGORIES = [
  { name: 'Housing', color: '#1d5c43' },
  { name: 'Groceries', color: '#2e8b57' },
  { name: 'Transport', color: '#4a7fb5' },
  { name: 'Utilities', color: '#8a6d3b' },
  { name: 'Dining out', color: '#c05a2e' },
  { name: 'Entertainment', color: '#7a5aa6' },
  { name: 'Health', color: '#b03a5b' },
  { name: 'Clothing', color: '#5b7a6a' },
  { name: 'Kids', color: '#d9930d' },
  { name: 'Home', color: '#6b4f2a' },
  { name: 'Misc', color: '#7d8891' },
];

const MONTHS = [
  { key: '2026-09', label: 'September 2026', short: 'Sep' },
  { key: '2026-10', label: 'October 2026', short: 'Oct' },
  { key: '2026-11', label: 'November 2026', short: 'Nov' },
];

const CURRENT_MONTH = '2026-11';
// The site is a snapshot of the household on this day; bills count down from it.
const AS_OF = '2026-11-26';
const AS_OF_LABEL = '26 November 2026';

// Seeded money, September–November 2026. November adds up exactly:
// $6,850.00 in, $4,179.85 out, $2,670.15 kept, a 39% savings rate.
// September: $6,700.00 in, $3,350.00 out, 50%. October: $6,900.00 in,
// $4,071.00 out, 41%.
const SEED = {
  months: {
    '2026-09': {
      income: [
        { date: '2026-09-01', desc: 'Salary — Maria Alvarez (City Library)', amount: 5400.0 },
        { date: '2026-09-14', desc: 'Freelance design — Carlos Alvarez', amount: 1000.0 },
        { date: '2026-09-21', desc: 'Bank interest + card refund', amount: 300.0 },
      ],
      expenses: [
        { date: '2026-09-01', desc: 'September rent — Alvarez family home', cat: 'Housing', amount: 1450.0 },
        { date: '2026-09-05', desc: 'GreenMart weekly shop', cat: 'Groceries', amount: 210.2 },
        { date: '2026-09-12', desc: 'GreenMart weekly shop', cat: 'Groceries', amount: 198.3 },
        { date: '2026-09-19', desc: 'GreenMart weekly shop', cat: 'Groceries', amount: 203.9 },
        { date: '2026-09-06', desc: 'Fuel — family car', cat: 'Transport', amount: 42.1 },
        { date: '2026-09-13', desc: 'Fuel — family car', cat: 'Transport', amount: 38.3 },
        { date: '2026-09-02', desc: 'Monthly bus passes (2)', cat: 'Transport', amount: 65.0 },
        { date: '2026-09-20', desc: 'Parking — city centre', cat: 'Transport', amount: 67.2 },
        { date: '2026-09-11', desc: 'Electricity — City Power', cat: 'Utilities', amount: 89.5 },
        { date: '2026-09-13', desc: 'Water — City Water', cat: 'Utilities', amount: 38.6 },
        { date: '2026-09-06', desc: 'Internet — FiberLink', cat: 'Utilities', amount: 59.99 },
        { date: '2026-09-09', desc: 'Mobile phones — two lines', cat: 'Utilities', amount: 73.26 },
        { date: '2026-09-07', desc: 'Family dinner — La Cocina', cat: 'Dining out', amount: 54.3 },
        { date: '2026-09-14', desc: 'Pizza night — Tony’s', cat: 'Dining out', amount: 38.75 },
        { date: '2026-09-21', desc: 'Sunday brunch — Maple Cafe', cat: 'Dining out', amount: 35.35 },
        { date: '2026-09-04', desc: 'StreamFlix subscription', cat: 'Entertainment', amount: 15.99 },
        { date: '2026-09-18', desc: 'Movie night — cinema tickets', cat: 'Entertainment', amount: 32.0 },
        { date: '2026-09-25', desc: 'Bookshop — two paperbacks', cat: 'Entertainment', amount: 16.26 },
        { date: '2026-09-10', desc: 'Pharmacy — prescriptions', cat: 'Health', amount: 28.9 },
        { date: '2026-09-15', desc: 'Gym membership — Carlos', cat: 'Health', amount: 35.0 },
        { date: '2026-09-22', desc: 'Vitamins and first aid', cat: 'Health', amount: 32.1 },
        { date: '2026-09-03', desc: 'School lunches — September', cat: 'Kids', amount: 85.0 },
        { date: '2026-09-10', desc: 'Art supplies — Sofia', cat: 'Kids', amount: 40.0 },
        { date: '2026-09-24', desc: 'Washer repair — HomeFix', cat: 'Home', amount: 400.0 },
      ],
    },
    '2026-10': {
      income: [
        { date: '2026-10-01', desc: 'Salary — Maria Alvarez (City Library)', amount: 5400.0 },
        { date: '2026-10-15', desc: 'Freelance design — Carlos Alvarez', amount: 1200.0 },
        { date: '2026-10-20', desc: 'Bank interest + card refund', amount: 300.0 },
      ],
      expenses: [
        { date: '2026-10-01', desc: 'October rent — Alvarez family home', cat: 'Housing', amount: 1450.0 },
        { date: '2026-10-03', desc: 'GreenMart weekly shop', cat: 'Groceries', amount: 198.4 },
        { date: '2026-10-10', desc: 'GreenMart weekly shop', cat: 'Groceries', amount: 205.6 },
        { date: '2026-10-17', desc: 'GreenMart weekly shop', cat: 'Groceries', amount: 189.3 },
        { date: '2026-10-24', desc: 'GreenMart weekly shop', cat: 'Groceries', amount: 191.0 },
        { date: '2026-10-05', desc: 'Fuel — family car', cat: 'Transport', amount: 46.1 },
        { date: '2026-10-12', desc: 'Fuel — family car', cat: 'Transport', amount: 41.35 },
        { date: '2026-10-02', desc: 'Monthly bus passes (2)', cat: 'Transport', amount: 65.0 },
        { date: '2026-10-09', desc: 'Car insurance — October premium', cat: 'Transport', amount: 112.0 },
        { date: '2026-10-21', desc: 'Parking — city centre', cat: 'Transport', amount: 34.0 },
        { date: '2026-10-12', desc: 'Electricity — City Power', cat: 'Utilities', amount: 98.2 },
        { date: '2026-10-14', desc: 'Water — City Water', cat: 'Utilities', amount: 41.0 },
        { date: '2026-10-06', desc: 'Internet — FiberLink', cat: 'Utilities', amount: 59.99 },
        { date: '2026-10-09', desc: 'Mobile phones — two lines', cat: 'Utilities', amount: 90.01 },
        { date: '2026-10-07', desc: 'Family dinner — La Cocina', cat: 'Dining out', amount: 58.4 },
        { date: '2026-10-15', desc: 'Pizza night — Tony’s', cat: 'Dining out', amount: 42.1 },
        { date: '2026-10-22', desc: 'Sunday brunch — Maple Cafe', cat: 'Dining out', amount: 72.1 },
        { date: '2026-10-04', desc: 'StreamFlix subscription', cat: 'Entertainment', amount: 15.99 },
        { date: '2026-10-13', desc: 'Movie night — cinema tickets', cat: 'Entertainment', amount: 48.0 },
        { date: '2026-10-20', desc: 'Bookshop — two paperbacks', cat: 'Entertainment', amount: 24.76 },
        { date: '2026-10-11', desc: 'Pharmacy — prescriptions', cat: 'Health', amount: 31.5 },
        { date: '2026-10-16', desc: 'Dentist check-up — Sofia', cat: 'Health', amount: 144.0 },
        { date: '2026-10-01', desc: 'Gym membership — Carlos', cat: 'Health', amount: 35.0 },
        { date: '2026-10-19', desc: 'Kids’ shoes — Sofia', cat: 'Clothing', amount: 64.99 },
        { date: '2026-10-21', desc: 'Winter jacket — Maria', cat: 'Clothing', amount: 77.01 },
        { date: '2026-10-03', desc: 'School lunches — October', cat: 'Kids', amount: 95.0 },
        { date: '2026-10-10', desc: 'Piano lessons — Sofia', cat: 'Kids', amount: 90.0 },
        { date: '2026-10-23', desc: 'Light bulbs and tools', cat: 'Home', amount: 96.4 },
        { date: '2026-10-26', desc: 'Birthday gift — Uncle Jorge', cat: 'Misc', amount: 85.0 },
        { date: '2026-10-24', desc: 'Pet food — Milo the dog', cat: 'Misc', amount: 52.0 },
        { date: '2026-10-28', desc: 'Car wash and odds and ends', cat: 'Misc', amount: 216.8 },
      ],
    },
    '2026-11': {
      income: [
        { date: '2026-11-01', desc: 'Salary — Maria Alvarez (City Library)', amount: 5400.0 },
        { date: '2026-11-15', desc: 'Freelance design — Carlos Alvarez', amount: 1150.0 },
        { date: '2026-11-20', desc: 'Bank interest + card refund', amount: 300.0 },
      ],
      expenses: [
        { date: '2026-11-01', desc: 'November rent — Alvarez family home', cat: 'Housing', amount: 1450.0 },
        { date: '2026-11-03', desc: 'GreenMart weekly shop', cat: 'Groceries', amount: 212.4 },
        { date: '2026-11-10', desc: 'GreenMart weekly shop', cat: 'Groceries', amount: 186.75 },
        { date: '2026-11-17', desc: 'GreenMart weekly shop', cat: 'Groceries', amount: 243.1 },
        { date: '2026-11-24', desc: 'GreenMart weekly shop', cat: 'Groceries', amount: 198.55 },
        { date: '2026-11-05', desc: 'Fuel — family car', cat: 'Transport', amount: 45.2 },
        { date: '2026-11-12', desc: 'Fuel — family car', cat: 'Transport', amount: 38.6 },
        { date: '2026-11-02', desc: 'Monthly bus passes (2)', cat: 'Transport', amount: 64.0 },
        { date: '2026-11-08', desc: 'Car insurance — November premium', cat: 'Transport', amount: 112.0 },
        { date: '2026-11-18', desc: 'Brake pads replacement — AutoFix', cat: 'Transport', amount: 302.0 },
        { date: '2026-11-12', desc: 'Electricity — City Power', cat: 'Utilities', amount: 96.45 },
        { date: '2026-11-14', desc: 'Water — City Water', cat: 'Utilities', amount: 42.3 },
        { date: '2026-11-06', desc: 'Internet — FiberLink', cat: 'Utilities', amount: 59.99 },
        { date: '2026-11-09', desc: 'Mobile phones — two lines', cat: 'Utilities', amount: 78.0 },
        { date: '2026-11-07', desc: 'Family dinner — La Cocina', cat: 'Dining out', amount: 54.3 },
        { date: '2026-11-15', desc: 'Pizza night — Tony’s', cat: 'Dining out', amount: 38.75 },
        { date: '2026-11-22', desc: 'Sunday brunch — Maple Cafe', cat: 'Dining out', amount: 62.4 },
        { date: '2026-11-04', desc: 'StreamFlix subscription', cat: 'Entertainment', amount: 15.99 },
        { date: '2026-11-13', desc: 'Movie night — cinema tickets', cat: 'Entertainment', amount: 42.0 },
        { date: '2026-11-20', desc: 'Bookshop — two paperbacks', cat: 'Entertainment', amount: 18.5 },
        { date: '2026-11-11', desc: 'Pharmacy — prescriptions', cat: 'Health', amount: 28.9 },
        { date: '2026-11-16', desc: 'Dentist copay — Sofia', cat: 'Health', amount: 85.0 },
        { date: '2026-11-01', desc: 'Gym membership — Carlos', cat: 'Health', amount: 35.0 },
        { date: '2026-11-19', desc: 'Kids’ shoes — Sofia', cat: 'Clothing', amount: 64.99 },
        { date: '2026-11-21', desc: 'Winter jacket — Maria', cat: 'Clothing', amount: 89.0 },
        { date: '2026-11-03', desc: 'School lunches — November', cat: 'Kids', amount: 120.0 },
        { date: '2026-11-10', desc: 'Piano lessons — Sofia', cat: 'Kids', amount: 90.0 },
        { date: '2026-11-23', desc: 'Plumber — kitchen tap repair', cat: 'Home', amount: 145.0 },
        { date: '2026-11-25', desc: 'Light bulbs and batteries', cat: 'Home', amount: 23.68 },
        { date: '2026-11-26', desc: 'Birthday gift — Aunt Rosa', cat: 'Misc', amount: 85.0 },
        { date: '2026-11-24', desc: 'Pet food — Milo the dog', cat: 'Misc', amount: 52.0 },
      ],
    },
  },

  // Monthly spending limits. October has no limits of its own: it rolls
  // forward from September, which is why October ran over in seven categories
  // and the family raised the November limits to match real life.
  budgets: {
    '2026-09': {
      Housing: 1450, Groceries: 700, Transport: 250, Utilities: 300,
      'Dining out': 150, Entertainment: 80, Health: 150, Clothing: 150,
      Kids: 150, Home: 450, Misc: 150,
    },
    '2026-11': {
      Housing: 1450, Groceries: 850, Transport: 600, Utilities: 300,
      'Dining out': 180, Entertainment: 100, Health: 200, Clothing: 200,
      Kids: 250, Home: 200, Misc: 150,
    },
  },

  goals: [
    { name: 'Emergency fund', note: 'Six months of essentials, for the unexpected.', target: 5000, saved: 3850 },
    { name: 'Family vacation — seaside trip', note: 'A week by the coast next summer.', target: 2400, saved: 1120 },
    { name: 'New car fund', note: 'Replacing the old sedan, one month at a time.', target: 8000, saved: 2300 },
    { name: 'Home renovation', note: 'A proper kitchen, finally.', target: 6000, saved: 900 },
  ],

  // Bills the household owes or has paid. Paid ones stay listed so the
  // family can see what is done; unpaid ones count down to their due date.
  bills: [
    { id: 'b-rent-nov', name: 'Rent — Alvarez family home', amount: 1450.0, due: '2026-11-01', paid: true },
    { id: 'b-gym-nov', name: 'Gym membership — Carlos', amount: 35.0, due: '2026-11-01', paid: true },
    { id: 'b-net-nov', name: 'Internet — FiberLink', amount: 59.99, due: '2026-11-06', paid: true },
    { id: 'b-ins-nov', name: 'Car insurance — November premium', amount: 112.0, due: '2026-11-08', paid: true },
    { id: 'b-elec-nov', name: 'Electricity — City Power', amount: 96.45, due: '2026-11-12', paid: true },
    { id: 'b-water-nov', name: 'Water — City Water', amount: 42.3, due: '2026-11-14', paid: true },
    { id: 'b-rent-dec', name: 'Rent — Alvarez family home', amount: 1450.0, due: '2026-12-01', paid: false },
    { id: 'b-gym-dec', name: 'Gym membership — Carlos', amount: 35.0, due: '2026-12-01', paid: false },
    { id: 'b-stream-dec', name: 'StreamFlix subscription', amount: 15.99, due: '2026-12-04', paid: false },
    { id: 'b-net-dec', name: 'Internet — FiberLink', amount: 59.99, due: '2026-12-06', paid: false },
    { id: 'b-ins-dec', name: 'Car insurance — December premium', amount: 112.0, due: '2026-12-08', paid: false },
    { id: 'b-phone-dec', name: 'Mobile phones — two lines', amount: 78.0, due: '2026-12-09', paid: false },
    { id: 'b-elec-dec', name: 'Electricity — City Power', amount: 96.45, due: '2026-12-12', paid: false },
    { id: 'b-water-dec', name: 'Water — City Water', amount: 42.3, due: '2026-12-14', paid: false },
  ],
};

// ---- store: the seed above, plus the family's own edits, in localStorage ----

const STORE_KEY = 'home-ledger-v1';

function freshState() {
  return JSON.parse(JSON.stringify(SEED));
}

function loadState() {
  try {
    const raw = window.localStorage.getItem(STORE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (parsed && parsed.months && parsed.budgets && parsed.goals && parsed.bills) return parsed;
    }
  } catch (err) {
    // A broken stored copy must never blank the site: fall back to the seed.
  }
  return freshState();
}

let state = loadState();

function saveState() {
  try {
    window.localStorage.setItem(STORE_KEY, JSON.stringify(state));
  } catch (err) {
    // Private browsing or a full store: the site still works for the visit.
  }
}

function resetState() {
  state = freshState();
  saveState();
}

// ---- money and month helpers (everything is computed, never hard-coded) ----

function money(amount) {
  const n = Math.round((Number(amount) || 0) * 100) / 100;
  return '$' + n.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}

function pct(part, whole) {
  if (!whole) return 0;
  return Math.round((part / whole) * 100);
}

function sumAmounts(list) {
  return Math.round(list.reduce((t, item) => t + (Number(item.amount) || 0), 0) * 100) / 100;
}

function monthLabel(key) {
  const found = MONTHS.find((m) => m.key === key);
  return found ? found.label : key;
}

function monthTotals(key) {
  const month = state.months[key] || { income: [], expenses: [] };
  const income = sumAmounts(month.income);
  const spending = sumAmounts(month.expenses);
  const saved = Math.round((income - spending) * 100) / 100;
  return { income, spending, saved, rate: pct(saved, income) };
}

function categoryTotals(key) {
  const month = state.months[key] || { expenses: [] };
  const totals = {};
  for (const cat of CATEGORIES) totals[cat.name] = 0;
  for (const item of month.expenses) {
    if (totals[item.cat] === undefined) totals[item.cat] = 0;
    totals[item.cat] = Math.round((totals[item.cat] + item.amount) * 100) / 100;
  }
  return totals;
}

// A month with no budget of its own inherits the most recent earlier
// month's limit for that category (rolling forward).
function budgetFor(key, category) {
  const idx = MONTHS.findIndex((m) => m.key === key);
  for (let i = idx; i >= 0; i--) {
    const limits = state.budgets[MONTHS[i].key];
    if (limits && limits[category] !== undefined) {
      return { limit: limits[category], rolledFrom: MONTHS[i].key === key ? null : MONTHS[i].key };
    }
  }
  return { limit: 0, rolledFrom: null };
}

function categoryColor(name) {
  const found = CATEGORIES.find((c) => c.name === name);
  return found ? found.color : '#7d8891';
}

function daysUntil(dateStr) {
  const asOf = new Date(AS_OF + 'T00:00:00');
  const due = new Date(dateStr + 'T00:00:00');
  return Math.round((due - asOf) / 86400000);
}

function niceDate(dateStr) {
  const parts = dateStr.split('-');
  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  return months[Number(parts[1]) - 1] + ' ' + Number(parts[2]) + ', ' + parts[0];
}
