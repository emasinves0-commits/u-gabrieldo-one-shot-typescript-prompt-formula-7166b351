// One-Shot TypeScript Prompt Formula — revision candidate B
// make.fun bounty u-gabrieldo-one-shot-typescript-prompt-formula-7166b351
// Writes the reusable prompt formula to /output/entry.txt (UTF-8, 1-1000 chars).
// Revision vs R1 rank-46 incumbent: adds the senior-engineer role the brief
// rewards, replaces stop-and-ask (which breaks one-shot) with a safest-reading
// assumption log, adds a baseline gate run so pre-existing red is recorded
// not hidden, bans `as` with a grep=0 gate, adds coverage thresholds and a
// legacy ratchet variant, and drops the pnpm tie-in for {{COMMANDS}}.
import * as fs from "node:fs";
import * as path from "node:path";

const ENTRY_LINES: string[] = [
  "Role: senior staff TypeScript engineer. Ship {{APP}} ({{STACK}}) in one pass; done when {{DONE}}.",
  "1 Read first: conventions, types, {{COMMANDS}}; baseline gates (record pre-existing red). Ambiguous? Safest reading, note it, continue — never stall/invent APIs.",
  "2 Types: strict + noUncheckedIndexedAccess + exactOptionalPropertyTypes; zero any/as/@ts-ignore/@ts-expect-error/! (grep=0). Errors: Result/unions, exhaustive never, validate boundaries, no silent catch; inject clock/seed.",
  "3 Tests before code for {{DONE}}: unit+integration, edge+error; each fails if logic breaks; cov >=90/85.",
  "4 Smallest diff; no unrelated refactors/new deps w/o need.",
  "5 Gates verbatim: typecheck, lint, test, build, grep=0. Red: reproduce, fix code — never weaken tests/tsconfig/lint, no .skip. Rerun all.",
  "6 Proof: paste full outputs + gate table + files + assumptions + risks. Red = not shipped + blocker.",
  "Variants: API contract tests; UI loading/empty/error+keyboard; CLI --help+exit codes; legacy: ratchet down only.",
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
