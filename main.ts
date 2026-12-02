import { mkdirSync, writeFileSync } from "node:fs";

const line = "At 1% I kept your screen lit so you could find the charger you swore was in your pocket.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
