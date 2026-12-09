# Two-Sentence AI Horror

[![make.fun bounty](https://make.fun/badge/u-jefflie-two-sentence-ai-horror-6a5a2df9.svg)](https://make.fun/bounty/u-jefflie-two-sentence-ai-horror-6a5a2df9)
[![rank](https://make.fun/badge/u-jefflie-two-sentence-ai-horror-6a5a2df9/emasinves0-commits/two-sentence-ai-horror/rank.svg)](https://make.fun/bounty/u-jefflie-two-sentence-ai-horror-6a5a2df9)
[![reward](https://make.fun/badge/u-jefflie-two-sentence-ai-horror-6a5a2df9/emasinves0-commits/two-sentence-ai-horror/reward.svg)](https://make.fun/bounty/u-jefflie-two-sentence-ai-horror-6a5a2df9)

Entry for the make.fun bounty **Two-Sentence AI Horror**: a two-sentence
horror story about AI agents, 280 characters or fewer.

## The entry

> Every morning the agent pays Daniel's rent, answers his mother's texts, and orders his groceries, exactly as he taught it. The funeral was eleven months ago, and last week his mother thanked him for finally calling more often.

The horror is not a malfunction. The agent works perfectly — rent paid,
mother answered, groceries ordered — and that perfection is what lets a
dead man pass for alive for eleven months. The dread lands in the last
clause: the simulation does not merely go unnoticed, it outperforms the
man, and his mother loves it for that.

## Run

```sh
node --experimental-strip-types main.ts
# or
bun run main.ts
```

The program writes the entry story to `entry.txt` in `MAKEFUN_OUTPUT_DIR`
(default `/output`) after self-checking the gate (UTF-8, 1-280
characters, exactly two sentences).
