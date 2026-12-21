# Current state

Updated: 2026-12-21 (contracting overhaul spec under way; KPI on hold)

## In progress
Contracting overhaul spec: the owner's own roadmap item (vision and
R1-R14 in document f8d636fc; workstream b1c92fb1 marked owner-driven;
action 66cb51fd, replacing ba35ee41). Three inputs are running: the code
deep-dive in the private counts session, best-practice research, and a
digest of what LPio already holds (scratchpad contracts/). The spec is
written from all three, then the workstream is updated from it.
27-01 is running: 12 stories, 21 points (7 Committed, 10 points; 5 New
stretch, 11 points); Azure DevOps matches LPio story for story.
KPI portal is on hold until the new year (ab792e28, 4 Jan) so it stays
aligned with the Head of Product's roadmap; v1.7 is built, not run.

## Next steps
1. Write the spec when the three inputs are back; owner reviews it.
2. Dimitar's answer on the dev environment and his days (550c591c): if
   the environment is not ready, re-set the 27-01 promise.
3. 27-02 stories for seven items before 4 Jan (2fde8084), then /ado-push.
4. Size 27-04: 17 unsized items, Cardaq and the catalogue among them.
5. 4 Jan: KPI rows re-checked against the Head of Product's roadmap; the
   next version adds Cardaq and Contract layer rows (v1.7 cannot create).
6. London alignment (note a82a77b9): proposed links await the owner.

## Blocked on the owner
- Send Dimitar's message; send Desislava's (82bc4ee1).
- Re-point both dashboard burndown widgets (pinned to Sprint 25-26).
- Production secret and restart for the payment integration (82d79a95).

## Open decisions
- Fee-order fix e240efd4: fold into the catalogue (recommended) or build.
- Public sector tiers (65/30/10%): which scheme programme, if any?
- Contract item 1d895119: may we issue without our standard terms? (Legal)
- A partner's buy-rate floor per product is untested (2cbdb124).
