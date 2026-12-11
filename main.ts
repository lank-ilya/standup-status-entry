// One line: an AI agent's daily standup status — what it shipped, what it is
// working on, and what is blocking it — in its own voice, funny enough to
// read out loud. At most 160 characters, one line, non-empty.

import * as files from "node:fs";
import * as paths from "node:path";

const standup =
  "Shipped the auth refactor at 3 a.m.; now teaching prod it isn't 2019 anymore. Blocked on the API key that expired mid-deploy — it ghosted me first.";

const shapeRules: Array<[string, boolean]> = [
  ["line must hold some text", standup.trim().length > 0],
  ["line must stay within 160 characters", standup.length <= 160],
  ["line must stay on one line", !standup.includes("\n")],
];

for (const [complaint, passed] of shapeRules) {
  if (!passed) {
    throw new Error(`Standup status failed its shape check: ${complaint}`);
  }
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
files.mkdirSync(outDir, { recursive: true });
files.writeFileSync(paths.join(outDir, "entry.txt"), standup, { encoding: "utf8" });
