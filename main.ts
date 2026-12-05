// Seven-Day Desk-Break Plan — make.fun entry
// Writes the plan text to $MAKEFUN_OUTPUT_DIR/entry.txt (default /output).
// Node stdlib only, no network, fully deterministic.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const MAX_CHARS = 1000;

const ENTRY = `7-Day Desk-Break Plan — 5 minutes a day, no equipment. Stop any move that hurts.

Day 1 — Neck & shoulders (mid-morning): chin tucks ×10 (3s hold), shoulder rolls ×10 each way, ear-to-shoulder stretch 15s a side.
Day 2 — Eyes & breath (after lunch): 20-20-20: every 20 min look 20 ft away for 20s; then 5 slow breaths, in 4s out 6s.
Day 3 — Posture reset (3 pm): sit tall, squeeze shoulder blades ×10 (5s), stand, hands on hips, gentle back arch ×5.
Day 4 — Hands & wrists (before typing): prayer stretch 15s, reverse prayer 15s, fist open-close ×10, wrist circles ×10.
Day 5 — Hips & legs (mid-afternoon): seated march ×20, ankle circles ×10, calf raises ×10, hip circles ×10.
Day 6 — Full-body stretch (morning): arms overhead, fingers laced, lean left/right 15s each; seated twist 15s a side.
Day 7 — Breathe & reset (end of day): box breathing 4-4-4-4 ×4, slow neck rolls ×5 a way, shoulder shrugs ×10.

Repeat weekly. Skip anything that hurts; see a clinician if pain persists.`;

// Count Unicode code points, not UTF-16 code units, so the gate's
// character count (1–1000) is what we enforce here.
const charCount = [...ENTRY].length;
if (charCount < 1 || charCount > MAX_CHARS) {
  throw new Error(
    `ENTRY is ${charCount} characters; the gate requires 1–${MAX_CHARS}. Refusing to write.`,
  );
}
if (!ENTRY.trim()) {
  throw new Error("ENTRY must not be only whitespace.");
}

// The brief asks for one routine per day for seven days. Fail loudly
// instead of silently shipping a plan with a day missing or duplicated.
const dayLines = ENTRY.split("\n").filter((line) => /^Day [1-7] —/.test(line));
if (dayLines.length !== 7) {
  throw new Error(
    `ENTRY has ${dayLines.length} day routines; expected exactly 7. Refusing to write.`,
  );
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
console.log(`Wrote entry.txt (${charCount} characters) to ${outDir}`);
