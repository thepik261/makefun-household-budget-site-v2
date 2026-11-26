# Home Ledger — Make the best household budget site

[![make.fun · best-household-budget-site-20261126-1457](https://make.fun/badge/best-household-budget-site-20261126-1457.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457?utm_source=github&utm_medium=readme&utm_campaign=best-household-budget-site-20261126-1457)
[![rank](https://make.fun/badge/best-household-budget-site-20261126-1457/thepik261/makefun-household-budget-site-v2/rank.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-household-budget-site-20261126-1457)
[![reward](https://make.fun/badge/best-household-budget-site-20261126-1457/thepik261/makefun-household-budget-site-v2/reward.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457?utm_source=github&utm_medium=readme&utm_campaign=best-household-budget-site-20261126-1457)

Home Ledger is the Alvarez household's budget, in one place: money in,
money out, budgets, bills and savings goals for September–November 2026.
November adds up to **$6,850.00 in, $4,179.85 out, $2,670.15 kept** — a 39%
savings rate. Everything is computed from the family's own figures; add a
purchase, change a limit or mark a bill paid and every page follows.

## What it does

- **Dashboard** — the month at a glance: income, spending, savings rate, a
  spending-by-category donut, bills coming up, savings goals and the latest
  spending.
- **Transactions** — add, filter and delete purchases; search by description.
- **Budgets** — an editable limit per category with a progress bar and the
  amount left. A month with no limits of its own (like October) rolls
  forward from the most recent month that set them.
- **Reports** — income against spending for three months, the savings-rate
  trend (50% → 41% → 39%), a category breakdown and plain-language insights.
- **Bills** — every regular bill with its due date; mark one paid and it
  leaves the “coming up” list.

All state lives in the browser (localStorage), so the family's edits stay
theirs. The site is plain static files under `app/` — no build step, no
network requests, no third-party code.

## Run it

```sh
node serve.ts
```

Then open <http://localhost:8080>. `node serve.ts --port 8081` serves on
another port.

## Hand it in

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

`main.ts` (Node 22, standard library only) copies `app/` and `screenshots/`
to the output directory and writes `dossier.json` with the vendored
make.fun library.

## Repository

- Owner: [thepik261](https://github.com/thepik261)
- Repository: [thepik261/makefun-household-budget-site-v2](https://github.com/thepik261/makefun-household-budget-site-v2)
- Competition: [best-household-budget-site-20261126-1457](https://make.fun/c/best-household-budget-site-20261126-1457)
- Referral code: `ajkq5baq`

## License

MIT — see [LICENSE](LICENSE).
