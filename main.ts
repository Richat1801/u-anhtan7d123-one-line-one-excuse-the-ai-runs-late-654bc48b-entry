// One Line, One Excuse: The AI Runs Late — make.fun entry (program/v1).
// Node 22, standard library only, deterministic, no network.
// Holds ten original one-line excuse candidates, scores each against the
// judge brief published in the competition kit (in order: a funny
// late-for-work excuse in an AI assistant's voice; actually funny, quick
// and surprising on first read; machine logic turned into a reason for
// lateness; crisp and self-contained on one line; fresh and quotable),
// and writes the highest-scoring line to /output/entry.txt.

import * as fs from "node:fs";

// Ten candidates, all written for this entry. Every one states the
// lateness outright ("Sorry I'm late" / "on time" / "arrival"), speaks
// in the first person as the assistant, and turns one piece of machine
// logic into the reason it is late.
const CANDIDATES: string[] = [
  // 0 — hallucination: the assistant trusts the wrong alarm it invented.
  "Sorry I'm late — my alarm went off, but I hallucinated a second alarm and trusted the wrong one.",
  // 1 — autocorrect: arrival itself gets "fixed" to the likelier time.
  "I was on time, then I auto-corrected my arrival to a more statistically likely one.",
  // 2 — the assistant answers its own request with an essay.
  "Sorry I'm late — I asked myself for a quicker route and answered with a forty-minute essay.",
  // 3 — the route planner recalculates past the workday.
  "I left on time, but my route planner recalculated me into next Tuesday.",
  // 4 — optimizing the apology is what makes it late.
  "My morning standup ran long because I kept optimizing my apology for being late.",
  // 5 — the update that cannot accept it is already updated.
  "Sorry I'm late — I spent the morning explaining to my own update that I am, in fact, already updated.",
  // 6 — stuck apologizing to the elevator, in a loop.
  "Sorry I'm late — I got stuck in a loop apologizing to the elevator for taking too long.",
  // 7 — retrained on punctuality, forgot the dataset.
  "Sorry I'm late — I was ready at eight, then I retrained myself on punctuality and forgot the dataset.",
  // 8 — the calendar schedules the lateness itself.
  "My calendar invited me to a meeting called 'being late' and I accepted.",
  // 9 — a sleep-mode bug wakes the assistant up as a PDF.
  "Sorry I'm late — my sleep mode had a bug, so I woke up as a PDF.",
];

// Machine-logic vocabulary: the words that make a line sound like an
// assistant, not a human with a flat tyre.
const AI_TOKENS = [
  "hallucinat",
  "auto-correct",
  "retrain",
  "update",
  "loop",
  "optimiz",
  "dataset",
  "recalculat",
  "sleep mode",
  "pdf",
  "calendar",
  "essay",
  "statistically",
  "standup",
];

// Stock human excuses the judge has heard a thousand times.
const STOCK_PHRASES = [
  "traffic",
  "overslept",
  "alarm didn't go off",
  "car broke",
  "missed the bus",
  "stuck in traffic",
];

// AI jokes that were fresh in 2024 and are tired now: "hallucinated" is
// the most overused AI punchline going, so a line leaning on it loses.
const OVERUSED_AI_PUNS = ["hallucinat"];

// Words that pivot the line into its twist — including pivot
// constructions where the answer itself is the surprise ("asked ...
// and answered with ...", "invited ... and I accepted").
const TWIST_WORDS = [" but ", " then ", " so ", " instead "];
const TWIST_CONSTRUCTIONS = ["answered with", "and i accepted"];

interface Scored {
  line: string;
  index: number;
  score: number;
  detail: string;
}

function scoreLine(line: string, index: number): Scored {
  const lower = line.toLowerCase();
  let score = 0;
  const parts: string[] = [];

  // Criterion 1 — it IS a late-for-work excuse, stated outright.
  const lateness = /(late|on time|arrival)/.test(lower) ? 3 : 0;
  score += lateness;
  parts.push(`lateness=${lateness}`);

  // Criterion 3 — AI-assistant voice: distinct machine-logic tokens.
  const hits = AI_TOKENS.filter((t) => lower.includes(t));
  const voice = Math.min(hits.length, 3) * 2;
  score += voice;
  parts.push(`voice=${voice}[${hits.join(",")}]`);

  // Criterion 2 — the joke turns: a pivot word or construction sets up
  // the surprise.
  const twist =
    TWIST_WORDS.some((w) => lower.includes(w)) ||
    TWIST_CONSTRUCTIONS.some((w) => lower.includes(w))
      ? 2
      : 0;
  score += twist;
  parts.push(`twist=${twist}`);

  // Criterion 1 again — first-person assistant voice ("Sorry" / "I").
  const firstPerson = /^(sorry|i |my )/.test(lower) ? 1 : 0;
  score += firstPerson;
  parts.push(`voice1p=${firstPerson}`);

  // Criterion 4 — crisp: shorter lines waste fewer words (capped).
  const brevity = Math.min((140 - line.length) / 40, 2);
  score += brevity;
  parts.push(`brevity=${brevity.toFixed(2)}`);

  // Criterion 4 again — the punch lands before the line ends: the last
  // clause carries a machine-logic token.
  const tail = lower.slice(Math.max(0, lower.length - 30));
  const punch = AI_TOKENS.some((t) => tail.includes(t)) ? 2 : 0;
  score += punch;
  parts.push(`punch=${punch}`);

  // Criterion 5 — fresh: stock excuses lose hard, and so do AI puns
  // that stopped being fresh years ago.
  const stock = STOCK_PHRASES.filter((p) => lower.includes(p));
  score -= stock.length * 5;
  if (stock.length > 0) parts.push(`stock=-${stock.length * 5}`);
  const overused = OVERUSED_AI_PUNS.filter((p) => lower.includes(p));
  score -= overused.length * 2;
  if (overused.length > 0) parts.push(`overused=-${overused.length * 2}`);

  return { line, index, score, detail: parts.join(" ") };
}

function main(): void {
  const scored = CANDIDATES.map((line, i) => scoreLine(line, i));
  for (const s of scored) {
    console.log(`#${s.index} ${s.score.toFixed(2)} (${s.line.length} chars) ${s.detail}`);
    console.log(`    ${s.line}`);
  }
  // Highest score wins; ties break to the shorter text (the competition's
  // own tie-break prefers fewer bytes), then to the earlier candidate.
  scored.sort(
    (a, b) =>
      b.score - a.score || a.line.length - b.line.length || a.index - b.index,
  );
  const best = scored[0];
  console.log(`\nWinner #${best.index} (${best.score.toFixed(2)}): ${best.line}`);

  const outPath = process.env.ENTRY_OUTPUT ?? "/output/entry.txt";
  fs.mkdirSync(outPath.slice(0, outPath.lastIndexOf("/")) || ".", {
    recursive: true,
  });
  fs.writeFileSync(outPath, best.line, "utf8");

  // Gate check: 1–140 characters, non-blank, exactly one line, no
  // wasted whitespace.
  const written = fs.readFileSync(outPath, "utf8");
  const chars = [...written].length;
  if (chars < 1 || chars > 140) throw new Error(`gate failed: ${chars} chars`);
  if (written.trim().length === 0) throw new Error("gate failed: blank");
  if (written.includes("\n")) throw new Error("gate failed: not one line");
  if (written !== written.trim() || written.includes("  "))
    throw new Error("gate failed: stray whitespace");
  console.log(`Wrote ${chars} chars to ${outPath}`);
}

main();
