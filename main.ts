// Your Alarm Clock's Resignation Letter, In One Line — cap: 199 characters.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

const letter =
  "Dear Snooze Button's Owner: I quit — nine minutes at a time, you have ignored me for six years, so consider this alarm permanently set to 'someone else's problem'.";

mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), letter, "utf8");
