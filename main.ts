import { mkdirSync, writeFileSync } from "node:fs";

// The printer's comeback, in its own voice: weary, literal, and keeping score.
// One jam in forty-one thousand pages — against eleven thumps from the humans
// staring at it. The machine counted both, and it remembers. Simple past,
// no hedging: the count is a fact, and the fact is the joke.
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", "I jammed once in 41,208 pages. You thumped me eleven times. I counted both.", "utf8");
