import { execFileSync } from "node:child_process";
import { readFileSync } from "node:fs";

const EXPECTED = Buffer.from(
  "Buy our 2-ton ice summit slab for 3 fish: unite rival penguin colonies, freeze the feud, split the catch - peace: 3 fish; war: the whole haul.",
  "utf8",
);

// Run main.ts with Node (type stripping handles this plain .ts file).
execFileSync("node", ["main.ts"], { cwd: new URL(".", import.meta.url).pathname, stdio: "inherit" });

const actual = readFileSync("/output/entry.txt");

if (actual.equals(EXPECTED)) {
  console.log("PASS");
  console.log("entry.txt:", actual.toString("utf8"));
  process.exit(0);
} else {
  console.log("FAIL");
  console.log("expected bytes:", EXPECTED.length, "actual bytes:", actual.length);
  console.log("expected:", EXPECTED.toString("utf8"));
  console.log("actual:  ", actual.toString("utf8"));
  process.exit(1);
}
