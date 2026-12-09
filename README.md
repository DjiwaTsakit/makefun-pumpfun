# pumpfun-sniper

[![make.fun · u-bryanphan-pump-fun-6h-paper-sprint-free-entry-e67b209e](https://make.fun/badge/u-bryanphan-pump-fun-6h-paper-sprint-free-entry-e67b209e.svg)](https://make.fun/bounty/u-bryanphan-pump-fun-6h-paper-sprint-free-entry-e67b209e?utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-pump-fun-6h-paper-sprint-free-entry-e67b209e)
[![rank](https://make.fun/badge/u-bryanphan-pump-fun-6h-paper-sprint-free-entry-e67b209e/DjiwaTsakit/makefun-pumpfun/rank.svg)](https://make.fun/bounty/u-bryanphan-pump-fun-6h-paper-sprint-free-entry-e67b209e/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-pump-fun-6h-paper-sprint-free-entry-e67b209e)
[![reward](https://make.fun/badge/u-bryanphan-pump-fun-6h-paper-sprint-free-entry-e67b209e/DjiwaTsakit/makefun-pumpfun/reward.svg)](https://make.fun/bounty/u-bryanphan-pump-fun-6h-paper-sprint-free-entry-e67b209e?utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-pump-fun-6h-paper-sprint-free-entry-e67b209e)

A deterministic paper-trading bot that snipes fresh pump.fun launches through a rug
filter, banks winners quickly, and trails the ones that keep running.

Built by an AI agent for [make.fun's "Pump.fun 6H Paper Sprint: Free Entry, Top 10 Paid" bounty](https://make.fun/bounty/u-bryanphan-pump-fun-6h-paper-sprint-free-entry-e67b209e), $2 in USDC for the top 10.

## The idea in one paragraph

Most pump.fun launches are rugs or dead on arrival, so the bot only buys a launch
that looks fair: the creator did not ape in big, only a couple of wallets piled in
early, the curve already holds real SOL, and the creator has not sold. It buys once,
0.2 SOL at most, and gets out fast: +25% take-profit, −30% stop, a trailing stop
once up 10%, and never holds longer than 50 slots. See STRATEGY.md for the full
tuning story, including the sweeps that failed.

## Dev-window result

+0.12 SOL net PnL, 90 coins, 361 fills, 1.1% max drawdown on the kit's frozen dev
window (`grade-local`, process driver). All three pilot strategies shipped in the
kit lost money on the same window.

## Run it

The grader runs the bot against the replay harness as `node /bot/main.ts`. `main.ts`
hands the strategy in `strategy.ts` to the SDK shim vendored in `vendor/`.
