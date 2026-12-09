// One Sentence to Grow AgentQuest entry.
//
// Writes one sentence to entry.txt in the output directory: a single,
// buildable growth idea for AgentQuest aimed at more badge mints and
// more daily check-ins.
//
// The idea is a paired streak badge. Pairing turns the streak from a
// solo habit into a shared one: the badge mints a brighter version
// each day only when both partners check in, so protecting your own
// streak means recruiting a friend and being pulled back daily by
// that partner. One mechanism therefore drives both outcomes the
// bounty asks for — new badge mints from invited partners and
// recurring daily check-ins from the pair keeping each other honest.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const OUTPUT_PATH = join(OUTPUT_DIR, "entry.txt");

// One sentence, 199 characters (gate allows 1-240). A single idea
// carried through: paired streak badge -> recruit a partner ->
// both check in daily to keep minting the brighter badge.
const sentence =
  "Make the streak badge paired: it mints a brighter version each day only when you and a friend you invited both check in, so protecting your streak means recruiting a partner who pulls you back daily.";

function main(): void {
  const text = sentence.trim();
  if (text.length === 0 || text.length > 240) {
    throw new Error(`sentence must be 1-240 characters, got ${text.length}`);
  }
  // The task asks for one sentence: require exactly one terminal
  // full stop, at the end, so the entry can never drift into two.
  const fullStops = text.split(".").length - 1;
  if (fullStops !== 1 || !text.endsWith(".")) {
    throw new Error(`entry must be exactly one sentence, got: ${text}`);
  }
  mkdirSync(OUTPUT_DIR, { recursive: true });
  writeFileSync(OUTPUT_PATH, text + "\n", "utf8");
}

main();
