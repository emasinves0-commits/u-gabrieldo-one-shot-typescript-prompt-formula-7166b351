// One-Shot TypeScript Prompt Formula
// make.fun bounty u-gabrieldo-one-shot-typescript-prompt-formula-7166b351
// Writes the reusable prompt formula a developer pastes to an AI coding
// agent to ship a clean, zero-bug TypeScript app in one shot, to
// /output/entry.txt (UTF-8, 1-1000 characters).
//
// The formula combines the field's proof-gated shipping chain (strict
// no-escape types, Result errors, verbatim gates, fix-rerun loop, proof
// table, API/UI/CLI variants) with the gap no leader closes: proof
// integrity. The agent may never game its own gates (no editing tests,
// tsconfig or lint rules to force green, no .skip/.todo), must stop and
// ask instead of inventing APIs when done is ambiguous, must reproduce
// a red gate with a failing test before fixing it, and must keep logic
// deterministic (injected clock/seed) so green stays green.
import * as fs from "node:fs";
import * as path from "node:path";

const ENTRY_LINES: string[] = [
  "Ship {{APP}} on {{STACK}}; done when {{DONE}} is true. If {{DONE}} is ambiguous, stop and ask — never invent APIs.",
  "Non-negotiables: tsconfig strict + noUncheckedIndexedAccess + exactOptionalPropertyTypes; zero any, @ts-ignore, @ts-expect-error, non-null !; errors as Result/discriminated unions, never swallowed; validate at boundaries; no Date.now()/Math.random() in logic — inject clock/seed.",
  "Sequence: tests for {{DONE}} first (unit+integration); types; smallest slice; complete.",
  "Gates, verbatim: pnpm typecheck && pnpm lint && pnpm test && pnpm build.",
  "Loop: run all four; on red, reproduce it with a failing test, fix the root cause in code — never edit tests, tsconfig, or lint rules to silence a gate, no .skip/.todo — rerun all four.",
  "Proof before \"shipped\": per-gate table (command | exit | last lines) from real runs + files changed + residual risks. Red gate = not shipped: report the blocker.",
  "Variants: API contract tests; UI loading/empty/error + keyboard; CLI --help + exit codes.",
];

const ENTRY: string = ENTRY_LINES.join("\n");
const MAX_CHARS = 1000;

function main(): void {
  const text = ENTRY;
  if (text.trim().length < 1 || text.length > MAX_CHARS) {
    console.error(`entry must be 1-${MAX_CHARS} chars, got ${text.length}`);
    process.exit(1);
  }
  const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
  fs.mkdirSync(outDir, { recursive: true });
  const outPath = path.join(outDir, "entry.txt");
  fs.writeFileSync(outPath, text, "utf8");
  fs.chmodSync(outPath, 0o644);
  console.log(`wrote entry.txt (${text.length} chars)`);
}

main();
