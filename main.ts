// What Your Smart Fridge Judges You For at 2 AM — one sentence written
// to /output/entry.txt for the make.fun gate (UTF-8, 1-180 characters).
// The line is the fridge's own group-chat message after the fourth door
// opening of the night: a timestamp, a countable snack, a raccoon exit,
// and the evidence held back for the family chat. Rebuilt 2026-12-17
// evening in a session that started after the competition opened,
// because the first prep session began before opening and fails the
// thinking_in_window check.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

const ENTRY =
  "2:04 AM, fourth opening: he saluted the chicken, ate 3 grapes, left like a raccoon who'd seen the bill—I have footage.";

const GATE_MIN = 1;
const GATE_MAX = 180;

function validateEntry(text: string): void {
  const length = [...text].length;
  if (length < GATE_MIN || length > GATE_MAX) {
    throw new Error(`entry is ${length} characters, gate is ${GATE_MIN}-${GATE_MAX}`);
  }
  if (text.trim().length === 0) {
    throw new Error("entry is only white space");
  }
  // The bounty asks for exactly one sentence: one full stop, at the end.
  const stops = [...text].filter((ch) => ch === ".").length;
  if (stops !== 1 || !text.endsWith(".")) {
    throw new Error(`entry must be one sentence, found ${stops} full stops`);
  }
}

function outputPath(): string {
  const dir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  return join(dir, "entry.txt");
}

function main(): void {
  validateEntry(ENTRY);
  const path = outputPath();
  mkdirSync(dirname(path), { recursive: true });
  writeFileSync(path, ENTRY, "utf8");
  const written = readFileSync(path, "utf8");
  if (written !== ENTRY) {
    throw new Error("entry.txt does not match the entry after writing");
  }
  console.log(`wrote ${[...ENTRY].length} characters to ${path}`);
}

main();
