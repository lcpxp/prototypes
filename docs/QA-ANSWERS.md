# Answer quality

Can LPio answer what the owner will be asked? This is the harness that
measures it, finds the weak areas and turns each gap into work to fill it.
It is deliberately small: a rotating golden set of real questions, graded
against named records, not thousands of synthetic ones. Volume would
measure the grader; a few dozen questions a stakeholder would actually ask
measure the knowledge. `/qa` wraps this document.

## The golden set

- Stored in LPio as `work_documents` rows tagged `qa-golden-set`, one per
  set (a meeting, a topic, the delivery set). A set that names people or
  holds owner material is also tagged `private`.
- The content is a JSON array. Each question carries an `id`, a `topic`,
  the `question` in the words a stakeholder would use, and an `expect`
  block: the `records` (ids of work items, notes, documents, capabilities
  or terms) that should answer it, and the `facts` a correct answer holds.
- Twenty to forty questions a set. A question earns its place when a wrong
  answer would cost the owner something in the room.

## A run

1. Answer every question from LPio only, exactly as in a live meeting
   (docs/PM-DESK.md, "Live questions"): at most three lines, the ids behind
   it and its label. Retrieve with `platform_context`, `roadmap_find`,
   `pm_context` and the sprint views, never from memory.
2. Grade each answer against its `expect` block:
   - **Grounded** - every claim cites a record.
   - **Correct** - it holds the expected facts and contradicts none.
   - **Current** - the cited rows are live: not closed, superseded or
     contradicted by a newer row, and dates match the current sprint plan.
   - The grade is **pass** (all three), **partial** (grounded but missing a
     fact or not current), **gap** (LPio holds nothing that answers it) or
     **wrong** (it contradicts a record).
3. Record the run as a `work_documents` row tagged `qa-run` (and `private`
   when the set is): the date, the set, each question's grade with the ids
   cited, and the score by topic.
4. Every gap and wrong answer becomes a PM desk action on the project that
   owns the topic: what to capture and from whom. A gap is filled by
   capturing knowledge (docs/WORKFLOW.md, docs/PLATFORM.md,
   docs/COPILOT.md), never by writing an answer nobody can source.
5. Report the score by topic, the gaps and the actions created.

## When to run

- Before a meeting where the owner will be asked questions, with a set
  built from the meeting's topics.
- After each sprint close, with the delivery set, so what shipped is
  answerable.
- Weekly, one rotating set, so a decaying area shows up before the owner
  is asked about it.

## Growing and pruning the set

- A question the owner was asked and LPio could not answer joins a set
  (`/qa add`).
- A question that has passed three runs in a row on facts that cannot drift
  retires, so the set keeps testing what can still go wrong.
