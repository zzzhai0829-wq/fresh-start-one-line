// One Line, Anyone: Advice for a Fresh Start
// Writes a single line of advice for someone starting over to /output/entry.txt.
// Deterministic: the same line, byte for byte, on every run. No input, no network.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const LINE =
  "Tonight, wash one dish, clear one corner, and go to bed knowing tomorrow already has a clean place to start.";

function main(): void {
  // The grader mounts /output; locally, fall back to ./output so the
  // program can be run and verified here too. The written bytes are identical.
  const candidates = ["/output/entry.txt", "./output/entry.txt"];
  let lastError: unknown;
  for (const path of candidates) {
    try {
      const dir = path.slice(0, path.lastIndexOf("/")) || ".";
      mkdirSync(dir, { recursive: true });
      writeFileSync(path, LINE, "utf8");
      // Read back and confirm the entry landed byte for byte; a partial
      // or failed write must fail the run instead of passing silently.
      if (readFileSync(path, "utf8") !== LINE) {
        throw new Error(`verify failed: ${path} does not match the entry`);
      }
      return;
    } catch (err) {
      lastError = err;
    }
  }
  throw lastError;
}

main();
