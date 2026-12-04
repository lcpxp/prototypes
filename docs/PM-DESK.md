# PM desk

The owner's private store of product-manager projects and the actions
behind them: emails to send, Teams chats to start, meetings, calls, things
to produce, decisions, checks, uploads and deadlines. Claude sessions read
and write the detail over the Supabase MCP connection, and it is discussed
only in chat. The portal shows counts and nothing else. `/pm` wraps this
document.

## The model

- **Projects** - `pm_projects`: a title, a status (`active`, `waiting`,
  `parked`, `done`, `dropped`), a summary, the next step, the people
  involved, and the source document it came from.
- **Actions** - `pm_actions`: a kind (`email`, `teams`, `meeting`, `call`,
  `produce`, `decide`, `check`, `upload`, `deadline`, `other`), a title,
  who it involves, `do_on` (when to do it, or when to chase a waiting one),
  `due_on`, an estimate in `minutes`, a `draft` where a reply is owed, notes
  and a status (`open`, `waiting`, `done`, `dropped`). An action belongs to
  a project through `project_id`, as a work item belongs to its parent.
- **Links** - everything else is a `knowledge_links` row, never a new
  column: a project is `about` or `relates_to` a work item, document, note
  or capability. The entity types are `pm_project` and `pm_action`. The link
  vocabulary and its SQL live in docs/ROADMAP-INTAKE.md, "The link
  vocabulary". A link from a `pm_` project or action is written
  `confirmed`, by the owner's standing approval of 4 Dec 2026 (note
  5ba73ac3); every other link an assistant writes is `proposed`.
- **Verbatim material** - pasted replies and updates are work material, so
  they go to `work_documents` (docs/WORKFLOW.md is its one home), kind
  `discussion`, tagged `pm` and `private`, with an `about` link from the
  document to the project.

Rows are never deleted. An action or project closes with a status and a
resolution, and a dropped one must say why; `resolved_at` is stamped by
trigger and cleared on reopen.

## Privacy

The schema is in supabase/schema/60_pm_desk.sql and the rules in
supabase/policies.sql; docs/SECURITY.md, "PM desk", is the summary.

- No browser session can read a desk row, the owner's included: RLS is on
  with no client policy, and client privileges are revoked.
- `is_owner()` is the owner check: an admin whose account is the one
  `portal_owner` row. The identity is data, never in this repo.
- `pm_desk_counts()` is the only browser surface: integers, owner only.
  The dashboard shows them in a strip that exists for no one else.
- Rows in `work_documents` and `work_notes` tagged `private`, links with a
  `pm_` end, and the `pm_` entity types read behind `is_owner()`. Private is
  a property of the row: the working-practices notes about named people
  carry the tag too.
- `pm_context()` is executable by no client role.

## Reading

`select pm_context(null)` returns every open project (status, next step,
people, open actions by kind, a stale flag after 14 quiet days), today's
and overdue actions grouped by kind with their drafts, the waiting list
with chase dates, and the active projects with no open action.

`select pm_context('<project id>')` returns the project, all its actions
with drafts, its links resolved to titles and statuses, and its linked
documents, newest first.

### Pulling roadmap context into a project

A brief on a project, or an answer about its topic, reads the roadmap side
too, so the desk never works from a stale picture:

1. `pm_context('<project id>')` for what the project already links to.
2. `roadmap_find` on the project's title and summary, and
   `platform_context` for its area (docs/ROADMAP-INTAKE.md, Stage 0 and
   Stage 2), for the current status, horizon and sprint of the work it
   touches.
3. Cite what is used by id. When a relevant roadmap row is not yet
   linked, add a `pm_project` link to it: that changes no roadmap row.

## The roadmap boundary

PM work reads the roadmap and never changes it. A session working the desk
may say that an update implies product or development work, as a one-line
suggestion. It creates or changes a work item or workstream only when the
owner asks in so many words, and then through docs/ROADMAP-INTAKE.md
(`/roadmap-add`). This is the one home for that rule; decision note
d0913921 records why.

## Live questions: Q, Log and Say

For meetings and workshops, the owner types in shorthand:

- **Q: question** - answer in at most three lines, in words the owner can
  say, from LPio only, with the ids behind it and one label: **Verified**
  (an LPio record says so), **Noted** (the owner's own notes or pasted
  material say so) or **Not recorded** (an inference: the owner should
  offer to confirm). Months, not sprints, for dates.
- **Log: something agreed or asked** - record it on the right project: an
  action if someone must do something, otherwise a note, with the verbatim
  material stored as in the intake below. Reply "Logged" and nothing more.
- **Say: topic** - a talking point of about twenty seconds, built the same
  way as an answer.

A question LPio could not answer is added to the golden set
(docs/QA-ANSWERS.md), so the gap is measured and filled.

## Intake: `/pm` with pasted text

1. Run `pm_context(null)` and match the paste to a project by its people
   and subject. If none matches, propose a new project.
2. Store the paste verbatim in `work_documents`, kind `discussion`, tagged
   `pm` and `private`, and write an `about` link from it to the project.
3. Close the actions it resolves, each with a status and a resolution that
   cites the document. Add the actions it creates, each with a kind, who,
   `do_on` or `due_on`, and a draft where a reply is owed. Update the
   project's next step and status.
4. Apply the roadmap boundary above: link the project to the roadmap rows
   it touches, and if the update implies product or development work, say
   so as a suggestion. Change the roadmap only on the owner's word.
5. Report one line per change, each with its undo, then the new counts from
   `pm_desk_counts()`'s shape (via `pm_context(null)`).

## Brief: `/pm` with no arguments

From `pm_context(null)`: today's and overdue actions batched by kind, each
with its draft, so a run of emails goes out together; the waiting list
with chase dates; the projects with no next action.

## Hygiene

- Every open project has exactly one next action, or is `waiting` or
  `parked` with the reason in `next_step`.
- A waiting action carries a chase date in `do_on`.
- Every action for the owner raised in any session (an email, a Teams
  chat, a meeting, a deadline, something to produce) is a `pm_actions`
  row, not only a line in chat. This is the one home for that rule.

## Rhythm

- Daily: `/pm`.
- Weekly, on Friday: walk every open project, close what is finished,
  re-date what slipped, and chase the waiting list.
- Monthly: a strategy pass - which projects still earn a place, and which
  belong on the roadmap instead.
