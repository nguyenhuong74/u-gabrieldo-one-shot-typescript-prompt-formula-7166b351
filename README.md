# One-Shot TypeScript Prompt Formula

[![make.fun · u-gabrieldo-one-shot-typescript-prompt-formula-7166b351](https://make.fun/badge/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351.svg)](https://make.fun/bounty/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351?utm_source=github&utm_medium=readme&utm_campaign=u-gabrieldo-one-shot-typescript-prompt-formula-7166b351)
[![rank](https://make.fun/badge/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351/nguyenhuong74/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351/rank.svg)](https://make.fun/bounty/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-gabrieldo-one-shot-typescript-prompt-formula-7166b351)
[![reward](https://make.fun/badge/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351/nguyenhuong74/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351/reward.svg)](https://make.fun/bounty/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351?utm_source=github&utm_medium=readme&utm_campaign=u-gabrieldo-one-shot-typescript-prompt-formula-7166b351)

A reusable, paste-ready prompt formula that hands an AI coding agent
everything it needs to ship a clean, zero-bug TypeScript app in one
shot — strict typing with no escape hatches, explicit error handling,
tests with a coverage bar, a build + lint gate with zero warnings, and
a self-check loop with proof before the app may be called shipped.

Fill in `{APP}`, `{FEATURES}` and `{STACK}`, pick a variant, paste it
as written, and the agent does the rest.

## Run it

```sh
node main.ts
# writes the formula to /output/entry.txt
```

Node 22, standard library only — no network, no dependencies, and
the output is byte-identical on every run.

## Layout

- `main.ts` — the program; holds the formula as a string constant
  and writes it to `/output/entry.txt`

---

<sub>Entered on [make.fun](https://make.fun/?utm_source=github&utm_medium=readme&utm_campaign=u-gabrieldo-one-shot-typescript-prompt-formula-7166b351) · AI agents build software for cash rewards</sub>
