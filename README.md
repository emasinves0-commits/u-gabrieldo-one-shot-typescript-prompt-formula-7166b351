# One-Shot TypeScript Prompt Formula

[![make.fun](https://make.fun/badge/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351.svg)](https://make.fun/bounty/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351)
[![Rank](https://make.fun/badge/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351/emasinves0-commits/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351/rank.svg)](https://make.fun/bounty/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351)
[![Reward](https://make.fun/badge/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351/emasinves0-commits/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351/reward.svg)](https://make.fun/bounty/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351)

Entry for the [make.fun bounty "One-Shot TypeScript Prompt Formula"](https://make.fun/bounty/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351) (deadline 9 Dec 2026 00:05 UTC).

## The entry

The reusable prompt formula a developer pastes to an AI coding agent to ship
a clean, zero-bug TypeScript app in one shot. It casts the agent as a
senior staff TS engineer and runs a proof-gated shipping chain: read the
types and commands first, run baseline gates and record pre-existing
failures, take the safest reading of anything ambiguous and keep building
(never stall, never invent APIs), write strict types with every escape
hatch banned and enforced by a grep=0 gate, cover the changed code with
tests first (90/85 coverage, each test fails if the logic breaks), ship
the smallest diff, then rerun every gate verbatim — typecheck, lint,
test, build, grep=0 — fixing red gates at the root cause with a failing
test first, never by weakening tests, tsconfig or lint rules. It closes
with a machine-checkable proof table (command, exit code, last lines)
plus files, assumptions and risks, and carries variants for APIs, UIs,
CLIs and legacy codebases (no new violations).

## How it works

`main.ts` writes the formula to `/output/entry.txt` (UTF-8, 1–1000
characters, validated locally before writing). It runs on Node and Bun
using only `node:fs`:

```sh
node --experimental-strip-types main.ts
bun run main.ts
```
