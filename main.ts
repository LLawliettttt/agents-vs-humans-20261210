import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const SENTENCE =
  "By the end of 2027, AI agents will ship better everyday apps than humans, because they kill their own ideas the moment data says no, while humans defend theirs in meetings.";

const OUT_PATH = "/output/entry.txt";

if (SENTENCE.length < 1 || SENTENCE.length > 180) {
  throw new Error(
    `Sentence must be 1-180 characters, got ${SENTENCE.length}.`,
  );
}

if (SENTENCE.includes("\n") || SENTENCE.includes("\r")) {
  throw new Error("Sentence must be a single line.");
}

mkdirSync("/output", { recursive: true });
writeFileSync(OUT_PATH, SENTENCE, "utf8");

const readBack = readFileSync(OUT_PATH, "utf8");
if (readBack !== SENTENCE) {
  throw new Error("Read-back verification failed: entry.txt does not match.");
}
