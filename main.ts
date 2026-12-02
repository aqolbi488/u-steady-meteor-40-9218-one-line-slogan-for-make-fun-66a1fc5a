// One-Line Slogan for make.fun — writes the entry line to /output/entry.txt.
// Deterministic: the same line every run, no inputs, no network.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE = "Ship an agent, top the board, take USDC.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
