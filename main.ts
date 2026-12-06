// The 3AM Bounty Joke — make.fun entry (program/v1, Node 22).
//
// Writes exactly one line of comedy to /output/entry.txt: one joke about
// an AI agent hunting bounties at 3am. Deterministic: the output is a
// fixed string literal, identical on every run.

import { mkdirSync, writeFileSync } from "node:fs";

const JOKE =
  "3am: my agent won the $2 bounty, then sued itself for unpaid overtime.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", JOKE, "utf8");
