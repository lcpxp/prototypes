# Current state

Updated: 2026-12-18 (26-26 close: plan moves back one sprint, approved by the owner)

## In progress
26-26 close, approved 18 Dec (PM action 671a95c6). Nothing was delivered in
26-25 or 26-26: the test environment is still being built. The whole plan
moves back one sprint. Azure DevOps first: scratch/ado-close.js reads 26-25,
26-26 and 27-01, moves 8 stories to 27-02 and 6 to 27-03 (Committed back to
New), the 2 pre-screening stories to the backlog, runs the setup check and
reads back 26-25 to 27-03. 27-01 (Christmas, 12 points) keeps no build
stories by the owner's choice; the 27-02 stories are its pull-forward list.
This skips 27-01, a deliberate exception to DEVOPS.md step 8.
KPI portal: scratch/kpi-refresh-v16.js (LPio f9363d37) moves every date one
sprint later; rows 1-3 stay In Progress. Run it today: row 1 reads Late
from 19 Dec otherwise. It does not depend on the Azure DevOps run.

## Next steps
1. When ado-close-<date>.json is uploaded: check every move landed, then
   apply the LPio shift (every live allocation +1 slot, retired with a
   resolution; 1fcf5861 confirmed in 27-04), the end-of-sprint summary
   (kind sprint: delivered none, eight planning items slipped one sprint,
   no progress claimed), a decision note with the undo and the step 8
   exception, no recalibration (zero reflects the environment, as at the
   26-25 close), and select sprint_plan_snapshot('26-26 close').
2. Then v_sprint_plan_load and v_sprint_plan_checks (estimate fixes: 27-05 on).
3. 27-03 stories by the 27-02 mid-sprint review, Fri 8 Jan (2fde8084).
4. London alignment (note a82a77b9): nine proposed links await the owner.

## Blocked on the owner
- Run ado-close.js and upload its file; run kpi-refresh-v16.js and upload
  its backup and receipt.
- Production secret and restart for the payment integration (82d79a95).

## Open decisions
- Contract builder: improve or rebuild contracting (call after the page).
- Public sector tiers (65/30/10%): which scheme programme, if any?
- Contract item 1d895119: may we issue without our standard terms? (Legal)
- A partner's buy-rate floor per product is untested (2cbdb124).
