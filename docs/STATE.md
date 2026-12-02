# Current state

Updated: 2026-12-02 (go-live review done; scripts ready; slide at the close)

## In progress
Developer started 16 Nov, fully unblocked 1 Dec (368be786); sprint 26-25
commits 11 stories (19 points), none moved in week one. Owner, 1 Dec: a
middle order (EIT below the DaoPay pair and the modal fix, all 11 kept);
pre-screening (#326005-6) and PFAC (#326007-8) to 26-26; hidden
characters (#325999) and Inbound API MVP1 to 27-01 at the earliest; the
plan from 26-26 slides on about a sprint, from board images first; KPI
rows the owner ticks are deleted after a backup. Owner away 8-9 Dec,
may miss planning on 7 Dec (45037133). Scripts in scratch/ado/.
Go-live review of 2 Dec (scratch/review.html): plan approved, slide applied
at the close; eight KPI rows, UK / EU, team Turing, no Salv request yet;
inbound auth by per-partner API key, item closed. KPI script
scratch/kpi/import.js mock-tested (six cases).

## Next steps
1. Owner runs 3-check.js, 1-move.js, 2-sprints.js, 3-check.js and returns
   the files; LPio mirrors the moves (be365ced rule 6), lists 27-02/27-03.
2. Note to Dimitar (drafted 1 Dec), sent once the moves are in.
3. After the close: refresh import.js rows from LPio, owner runs it (run 1
   read-only, run 2 deletes the ticked rows and creates eight); then the
   three repeatability additions (doc home, LPio fields, tools/kpi/).
4. Leadership update (drafted 1 Dec), sent once the KPI rows are live.
5. Close 26-25 Fri 4 Dec: read-back, /sprint-close, recalibrate
   (618cc096), then write the approved slide; Ripper told January.

## Blocked on the owner
- DaoPay: production needs the new secret and a restart via Tsvetan
  (82d79a95); confirm it is done.
- PDF cover's three decisions; MATCH screening report mockup; price sheet
  percentage lines story; DaoPay approval clause; per-MCC addenda;
  Supabase leaked-password protection; tag v0.1.0.

## Open decisions
- Keep the `LPio` tag and link-back on pushed items (the re-run key)?
- #326006's link back names the check item; match it by id at the close.
