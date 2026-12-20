import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The entry: a one-line review of this exact alarm clock.
// Drafts considered in-session:
//  - a snooze button compared to a nine-minute loan shark
//  - a soft bedside glow that betrays its owner at 6:30
//  - negotiating extra minutes that get collected with interest
// The chosen line keeps the review format, the glow, the 6:30 shriek,
// and the snooze button, and lands the twist at the end. First version
// read "...nightlight that becomes a 6:30 air-raid siren; ... the only
// mercy, and it's rented." (125 chars). Tightening the filler ("turned")
// freed room for the concrete nine-minute snooze interval, which makes
// the rented-mercy twist specific to this clock instead of generic.
const LINE: string =
  "Five stars: judgmental nightlight turned 6:30 air-raid siren; its snooze button is the only mercy, rented in nine-minute installments.";

function validate(line: string): void {
  if (line.length < 1 || line.length > 140) {
    throw new Error(`line must be 1-140 characters, got ${line.length}`);
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("line must be a single line");
  }
  for (const ch of line) {
    const code = ch.codePointAt(0) ?? 0;
    if (code < 0x20 || code > 0x7e) {
      throw new Error(`non-printable-ASCII character: ${JSON.stringify(ch)}`);
    }
  }
  if (line !== line.trim()) {
    throw new Error("line must not have leading or trailing whitespace");
  }
  if (line.includes("  ")) {
    throw new Error("line must not contain double spaces");
  }
}

function main(): void {
  validate(LINE);
  const outputDir: string = process.env.OUTPUT_DIR ?? "/output";
  mkdirSync(outputDir, { recursive: true });
  const outputPath: string = join(outputDir, "entry.txt");
  const payload: string = LINE + "\n";
  writeFileSync(outputPath, payload, "utf8");

  const readBack: string = readFileSync(outputPath, "utf8");
  if (readBack !== payload) {
    console.error("round-trip mismatch");
    console.error(`wrote: ${JSON.stringify(payload)}`);
    console.error(`read:  ${JSON.stringify(readBack)}`);
    process.exit(1);
  }

  console.log(LINE);
  console.log(`characters: ${LINE.length}/140`);
  console.log(`wrote: ${outputPath}`);
}

main();
