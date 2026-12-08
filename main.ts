// One-Shot TypeScript Prompt Formula — make.fun entry.
// Writes a reusable, paste-ready prompt formula to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";

const FORMULA = `You are a senior TypeScript engineer. Build {APP} — {FEATURES} — on {STACK}. Strict mode on. No \`any\`, no \`as any\`, no ts-ignore: use \`unknown\` plus type guards. Type every function, parameter, and return; handle every error path with try/catch or a Result type — no silent failures, no TODOs. Write tests first for each feature: happy path, edge cases, failures; aim for ≥80% coverage. Run \`npm run build\` and \`npm run lint\`: both must pass with zero errors and zero warnings, or it is not done. Self-check loop: run tests, fix what fails, re-run until green, then show the test output and build log as proof. Call it shipped only when tests pass, build passes, and lint is clean. If any check fails, fix the code — never weaken the types, the tests, or the gate. Variants: {MODE=minimal|full} — minimal drops the coverage bar; {UI=cli|web|none} swaps only the interface layer.`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", FORMULA, "utf8");
