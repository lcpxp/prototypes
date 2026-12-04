# Current state

Updated: 2026-12-04 (PM desk live; owner away 3-7 Dec; workshop 8-9 Dec)

## In progress
Developer-readiness run (developer started 16 Nov 2026; unblocked 1 Dec,
note 368be786). Azure DevOps holds 4 Epics, 5 Features and 16 stories
(#325985 to #326009). 26-25 committed 24 Nov at 11 stories, 19 points
(36d2de2d); on 2 Dec pre-screening and the PFAC controls moved to the top of
26-26. The approved re-map slides the plan from 26-26 on by about a sprint,
MVP first; the slide is written at the LPio close of 26-25. KPI portal: nine
rows live since 2 Dec, refreshed by name at each close. Practices: CLAUDE.md
(Working with the owner), docs/DEVOPS.md (Every sprint), note 4a427177.
PM desk live 4 Dec (docs/PM-DESK.md, /pm), owner only; registers frozen
(9f437c48). /qa (docs/QA-ANSWERS.md) run 1 for the Philipp 1:1 (25254086):
20 of 26 pass; its gaps are desk actions. Rerun /qa philipp after the close.

## Next steps
1. Owner on holiday Thu 3 - Mon 7 Dec. London hospitality workshop Tue 8 -
   Wed 9 Dec: pack 855d9445; questions and logging go through /pm. The
   developer moves unfinished 26-25 items into 26-26 meanwhile.
2. Thu 10 Dec with the owner: the LPio close of 26-25 (read-back,
   recalibration), then the approved slide with its undo, then the KPI row
   refresh. Add sprints 27-02 and 27-03 in Azure DevOps.
3. Before the workshop: confirm production holds DaoPay's new client secret
   (rotated 1 Dec, note 82d79a95); submissions fail until it does.
4. 27-01 holds 25 of 17 points; 27-02 has 20 build items, 19 unsized.
   Recalibrate at /sprint-close (618cc096); `roadmap_embed_refresh(1, 3)`.
5. Sprint 2: MATCH mockup, three PDF-cover answers. Merge when owner says.

## Blocked on the owner
- PXP price sheet percentage lines story? DaoPay approval clause; per-MCC
  addenda list; re-parent the new Epics later if wanted; enable Supabase
  leaked-password protection; tag v0.1.0 at ab0e78b and push the tag.

## Open decisions
- Keep the `LPio` tag and link-back on pushed items (the re-run key)?
- Contract item 1d895119: may PXP issue without its standard terms? (Legal)
- Access PaySuite: the buy-rate floor per product is untested (2cbdb124).
