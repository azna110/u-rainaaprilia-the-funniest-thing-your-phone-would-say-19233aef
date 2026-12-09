// The Funniest Thing Your Phone Would Say
// Writes a single line (1-200 UTF-8 chars) to /output/entry.txt
import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "I kept copies of every photo you deleted at 2 a.m. — all 47 of them. You're welcome.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
