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

## The society fund

The **Fund** and **Trade** pages run a shared paper portfolio. It is pretend money: no order is
ever sent to a broker, Polymarket or Kalshi.

- **Placing a trade.** Fill in the ticket on the Trade page and press send. It opens a ready-made
  issue in this repository; press Create and the trade joins the fund under your GitHub name.
  Every trader needs a free GitHub account.
- **The ledger is this repository's issue list.** Each trade issue holds a small JSON block the page
  reads. Please do not edit it after submitting: edits are flagged on the ledger.
- **Cancelling a trade.** A maintainer adds the label `void` to the issue. Closing an issue does
  not cancel it.
- **Prices.** Polymarket, Kalshi, crypto and currency positions are valued from public feeds.
  Shares, bonds and futures use the last trade or the last price update, which anyone can record
  from the Fund page.
- **Settings** are in `fund.json`: the fund's `name`, starting `capital` in US dollars, the `desks`
  offered on the ticket, and `members`, an optional list of GitHub usernames. When `members` is
  not empty, trades from anyone else are left out of the book.

## How it works

The whole site is one file, `index.html`, with no server behind it. Holdings you enter are kept in
your own browser and are not sent anywhere. This copy runs on built-in model estimates and loads
the day's exchange rates from the Frankfurter service.

## Important

Claudia Securities is the name of this calculator, not a registered firm. Nothing here is
investment advice. The model's numbers are estimates and can be wrong. The platform, its pods,
their sample books, Sharpe ratios, fees and drawdown rules are hand-typed assumptions for
illustration and do not describe any real fund.
