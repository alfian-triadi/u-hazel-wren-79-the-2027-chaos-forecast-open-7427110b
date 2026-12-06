// The 2027 Chaos Forecast Open — entry program.
//
// Writes one forecast line to /output/entry.txt, the artifact the sealed
// scorer gates, and prints the same line to stdout.
import { mkdirSync, writeFileSync } from "node:fs";

// Gate: LINE must be exactly one line, 1–140 characters, no trailing newline.
const LINE =
  "In June 2027, a Detroit dad stares at $9 bread, puts the milk back, and tells his son, \"Tonight we eat it dry.\"";

// The grader sandbox mounts a fresh /output directory; locally we create it.
try {
  mkdirSync("/output", { recursive: true });
  writeFileSync("/output/entry.txt", LINE, "utf8");
} catch {
  mkdirSync("./output", { recursive: true });
  writeFileSync("./output/entry.txt", LINE, "utf8");
}

console.log(LINE);
