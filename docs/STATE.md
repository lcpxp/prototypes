# Current state

Updated: 2026-12-16 (London applied; contract model written; ADO run pending)

## In progress
London approved and applied 15 Dec (decision note be669823); the sprint plan
was re-mapped the same day (note e557a25f), 27-01 capacity 12. Nothing was
built in 26-25 or 26-26: the test environment is still being built.
Azure DevOps: the owner runs the move script (scratch/ado-move.js, ignored):
15 stories moved, 27-04 and 27-05 created and selected, the setup check and
four sprint read-backs saved to one run file. LPio changes only from that file.
Contract model (16 Dec) written into the Contract builder workstream and the
inbound API's bucket rescope; undo in the note tagged contract-model, seven
links proposed, the one-page source stored as a file export (exact copy).
KPI portal: nine rows live since 2 Dec; row 1 reads Late from 19 Dec unless
refreshed. v1.4 lives only in another session; the refresh adds PUT by id.

## Next steps
1. From the ADO run file: decision note (ADO matches LPio, with undo), add
   27-04 and 27-05 to ado_profile.team_sprints, confirm the ado_sprint_missing
   checks clear, then the 26-25 close records (summary, no recalibration,
   snapshot) and the 27-01 start-of-sprint summary.
2. KPI v1.5: read first, plan before and after per row, one confirm, PUT the
   nine rows by id, read back, receipt. Dates come from the sprint plan (PM
   action ab792e28). Due before Fri 18 Dec.
3. /sprint-stories 27-02 with the owner before 23 Dec: seven items have no
   stories, and EIT go-live is unsized.
4. 26-26 close on Fri 18 Dec: the owner states the planning items' outcomes.

## Blocked on the owner
- The ADO run file; v1.4 (attach kpi-run-sheet.html or approve the export).
- Christmas availability (27-01 at 12 points); KPI rows 1 and 9 dates.
- Production secret and restart for the payment integration (82d79a95).

## Open decisions
- Contract builder: improve or rebuild contracting (call after the page).
- Public sector tiers (65/30/10%): which scheme programme, if any?
- Contract item 1d895119: may we issue without our standard terms? (Legal)
- A partner's buy-rate floor per product is untested (2cbdb124).
