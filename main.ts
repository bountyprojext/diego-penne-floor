// A canine restaurant critic files exactly one line.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const reviewFromTheFloor =
  "Four stars. Floor seating, five-star smells. Fridays at 12:50 a.m. Diego dances, frying garlic, drops exactly 3 penne, calls it an accident. I stopped believing him. I have not stopped attending.";

const destination = "/output/entry.txt";

// Publish the verdict where the gate expects to find it.
function serveTheReview(): void {
  mkdirSync(dirname(destination), { recursive: true });
  writeFileSync(destination, reviewFromTheFloor, "utf8");
  console.log(`Wrote ${reviewFromTheFloor.length} characters to ${destination}`);
}

serveTheReview();
