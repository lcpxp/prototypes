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
inbound auth by per-partner API key, item closed. KPI import ready to run
now: scratch/kpi-run-sheet.html (creates first, then deletes; 9 tests).

## Next steps
1. Done 2 Dec: Azure DevOps moves applied and checked, mirrored in LPio,
   27-02/27-03 listed. Send Dimitar's note (drafted 1 Dec).
2. Until the close, 26-26 (38 of 24) and 27-01 (27 of 17) read over.
3. Owner runs the KPI run sheet (2 Dec) and returns the backups and the
   receipt; then the three repeatability additions (doc home, LPio fields,
   tools/kpi/), and the rows refreshed at each close.
4. Leadership update (drafted 1 Dec), sent once the KPI rows are live.
5. Owner away Thu 3 to Mon 7 Dec: Dimitar moves unfinished work to 26-26.
   Close on Tue 8 Dec: read-back, recalibrate, the slide (pricing after PS).

## Blocked on the owner
- DaoPay: production needs the new secret and a restart via Tsvetan
  (82d79a95); confirm it is done.
- PDF cover's three decisions; MATCH screening report mockup; price sheet
  percentage lines story; DaoPay approval clause; per-MCC addenda;
  Supabase leaked-password protection; tag v0.1.0.

## Open decisions
- Keep the `LPio` tag and link-back on pushed items (the re-run key)?
- #326006's link back names the check item; match it by id at the close.
