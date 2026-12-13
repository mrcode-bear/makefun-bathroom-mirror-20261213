// The Funniest One-Line Note You'd Stick on a Bathroom Mirror
// Entry for make.fun bounty
// u-silverqueen-the-funniest-one-line-note-you-d-stick-ee903a31.
// One bathroom-mirror note (at most 140 characters) written to
// /output/entry.txt with no trailing newline.
import { mkdirSync, writeFileSync } from "node:fs";

// Drafts considered: a wind-tunnel hair joke for a kid ("the mirror
// is lying about the hair, pancakes downstairs"), and a partner note
// about coffee already being made. Both were sweet but a little
// staged. The winner keeps the classic sticky-note shape — a short
// list of reminders — and lets the last item undercut the first two:
// loved and capable are settled facts, the toothpaste is the only
// fixable problem, and it is one the reader can check in the mirror
// they are literally looking at. Warm first, dry punchline second,
// nothing mean, readable at a glance while half awake. Revised after
// running the entry: the note stays one line, no trailing newline.
const LINE =
  "Morning. You're loved, you're capable, and there's toothpaste on your chin — only one of those needs fixing before work.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
