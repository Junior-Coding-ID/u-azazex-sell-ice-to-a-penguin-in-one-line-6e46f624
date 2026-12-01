// One-line pitch: a 2-ton ice summit slab, priced at 3 fish.
// The hyphen in "catch - peace" is ASCII space-hyphen-space, exactly as locked.
import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "Buy our 2-ton ice summit slab for 3 fish: unite rival penguin colonies, freeze the feud, split the catch - peace: 3 fish; war: the whole haul.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
