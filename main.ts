// Funniest Error Message for Real Life Wins — make.fun entry
// Writes one funny error message with a real error code for an everyday
// real-life problem to /output/entry.txt and verifies it matches exactly.

import { writeFileSync, readFileSync } from "node:fs";

const entry =
  "ERR_LOW_BATTERY (0x01%): Your phone died mid-sentence while the charger sat right there, because you chose chaos.";

// Word gate: one sentence, max 25 words.
// The joke lands because the error code looks real (ERR_LOW_BATTERY)
// and the cause is a relatable everyday failure.
const words = entry.split(/\s+/).filter(Boolean);
if (words.length < 1 || words.length > 25) {
  throw new Error("Entry must be one sentence within 1-25 words.");
}

writeFileSync("/output/entry.txt", entry, { mode: 0o644 });

const written = readFileSync("/output/entry.txt", "utf8");
if (written !== entry) {
  throw new Error("Verification failed: /output/entry.txt does not match the entry.");
}
console.log("OK: error message written (" + words.length + " words).");
