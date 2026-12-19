// A status update from day three of a five-minute task. The joke is
// not that the work is hard; it is that the last sliver has started
// behaving like an employee with representation. Deadpan, one line,
// and the punchline is the refusal to discuss timelines.

import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "Day three: the five-minute task remains 99% complete, and the remaining 1% has unionized, hired a lawyer, and refuses to discuss timelines.";

// The gate takes 1 to 160 characters on one line; fail loudly rather
// than hand in an invalid entry if the update ever grows past it.
if (line.length < 1 || line.length > 160 || line.includes("\n")) {
  throw new Error(`line breaks the gate: ${line.length} chars`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
console.log(line);
