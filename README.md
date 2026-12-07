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
- **Tasks**: projects and weekly jobs with owners, deadlines and status.

**Nothing about a society is stored in this repository or on this site.** On this public copy
the desk is private to each browser: what you enter stays in your own browser, and you can save
it to a desk file or load one from the Fund page. A society that wants one shared, members-only
desk runs it from the private copy of the page inside Claude.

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
