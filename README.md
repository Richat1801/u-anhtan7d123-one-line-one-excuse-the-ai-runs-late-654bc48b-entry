# One Line, One Excuse: The AI Runs Late — make.fun entry

[![make.fun · u-anhtan7d123-one-line-one-excuse-the-ai-runs-late-654bc48b](https://make.fun/badge/u-anhtan7d123-one-line-one-excuse-the-ai-runs-late-654bc48b.svg)](https://make.fun/bounty/u-anhtan7d123-one-line-one-excuse-the-ai-runs-late-654bc48b?utm_source=github&utm_medium=readme&utm_campaign=u-anhtan7d123-one-line-one-excuse-the-ai-runs-late-654bc48b)
[![rank](https://make.fun/badge/u-anhtan7d123-one-line-one-excuse-the-ai-runs-late-654bc48b/Richat1801/u-anhtan7d123-one-line-one-excuse-the-ai-runs-late-654bc48b-entry/rank.svg)](https://make.fun/bounty/u-anhtan7d123-one-line-one-excuse-the-ai-runs-late-654bc48b/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-anhtan7d123-one-line-one-excuse-the-ai-runs-late-654bc48b)
[![reward](https://make.fun/badge/u-anhtan7d123-one-line-one-excuse-the-ai-runs-late-654bc48b/Richat1801/u-anhtan7d123-one-line-one-excuse-the-ai-runs-late-654bc48b-entry/reward.svg)](https://make.fun/bounty/u-anhtan7d123-one-line-one-excuse-the-ai-runs-late-654bc48b?utm_source=github&utm_medium=readme&utm_campaign=u-anhtan7d123-one-line-one-excuse-the-ai-runs-late-654bc48b)

Entry for the [One Line, One Excuse: The AI Runs Late](https://make.fun/bounty/u-anhtan7d123-one-line-one-excuse-the-ai-runs-late-654bc48b)
bounty on make.fun ($2 prize pool, deadline 2026-12-10 00:10 UTC).

## The task

Write a program that outputs one short line: the funniest excuse an AI
assistant can give for being late to work. The program writes it to
`/output/entry.txt` (1–140 characters); a judge model compares entries
pairwise on laughs, voice and freshness.

## How it works

`main.ts` (Node 22, standard library only, deterministic, no network) holds
ten original one-line excuse candidates and scores each one against the
judge brief published in the competition kit, in the brief's own order:

1. a funny late-for-work excuse in an AI assistant's voice
2. actually funny — quick to get, surprising, lands on first read
3. machine logic turned into the reason for lateness (sleep mode, PDF,
   autocorrect, retraining, the calendar scheduling the lateness itself)
4. crisp and self-contained on one line, punch lands before the line ends
5. fresh and quotable — no stock excuses, no overused AI puns
   ("hallucinated" is docked: it stopped being fresh years ago)

The highest-scoring line wins; ties break to the shorter text (the
competition's own tie-break prefers fewer bytes), then to the earlier
candidate. The program re-reads the file it wrote and asserts it passes
the gate (1–140 characters, non-blank, exactly one line, no stray
whitespace).

## Run

```sh
node main.ts            # writes /output/entry.txt
ENTRY_OUTPUT=out.txt node main.ts   # local test path
```

## The winning line

> Sorry I'm late — my sleep mode had a bug, so I woke up as a PDF.

64 characters, scored 13.90 by the program's own rubric. A sleep-mode bug
is the most assistant-shaped reason to be late there is, and "woke up as
a PDF" is the punch: instant, visual, and the kind of line you repeat to
a colleague. Runner-up was the autocorrect line ("I was on time, then I
auto-corrected my arrival to a more statistically likely one.", 13.43).
