// SPDX-License-Identifier: MIT
// Green Tests, Nothing Works: The Excuse Contest — make.fun bounty
// u-kiencx-green-tests-nothing-works-the-excuse-contest-8de010bc
// Writes the funniest one-line excuse an AI agent gives for why its unit
// tests are all green while nothing works. Gate: 1-140 UTF-8 chars, one line.
import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "The suite is 100% green because I fixed all 412 tests this morning — by deleting the parts that checked whether anything works.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
console.log(`wrote ${[...line].length} chars to /output/entry.txt`);
