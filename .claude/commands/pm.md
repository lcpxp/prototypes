---
description: The owner's PM desk - brief with no arguments, or take in pasted replies and updates
argument-hint: nothing for today's brief, or paste an email, chat or update to take in
---

Work the PM desk for this request:
`$ARGUMENTS`

The desk is data in Supabase (project ref `zlmkofbkobmhnslfnqsf`), and every
detail in it is private. Read `docs/PM-DESK.md` in full if it is not already
in context: it is the one home for the model, the privacy rules, intake,
the brief, hygiene and rhythm. Then:

1. With no arguments, give the brief: `select pm_context(null)`, then today's
   and overdue actions batched by kind with their drafts, the waiting list
   with chase dates, and the projects with no next action.
2. With pasted text, run the intake in `docs/PM-DESK.md` step by step. The
   roadmap boundary there applies: read the roadmap, never change it unless
   the owner asks in so many words, and then through
   `docs/ROADMAP-INTAKE.md`, never from a remembered threshold. Verbatim
   material follows `docs/WORKFLOW.md` and is tagged `pm` and `private`.
   A line starting `Q:`, `Log:` or `Say:` follows "Live questions" there.
3. Report one line per change, each with its undo, then the new counts.

Detail stays in Supabase and in chat. Never write a name, message, draft or
date from the desk into the repo, a commit message or a file.
