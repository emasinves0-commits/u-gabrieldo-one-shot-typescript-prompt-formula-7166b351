// One-Shot TypeScript Prompt Formula — revision candidate G
// make.fun bounty u-gabrieldo-one-shot-typescript-prompt-formula-7166b351
// Writes the reusable prompt formula to /output/entry.txt (UTF-8, 1-1000 chars).
// Revision vs R1 rank-46 incumbent: senior-staff role, safest-reading
// assumption log instead of stop-and-ask, baseline gate run recording
// pre-existing failures, as + eslint-disable banned with a grep=0 gate,
// coverage 90/85 on changed code, failing-test reproduce loop, proof
// table with exit codes, {{ACCEPTANCE}} placeholder, legacy variant.
import * as fs from "node:fs";
import * as path from "node:path";

const ENTRY_LINES: string[] = [
  "Senior staff TS engineer: ship {{APP}} ({{STACK}}); done={{DONE}} passes {{ACCEPTANCE}}.",
  "1 Read types, {{COMMANDS}}; baseline gates (record failures). Ambiguous? Safest reading, note it, continue — never stall/invent APIs.",
  "2 Types: strict + noUncheckedIndexedAccess + exactOptionalPropertyTypes; zero any/as/@ts-ignore/@ts-expect-error/!/eslint-disable (grep=0). Errors: Result/unions, exhaustive never, runtime-validate boundaries, no silent catch; inject clock/seed.",
  "3 Tests first for {{DONE}}: unit+integration, edge+error; each fails if logic breaks; cov>=90/85 changed code.",
  "4 Smallest diff; no unrelated refactors/deps w/o need.",
  "5 Gates verbatim: typecheck, lint, test, build, grep=0. Red: reproduce with failing test, fix root cause — never weaken tests/tsconfig/lint, no .skip. Rerun all.",
  "6 Proof: table (cmd|exit|last lines)+files+assumptions+risks. Red = not shipped + blocker.",
  "Variants: API contract tests; UI loading/empty/error+keyboard; CLI --help+exit codes; legacy: no new violations.",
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
  fs.writeFileSync(path.join(outDir, "entry.txt"), text, "utf8");
  console.log(`wrote entry.txt (${text.length} chars)`);
}

main();
