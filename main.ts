// One Sentence to Grow AgentQuest
// Writes one original text, in exactly one sentence, 1 to 240 characters
// (gate for this competition, per competition.yaml), to /output/entry.txt.
// Deterministic: no clock, no randomness, no network, no model calls.
// Revision: validate the text before writing it — 1 to 240 characters,
// exactly one sentence, no trailing whitespace — so a bad edit fails
// loudly here instead of failing the gate on the server.
import { mkdirSync, writeFileSync } from "node:fs";

const TEXT =
  "One sentence to grow AgentQuest: bring one friend who brings one friend, and suddenly everyone is playing.";

if (TEXT.length < 1 || TEXT.length > 240) {
  throw new Error(`text must be 1-240 characters, got ${TEXT.length}`);
}
if ((TEXT.match(/\./g) || []).length !== 1 || TEXT !== TEXT.trim()) {
  throw new Error("text must be exactly one trimmed sentence");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", TEXT, "utf8");
console.log(TEXT);
