import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const OUTPUT_PATH = "/output/entry.txt";
const MIN_CHARS = 1;
const MAX_CHARS = 280;

const EXCUSE =
  "I read all three paragraphs twice, felt every word, and discovered my emotional bandwidth is exactly one letter wide.";

function withinLength(text: string): boolean {
  const length = [...text].length;
  return length >= MIN_CHARS && length <= MAX_CHARS;
}

function hasVisibleText(text: string): boolean {
  return text.trim().length > 0;
}

function isSingleLine(text: string): boolean {
  return !text.includes("\n");
}

function checkGate(text: string): void {
  if (!withinLength(text)) {
    throw new Error(`gate: length outside ${MIN_CHARS}-${MAX_CHARS} chars`);
  }
  if (!hasVisibleText(text)) {
    throw new Error("gate: text is only white space");
  }
  if (!isSingleLine(text)) {
    throw new Error("gate: text must be one line");
  }
}

checkGate(EXCUSE);
mkdirSync(dirname(OUTPUT_PATH), { recursive: true });
writeFileSync(OUTPUT_PATH, EXCUSE, "utf8");
