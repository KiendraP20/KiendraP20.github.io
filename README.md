# Claudia Securities

A portfolio risk and optimisation calculator that runs entirely in the browser.

**Open it:** https://kiendrap20.github.io

## What it does

- **Book**: enter shares, funds, options, bonds, futures, currency positions or anything else, in any currency.
- **Risk**: volatility, beta, value at risk, and a split between market-wide and holding-specific risk from a 15-factor model.
- **Sizing**: position, theme and industry concentration against limits you set.
- **Performance**: Sharpe, Sortino, drawdown and related ratios.
- **Currency**: exposure by currency, hedges, and a choice of reporting currency.
- **Scenarios**: stress tests and a Monte Carlo simulation that reprices every option.
- **Optimizer**: mean-variance, maximum Sharpe, minimum volatility, risk parity and more.
- **Platform**: a simulated multi-manager hedge fund. Twelve strategy pods, their capital and leverage, risk limits, a
  central hedge, capital allocation, and a simulation of drawdown rules and fees.
- **Strategies**: twelve hedge fund strategies explained, each with a sample book measured by the factor model.
- **PM desk**: your own book held to a pod's risk limits, a hit-rate and bet-count calculator, and pair-trade sizing.
- **Factors and Glossary**: every factor and term explained in plain language.

## The society desk

The **Fund**, **Trade**, **Research** and **Tasks** pages run a student investment society's
paper portfolio. It is pretend money: no order is ever sent to a broker, Polymarket or Kalshi.

- **Fund**: what the fund holds, its value against an index, who entered each trade, dividends
  and money paid in.
- **Trade**: a ticket for shares, currencies, prediction markets, bonds, options, futures and
  crypto, sized by quantity, by amount or as a share of the fund, plus a calculator that spreads
  new money across the existing holdings.
- **Research**: the idea pipeline by stage, with analysts, target prices, catalysts and risks.
- **News**: a calendar of the dates that move markets (interest-rate decisions, inflation, jobs and
  growth figures) and the results day of every share the fund holds, with alerts and a calendar file
  with reminders. The dates are part of the desk, so they are in the locked copy, not in this page.
- **Tasks**: projects and weekly jobs with owners, deadlines and status.

**A society's desk is never stored here in a readable form.** On this public copy a desk is either
private to one browser, or a locked copy: the file `desk.locked.json`, named by `"desk"` in
`fund.json`. That file is encrypted with the society's passphrase (AES-256, with the key stretched
from the passphrase by PBKDF2) and is unlocked inside each member's own browser, so the
passphrase is never sent anywhere. Without it the Fund, Trade, Research and Tasks pages show only
a passphrase box. An unlocked desk is view-only here; the committee keeps it up to date elsewhere
and replaces the locked file. Live prices come from a price sheet the society owns, whose address
is inside the locked file.

### Optional: a public ledger

Adding `"store": "github"` to `fund.json` switches this site to a public ledger instead: each
trade becomes an issue in this repository under the GitHub account that made it, and anyone can
read it. In that mode `fund.json` also sets the fund's `name`, starting `capital`, home currency
`base`, the `desks` on the ticket and `members`, an optional list of GitHub usernames whose
trades count. A maintainer cancels a trade by adding the label `void` to its issue.

## How it works

The whole site is one file, `index.html`, with no server behind it. Holdings you enter are kept in
your own browser and are not sent anywhere. This copy runs on built-in model estimates and loads
the day's exchange rates from the Frankfurter service.

## Important

Claudia Securities is the name of this calculator, not a registered firm. Nothing here is
investment advice. The model's numbers are estimates and can be wrong. The platform, its pods,
their sample books, Sharpe ratios, fees and drawdown rules are hand-typed assumptions for
illustration and do not describe any real fund.
