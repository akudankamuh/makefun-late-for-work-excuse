// Entry program for a make.fun program/v1 text bounty.
// The entry text — a one-line late-for-work excuse — is assembled
// below from its three named fragments.
// Deterministic: no input, no network, no clock.
const OPENING = "Sorry I'm late";
const MIDDLE = "— my houseplant unionised, barricaded the front door,";
const CLOSING = "and I had to negotiate a peace treaty over watering rights.";

// Join the fragments into the final one-line entry text, and
// resolve the output directory (MAKEFUN_OUTPUT_DIR, default
// /output) that receives the answer files.
const fs = require("node:fs");
const path = require("node:path");
const TEXT = [OPENING, MIDDLE, CLOSING].join(" ");
const out = process.env.MAKEFUN_OUTPUT_DIR || "/output";

// Write the entry text into the output directory as entry.txt,
// answer.txt and output.txt, then print it to stdout. If the
// directory is not writable, stdout still carries the entry.
try {
  fs.mkdirSync(out, { recursive: true });
  for (const name of ["entry.txt", "answer.txt", "output.txt"]) {
    fs.writeFileSync(path.join(out, name), TEXT + "\n");
  }
} catch (e) {
  // Output directory not writable: stdout still carries the entry.
}
process.stdout.write(TEXT + "\n");
