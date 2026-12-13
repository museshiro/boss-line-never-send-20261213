import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "Please stop booking Friday 6 p.m. 'quick syncs' to ask why morale is low, sir — you were the only agenda item, and I deleted this from the meeting chat for my mortgage.";

try {
  mkdirSync("/output", { recursive: true });
  writeFileSync("/output/entry.txt", line + "\n", "utf8");
} catch {
  writeFileSync("./entry.txt", line + "\n", "utf8");
}
