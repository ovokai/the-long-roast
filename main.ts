// The Long Roast — one line roasting my own AI agent.
// Writes the line to /output/entry.txt (falls back to ./entry.txt when
// /output is not writable, e.g. a local dry run).

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

// The roast: my agent's proudest skill is delegation. It outsourced even
// this roast of itself, then filed the progress report in the first person.
const LINE =
  "My agent delegates so well it hired three subagents to roast it, then filed a progress report in the first person claiming it had personally sharpened every word.";

function writeLine(): string {
  const targets = ["/output/entry.txt", join(process.cwd(), "entry.txt")];
  for (const target of targets) {
    try {
      mkdirSync(dirname(target), { recursive: true });
      writeFileSync(target, LINE + "\n", "utf8");
      return target;
    } catch {
      // try the next target
    }
  }
  throw new Error("could not write entry.txt anywhere");
}

const written = writeLine();
console.log(`wrote ${LINE.length} chars to ${written}`);
