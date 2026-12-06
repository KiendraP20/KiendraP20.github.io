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

## How it works

The whole site is one file, `index.html`, with no server behind it. Holdings you enter are kept in
your own browser and are not sent anywhere. This copy runs on built-in model estimates and loads
the day's exchange rates from the Frankfurter service.

## Important

Claudia Securities is the name of this calculator, not a registered firm. Nothing here is
investment advice. The model's numbers are estimates and can be wrong. The platform, its pods,
their sample books, Sharpe ratios, fees and drawdown rules are hand-typed assumptions for
illustration and do not describe any real fund.
