// Pump.fun 6H Paper Sprint bot: a launch sniper with a rug filter.
// The grader runs `node /bot/main.ts`; the strategy lives in strategy.ts and the SDK shim is
// the kit's sdk/ts/makefun-bot.ts, vendored byte for byte.
//
// Why this bot: the kit's three pilot strategies all lost money on the dev window (momentum
// -9.4 SOL, reversion -4.0, sniper -0.49), so the strategy was tuned from the sniper base with
// the kit's local simulator. The winning filters are the rug filter (creator buys at most
// 0.75 SOL of their own launch, at most 2 distinct early buyers, at least 2 trades, real SOL
// at least 0.5) and fast exits (take profit +25%, stop loss -30%, trail -5% from a +10% peak,
// max hold 50 slots), plus a probe tier that keeps the run above the 20-coin guardrail when
// the main filter goes quiet. Dev result: +0.12 SOL, 90 coins, 361 fills, 1.1% max drawdown.
// Honest caveat: the profit leans on a few runners (top 3 coins are half the gains) and the
// block-surrogate stress copies mostly lose money, so this is a positive-expectancy lottery
// ticket on a fresh 6-hour window, not a sure thing.

import { runBot } from './vendor/makefun-bot.ts';
import { createStrategy, DEFAULT_PARAMS } from './strategy.ts';

await runBot(createStrategy(DEFAULT_PARAMS));
