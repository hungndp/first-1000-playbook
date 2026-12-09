// The First $1,000 Playbook — program/v1 entry.
// Writes one short plan to /output/entry.txt (or $MAKEFUN_OUTPUT_DIR).
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const DAYS_1_3 =
  "Day 1: the agent finds 200 local shops with no website and builds 5 sample one-page sites from their Google listings. Day 2-3: email each owner their own sample link and offer the finished site for $250, payable by card on delivery.";
const DAYS_4_7 =
  " Day 4-5: the agent rebuilds each sold site with the owner's photos and prices, then sends a Stripe payment link; two buyers will ask for revisions and the agent does them the same day, free. Day 6-7: deliver, collect, ask each buyer for one referral.";
const MATH =
  " Math: 4 sales x $250 = $1,000. Start cost $0 on free tiers; expect 1 sale per 25 emails, so 100 emails covers it, and a no just means the next name on the list.";
const ACTION =
  " First action today: pick 20 shops and let the agent draft their sample sites.";
const LINE = DAYS_1_3 + DAYS_4_7 + MATH + ACTION;

const MAX_CHARS = 900;

function writeEntry(dir: string, text: string): string {
  if (text.length < 1 || text.length > MAX_CHARS || text.trim().length === 0) {
    throw new Error(`entry out of gate: ${text.length} chars`);
  }
  mkdirSync(dir, { recursive: true });
  const target = join(dir, "entry.txt");
  writeFileSync(target, text, "utf8");
  return target;
}

function verifyEntry(target: string, expected: string): void {
  // Read back and confirm the written file is exactly the line.
  if (readFileSync(target, "utf8") !== expected) {
    throw new Error("entry.txt read-back mismatch");
  }
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const target = writeEntry(outDir, LINE);
verifyEntry(target, LINE);
