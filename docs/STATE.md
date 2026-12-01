# Current state

Updated: 2026-12-01 (sprint 26-25 week two: moves and KPI import planned)

## In progress
Developer started 16 Nov, fully unblocked 1 Dec (368be786); sprint 26-25
commits 11 stories (19 points), none moved in week one. Owner, 1 Dec: a
middle order (EIT below the DaoPay pair and the modal fix, all 11 kept);
pre-screening (#326005-6) and PFAC (#326007-8) to 26-26; hidden
characters (#325999) and Inbound API MVP1 to 27-01 at the earliest; the
plan from 26-26 slides on about a sprint, from board images first; KPI
rows the owner ticks are deleted after a backup. Scripts: scratch/ado/
1-move.js (tested on a mock), 2-sprints.js, 3-check.js. Owner away 8-9
Dec, may miss planning on 7 Dec (45037133).

## Next steps
1. Owner runs 1-move.js, 2-sprints.js, 3-check.js and returns the check
   file; LPio mirrors the moves (be365ced rule 6) and adds 27-02 and
   27-03 to ado_profile.team_sprints.
2. Note to Dimitar (drafted 1 Dec), sent once the moves are in.
3. Re-map 26-26 onwards: board images first, then the decision with its
   undo, a snapshot and the order sync.
4. KPI batch script (scratch/kpi/, brief 49ecdef5): discovery and backup,
   tick to delete, Turing rows re-dated to the new plan; mock-tested.
5. Leadership update to the CTO and Head of Product (drafted 1 Dec).
6. Close 26-25 Fri 4 Dec: read-back, /sprint-close, recalibrate
   (618cc096). Integration method decided before 21 Dec; Ripper: January.

## Blocked on the owner
- DaoPay: production needs the new secret and a restart via Tsvetan
  (82d79a95); confirm it is done.
- PDF cover's three decisions; MATCH screening report mockup; price sheet
  percentage lines story; DaoPay approval clause; per-MCC addenda;
  Supabase leaked-password protection; tag v0.1.0.

## Open decisions
- Keep the `LPio` tag and link-back on pushed items (the re-run key)?
- #326006's link back names the check item; match it by id at the close.
