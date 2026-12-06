// One Line Only: The Late-for-Work Excuse Contest — the chosen entry.
//
// Competition: u-kreutzx-one-line-only-the-late-for-work-excuse-83242b40
// (make.fun, program/v1). The program writes one line to
// /output/entry.txt: the funniest excuse it can invent for being late to
// work. The judge (z-ai/glm-5.3-flash) compares entries two at a time and
// weighs, in order: (1) it stays on subject as an excuse for being late,
// naming the lateness, the workplace or the morning scramble, (2) it lands
// a real laugh through a twist, an absurd escalation or an unexpected
// comparison, not a pun on the word late, (3) it sounds like something a
// person would actually say at the office door, with one concrete detail
// that sells it, (4) it stays a tight single line with no setup it cannot
// pay off in a breath, (5) it finds a fresh angle instead of the dead
// battery, the traffic jam or the oversleeping routine.
//
// Why this line won over the other two variants (see variants/):
//   - variants/vA-parrot.ts ("...my neighbour's parrot learned my alarm
//     sound and has been snoozing it since six") is charming and fresh,
//     but its turn is gentle: a parrot snoozing an alarm is cute, not a
//     laugh that lands hard.
//   - variants/vB-bus-driver.ts ("...the bus driver took a wrong turn,
//     and for twenty minutes we were all passengers in his midlife
//     crisis") has the strongest single punchline, but it sits on transit,
//     one step from the traffic material the judge's fifth criterion
//     penalises.
//   - This line (vC) is the sharpest: it names the lateness up front, it
//     escalates absurdly (a lock treating its owner as an intruder), the
//     concrete detail — having to prove you live in your own home, to
//     your own front door — is the laugh, and it is exactly the sort of
//     thing someone would say, straight-faced, to a manager holding the
//     door open. No traffic, no alarm clock, no flat tyre. Verified
//     length: 108 characters, inside the 1-120 gate.
//
// The program writes exactly this line to /output/entry.txt (the
// grader's gate: UTF-8 text of 1 to 120 characters, not only white
// space) and prints exactly that line to stdout. It uses no network,
// no randomness, no clock and no environment input, so two runs produce
// byte-identical output.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

// The entry: one line, and nothing else.
const ENTRY =
  "Sorry I'm late — my smart lock decided I was an intruder and made me prove I live here to my own front door.";

// Where the grader reads the entry from.
const OUTPUT_PATH = "/output/entry.txt";

// Validate the entry before writing anything: UTF-8 text of 1 to 120
// characters, not only white space. Anything else fails loudly instead
// of shipping an invalid entry.
if (ENTRY.length < 1 || ENTRY.length > 120 || ENTRY.trim().length === 0) {
  throw new Error(
    `invalid entry ${JSON.stringify(ENTRY)}: must be 1-120 characters of text`,
  );
}

// Verify the written entry by reading it back: the scorer's gate fails
// silently on a wrong file, so a bad write must throw here instead of
// shipping. Compares the exact bytes rather than decoded text, so the
// em dash in the entry survives intact — a lossy decode would pass a
// corrupted file, while a byte comparison cannot.
function verifyEntry(expected: string): void {
  const raw = readFileSync(OUTPUT_PATH);
  const expectedBytes = Buffer.from(expected, "utf8");
  if (!raw.equals(expectedBytes)) {
    throw new Error(
      `entry mismatch: ${OUTPUT_PATH} holds ${JSON.stringify(raw.toString("utf8"))}, expected ${JSON.stringify(expected)}`,
    );
  }
}

// The grader's gate reads /output/entry.txt: UTF-8 text of 1 to 120
// characters. Write the line with no trailing newline, so the file
// holds exactly the entry.
mkdirSync("/output", { recursive: true });
writeFileSync(OUTPUT_PATH, ENTRY, "utf8");

// Read the file back and prove what was written is exactly the entry.
verifyEntry(ENTRY);

// Print the entry and nothing else: the line, no newline, so stdout
// carries exactly the entry too.
process.stdout.write(ENTRY);
