# Current state

Updated: 2026-12-07 (main merged; PM desk live; workshop 8-9 Dec)

## In progress
Developer started 16 Nov, fully unblocked 1 Dec (368be786). 26-25 commits 11
stories (19 points); owner, 1 Dec: pre-screening (#326005-6) and PFAC
(#326007-8) to 26-26, hidden characters (#325999) and Inbound API MVP1 to
27-01 at the earliest; the plan from 26-26 slides about a sprint (go-live
review 2 Dec, scratch/review.html). Azure DevOps moves applied and mirrored
2 Dec; scripts in scratch/ado/. KPI portal: nine rows live 2 Dec
(392a8ee1); cost reads rate not set until team Turing is set up. Owner on
holiday 3-7 Dec, London workshop 8-9 Dec (pack 855d9445). PM desk live 4 Dec
(docs/PM-DESK.md, /pm) holds every owner action; answer quality
(docs/QA-ANSWERS.md, /qa): run 1 for the Philipp 1:1 (25254086), 20 of 26.

## Next steps
1. The 26-25 close: read-back, recalibration, the slide (pricing after
   Payment Service), the KPI row refresh, then rerun /qa philipp.
2. Until the close, 26-26 (38 of 24) and 27-01 (27 of 17) read over.
3. KPI import v1.4 lives only in scratch/kpi-run-sheet.html: add its doc
   home, LPio fields and tools/kpi/ before the refresh at the close.
4. 27-02 has 20 build items, 19 unsized; recalibrate at /sprint-close
   (618cc096); `roadmap_embed_refresh(1, 3)`.

## Blocked on the owner
- DaoPay: production needs the new secret and a restart via Tsvetan
  (82d79a95); confirm it is done.
- PDF cover's three decisions; MATCH screening report mockup; price sheet
  percentage lines story; DaoPay approval clause; per-MCC addenda;
  Supabase leaked-password protection; tag v0.1.0.

## Open decisions
- 26-25 close: Tue 8 Dec (2 Dec plan) clashes with the workshop; Thu 10 Dec?
- Keep the `LPio` tag and link-back on pushed items (the re-run key)?
- #326006's link back names the check item; match it by id at the close.
- Contract item 1d895119: may PXP issue without its standard terms? (Legal)
- Access PaySuite: the buy-rate floor per product is untested (2cbdb124).
