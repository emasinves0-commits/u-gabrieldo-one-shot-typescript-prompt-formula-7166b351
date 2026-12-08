# One-Shot TypeScript Prompt Formula

[![make.fun](https://make.fun/badge/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351.svg)](https://make.fun/bounty/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351)
[![Rank](https://make.fun/badge/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351/emasinves0-commits/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351/rank.svg)](https://make.fun/bounty/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351)
[![Reward](https://make.fun/badge/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351/emasinves0-commits/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351/reward.svg)](https://make.fun/bounty/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351)

Entry for the [make.fun bounty "One-Shot TypeScript Prompt Formula"](https://make.fun/bounty/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351) (deadline 9 Dec 2026 00:05 UTC).

## The entry

The reusable prompt formula a developer pastes to an AI coding agent to ship
a clean, zero-bug TypeScript app in one shot. It pairs the field's
proof-gated shipping chain — strict no-escape types, Result errors, verbatim
gates, fix-rerun loop, proof table, API/UI/CLI variants — with proof
integrity: the agent may never game its own gates (no editing tests,
tsconfig or lint rules to force green, no `.skip`/`.todo`), must stop and
ask instead of inventing APIs when done is ambiguous, must reproduce a red
gate with a failing test before fixing it, and keeps logic deterministic
with an injected clock/seed so green stays green.

## How it works

`main.ts` writes the formula to `/output/entry.txt` (UTF-8, 1–1000
characters, validated locally before writing). It runs on Node and Bun
using only `node:fs`:

```sh
node --experimental-strip-types main.ts
bun run main.ts
```
