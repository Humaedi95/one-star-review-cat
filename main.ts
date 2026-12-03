import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One-star review, written by the cat: a feline verdict on its owner's
// work-from-home setup. Deterministic output — the same text every run.
// Trimmed to a sharp ~20 words: grievance, box, keyboard takeover, exit line.
const REVIEW =
  "One star. Human bought a chair and sat in it all day, ignoring me. Bed: a box. Keyboard? Mine now. Never again.";

const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), REVIEW, "utf8");
