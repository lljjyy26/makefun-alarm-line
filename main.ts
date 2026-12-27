// SPDX-License-Identifier: MIT
// One line said to an alarm clock: Dana, a night-shift nurse, bargains at 6:10.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const alarmLine =
  "Six-ten, please: I'm Dana, the night-shift nurse who kept Mr. Lee alive till 3 a.m.; nine more minutes and I'll keep myself alive till coffee.";

const outputDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), alarmLine + "\n", "utf8");
