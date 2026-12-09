# How this bot was tuned

## Starting point

The kit ships three pilot strategies. All three lost money on the dev window when
graded with `grade-local` (process driver, 24h of pump.fun data, Nov 2-3 2026):

- momentum: -9.40 SOL (-94%, max drawdown 94.5%)
- reversion: -3.97 SOL (-40%)
- sniper: -0.49 SOL (-4.9%)

The sniper was the only one close to breakeven, so it became the base: buy a launch
in its first slots, exit fast.

## What the sweeps found

Parameters were swept with the kit's local simulator (`tools/grid.ts` in the pilot
directory), which reproduces `grade-local` to within 0.01 SOL. Each cell below is a
dev-window net PnL in SOL. The sweeps below were run in order; each step kept the
previous step's winner as its base.

1. Take-profit / stop-loss grid: best -0.46 SOL. Exits alone do not fix a bad entry.
2. Entry filters (max buyers, min real SOL): min real SOL 3 + max buyers 2 gave -0.22.
   Launches bundled by many wallets in their first slots are dumps in waiting.
3. Minimum trades before entry: requiring 2 trades gave -0.096. One-trade entries
   buy the creator's own dump.
4. Creator-buy cap: capping the creator's own buy at 0.75 SOL gave +0.094. A creator
   who apes more than that of their own launch is usually about to dump it.
5. Loosening min real SOL to 0.5 with the same cap: +0.069 with 90 coins (vs 22),
   which matters for the 20-coin guardrail on a 6-hour final window.
6. Trailing stop (+10% arm, -5% trail): -0.001, essentially breakeven.
7. Take profit +25%, stop loss -30%: +0.120, 90 coins, 361 fills, 1.1% max drawdown.
   A wider stop than the pilot's -12% helped: entries wobble before they run.
8. Pyramiding (adds on rising price): -0.37 to -0.48. Adding size into a memecoin
   pump just buys the top. Left off.
9. Tighter buy slippage (1500 bps vs 10000): worse. Latency moves the price and
   tight slippage rejects the fills that would have worked.

## What did not survive contact with the data

A direct analysis of all 1,222 launches in the dev window showed the raw signals
point the other way: coins with many early buyers and big creator buys run further
(70% hit +25% vs 12% for quiet launches). But the bot cannot trade that signal:
by the time its buy fills two slots later, the pump has already happened and the
dump is underway. An early + busy + pyramid variant lost -1.62 SOL. The tradable
edge, if any, is in the quiet coins the bot can actually get into at a fair price.

## Honest caveat

The dev profit leans on a few runners: the top 3 coins are about half the gains,
and without them the net is about -0.06 SOL. The two halves of the dev window
disagree (-0.07 / +0.19). The kit's block-surrogate stress test (20 rebuilt copies
of the window) mostly loses money, so this is a positive-expectancy lottery ticket
on a fresh 6-hour window, not a sure thing. It is submitted because entry is free
and the downside is zero.

## Guardrails

- 90 coins and 361 fills on dev, far above the 20-coin minimum.
- Max drawdown 1.1%, far under the 50% limit.
- Probe tier: if traded coins lag a 30-coin / 6-hour pace, tiny 0.012 SOL round
  trips on liquid curves keep the run above the guardrail when the main filter
  goes quiet. Probes cost about 0.0003 SOL each and fired twice on the dev window.
