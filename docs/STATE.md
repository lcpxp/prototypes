# Current state

Updated: 2026-12-21 (26-26 close: the plan restarts in 27-01, owner)

## In progress
26-26 close (PM action 671a95c6, decision note aa669245). Nothing was
delivered in 26-25 or 26-26: the test environment was still being built.
The plan restarts in the current sprint, 27-01 (21 Dec to 1 Jan), replacing
the 18 Dec plan to skip it, loaded and spilling over (decision aa669245):
the whole old sprint 1 is in 27-01 (21/12: 10 committed, 11 stretch),
27-02 13/24 leaves room for the spill, 27-03 22/24; the eight 26-26
planning items slipped into 27-01. Cardaq scoping and the line-item
inventory are in 27-02; Cardaq build and the catalogue provisional in 27-04.
Azure DevOps: scratch/ado-close.js reads the 16 stories by id, puts 12 in
27-01 (7 Committed, 5 New stretch), the PFAC pair in 27-02, pre-screening
to the backlog; setup check, read-back. Simulated, safe to run twice.
KPI portal: scratch/kpi-refresh-v17.js, Quick Wins, EIT and PFAC 21 Dec to
15 Jan, In Progress. Mock tests 11 of 11.

## Next steps
1. When ado-close-<date>.json is uploaded: check every move landed, write
   the end-of-sprint summary (kind sprint: delivered none, planning items
   slipped, no progress claimed), select sprint_plan_snapshot('26-26 close').
2. KPI next version: add Cardaq and Contract layer rows (v1.7 cannot create).
3. 27-02 stories for seven items before 4 Jan (2fde8084), then /ado-push.
4. Size 27-04: 17 unsized items, Cardaq and the catalogue among them.
5. London alignment (note a82a77b9): proposed links await the owner.

## Blocked on the owner
- Run ado-close.js and kpi-refresh-v17.js; upload their files.
- Production secret and restart for the payment integration (82d79a95).

## Open decisions
- Fee-order fix e240efd4: fold into the catalogue (recommended) or build.
- Public sector tiers (65/30/10%): which scheme programme, if any?
- Contract item 1d895119: may we issue without our standard terms? (Legal)
- A partner's buy-rate floor per product is untested (2cbdb124).
