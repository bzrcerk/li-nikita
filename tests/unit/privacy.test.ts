import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { expect, test } from "vitest";

// TSIS privacy rule (AGENTS.md → Privacy): scan every published source file.
const files = ["src", "app"].flatMap((dir) =>
  readdirSync(dir, { recursive: true, encoding: "utf8" })
    .filter((f) => /\.(ts|tsx|css)$/.test(f))
    .map((f) => join(dir, f)),
);

const forbidden: [string, RegExp][] = [
  ["placeholder", /TODO_CONTENT/],
  ["phone number", /\+?7[\s(-]*7\d{2}[\s)-]*\d{3}[\s-]*\d{2}[\s-]*\d{2}/],
  ["WhatsApp link", /wa\.me/],
  ["tel: link", /tel:/],
  ["phone number (8 7xx…)", /\b8[\s(-]*7\d{2}[\s)-]*\d{3}[\s-]*\d{2}[\s-]*\d{2}\b/],
  // A date like 12.05.2006; keywords would match the privacy statement that names what is *not* published.
  ["date (possible date of birth)", /\b\d{2}[./-]\d{2}[./-](19|20)\d{2}\b/],
  ["GPA / grades", /\bGPA\b/i],
];

test.each(files)("%s has no private data or placeholders", (file) => {
  // Report "file:line: what" instead of dumping the whole file.
  const hits = readFileSync(file, "utf8")
    .split("\n")
    .flatMap((line, i) => forbidden.filter(([, re]) => re.test(line)).map(([what]) => `${file}:${i + 1}: ${what}`));
  expect(hits).toEqual([]);
});
