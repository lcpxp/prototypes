# Current state

Updated: 2026-12-16 (ADO back to this morning; the stories move at Friday's close)

## In progress
London approved and applied 15 Dec (decision note be669823); the sprint plan
was re-mapped the same day (note e557a25f), 27-01 capacity 12. Nothing was
built in 26-25 or 26-26: the test environment is still being built.
Azure DevOps, 16 Dec: three runs, the last (ado-restore, 12:28 UTC) put
everything back as it was that morning. 26-25 holds its 11 Committed stories,
26-26 its own 4 (none committed), 27-01 one; 27-04 and 27-05 now exist.
LPio matches. The 26-25 close records are written (summary, no
recalibration, snapshot); its stories move once, at the 26-26 close.
Contract model (16 Dec) written into the Contract builder workstream and the
inbound API's bucket rescope; undo in the note tagged contract-model.
KPI portal: nine rows live since 2 Dec; row 1 reads Late from 19 Dec unless
refreshed. v1.4 lives only in another session; the refresh adds PUT by id.

## Next steps
1. Fri 18 Dec, 26-26 close: show the owner the move plan first (26-25's 11
   and 26-26's unfinished stories to 27-01 and 27-02 as placed 15 Dec; the
   two pre-screening stories to the backlog), one script, then /sprint-close.
2. KPI v1.5 straight after that close: read first, plan per row, one
   confirm, PUT the nine rows by id, receipt (PM action ab792e28).
3. /sprint-stories 27-02 with the owner before 23 Dec: seven items have no
   stories, and EIT go-live is unsized.
4. London alignment written 16 Dec (note a82a77b9, undo inside): take in the
   17 Dec session's changes; nine proposed links await the owner's confirmation.

## Blocked on the owner
- v1.4 (attach kpi-run-sheet.html or approve the export); Christmas
  availability (27-01 at 12 points).
- Production secret and restart for the payment integration (82d79a95).

## Open decisions
- Contract builder: improve or rebuild contracting (call after the page).
- Public sector tiers (65/30/10%): which scheme programme, if any?
- Contract item 1d895119: may we issue without our standard terms? (Legal)
- A partner's buy-rate floor per product is untested (2cbdb124).
