# Current state

Updated: 2026-12-21 (26-26 closed; the plan restarts in 27-01)

## In progress
26-26 is closed (summary da8e4895, snapshot 2420ca35, decision aa669245).
Azure DevOps ran 21 Dec 13:16, 15 of 15 applied, read-back matches LPio
story for story: 27-01 holds 12 stories, 21 points (7 Committed, 10
points, against 12; 5 New stretch, 11 points, spilling into 27-02);
27-02 holds the PFAC pair; pre-screening is back in the backlog.
Cardaq scoping and the line-item inventory are in 27-02; Cardaq build and
the catalogue are provisional in 27-04 (decision 055a774a).
KPI portal: scratch/kpi-refresh-v17.js is built and tested (11 of 11),
not yet run: Quick Wins, EIT and PFAC 21 Dec to 15 Jan, In Progress.

## Next steps
1. When the KPI backup and receipt are uploaded: check all nine rows.
2. KPI next version: add Cardaq and Contract layer rows (v1.7 cannot create).
3. Dimitar's answer on the dev environment and his days (550c591c): if
   the environment is not ready, re-set the 27-01 promise.
4. 27-02 stories for seven items before 4 Jan (2fde8084), then /ado-push.
5. Size 27-04: 17 unsized items, Cardaq and the catalogue among them.
6. London alignment (note a82a77b9): proposed links await the owner.

## Blocked on the owner
- Run kpi-refresh-v17.js; upload the backup and receipt.
- Re-point both dashboard burndown widgets (pinned to Sprint 25-26).
- Production secret and restart for the payment integration (82d79a95).

## Open decisions
- Fee-order fix e240efd4: fold into the catalogue (recommended) or build.
- Public sector tiers (65/30/10%): which scheme programme, if any?
- Contract item 1d895119: may we issue without our standard terms? (Legal)
- A partner's buy-rate floor per product is untested (2cbdb124).
