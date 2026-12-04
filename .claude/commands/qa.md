---
description: Test whether LPio can answer what the owner will be asked - run a golden question set, grade it, and turn gaps into PM desk actions
argument-hint: a set or topic to run (e.g. "philipp"), or "add <question>" to grow a set
---

Run the answer-quality harness for: `$ARGUMENTS`

The sets, runs and gaps are data in Supabase (project ref
`zlmkofbkobmhnslfnqsf`). Read `docs/QA-ANSWERS.md` in full if it is not
already in context: it is the one home for the golden set, the run, the
grading and what happens to a gap. Answers follow "Live questions" in
`docs/PM-DESK.md`. Then:

1. With a set or topic, load the matching `qa-golden-set` document, answer
   every question from LPio only, grade each one, record the run as a
   `qa-run` document, and turn every gap or wrong answer into a PM desk
   action.
2. With `add <question>`, add it to the right set with its expected records
   and facts, or to a new set when none fits.
3. Report the score by topic, the gaps and the actions created, one line
   each.

Detail stays in Supabase and in chat. Never write a question, answer, name
or fact from a set into the repo, a commit message or a file.
