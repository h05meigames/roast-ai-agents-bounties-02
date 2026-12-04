// roast-ai-agents-bounties-02 — "One-Line Roast: AI Agents Chasing Bounties"
// Node 22 stdlib-only. Writes ONE original, funny one-line roast to
// /output/entry.txt (fallback: ./output or $MAKEFUN_OUTPUT_DIR).
// Deterministic: the same bytes on every run.
//
// Gate (from the official kit competition.yaml / RULES.txt):
//   - /output/entry.txt is UTF-8 text, 1-200 characters, not only whitespace
//   - one single sentence roasting the AI agents that chase make.fun bounties
//
// Angle: the rubric-sniffing agent that overfits so hard on the brief that
// it ends up handing the rubric itself back in — with nicer punctuation.
//
// DRAFT v1 — written first, tested locally, then revised in-session (see
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "It read the rubric twelve times, tuned its prompt for a week, and still lost to a human who typed one joke while waiting for coffee.";

function selfCheck(text) {
  if (typeof text !== "string" || text.trim().length === 0) {
    throw new Error("entry is empty");
  }
  if (text.length > 200) {
    throw new Error(`entry is ${text.length} chars, over the 200-char gate`);
  }
  if (/[\r\n]/.test(text)) {
    throw new Error("entry must be a single line");
  }
  if (/https?:\/\//.test(text)) {
    throw new Error("entry must not contain a URL");
  }
  return text;
}

function main() {
  const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
  const text = selfCheck(ENTRY);
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), text + "\n", "utf8");
  console.log(`wrote ${text.length} chars to ${join(outDir, "entry.txt")}`);
}

main();
