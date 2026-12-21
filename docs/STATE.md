# Current state

Updated: 2026-12-21 (Christmas handover; restart Mon 4 Jan)

## In progress
Christmas handover written: LPio document 81472cbd (tags handover,
christmas), linked from the 4 Jan action 2aacfae2. PM desk triaged: 17
superseded actions closed with undo, 43 stale ones parked for 5 Jan,
the rest dated 22 Dec to 7 Jan.
27-01 is running: 12 stories, 21 points (10 committed, 11 stretch);
Azure DevOps matches LPio.
Contracting overhaul: spec dd416c44 agreed (decisions c6fc2ac1);
editor spike 925591c4 and safety fixes 1f10d240 sit in Next.
KPI portal on hold until 4 Jan (ab792e28); v1.7 built, not run.

## Next steps
1. 4 Jan: start from 81472cbd. Dev environment answer (550c591c), then
   close 27-01 and plan 27-02 (2aacfae2): /sprint-close, /sprint-ready.
2. 4 Jan: Payment Service workshop (08960c11) - Banking Circle address
   a68597d5, possible GB country bug e11e6977, Dynamics map 46260429.
3. 4 Jan: KPI rows re-checked, then v1.7 run (ab792e28).
4. First week: Dimitar on contract technology and Cardaq (5c8fdeec);
   size the spike and the safety fixes.
5. 5 Jan: parked-action review (43). 7 Jan: dev credentials after 550c591c.
6. Before 15 Jan: size 27-03 (four items) and 27-04 (17 items).

## Blocked on the owner
- 27-02 stories confirmed (2fde8084), then /ado-push.
- EIT API users from Adam (701351ca): gates the 27-02 go-live.
- Unity identity call (5ecf0087): gates switch item 0a8c7fe8.
- DaoPay production secret check with Tsvetan (472da5be).

## Open decisions
- Fee-order fix e240efd4: fold into contract line items (recommended).
- Experian production secret: rotate (recommended, 841425f6).
- Pre-screening cost by 15 Jan: yes (recommended, 0154df9c).
- Public sector tiers; contract item 1d895119 (Legal); buy-rate floor.
