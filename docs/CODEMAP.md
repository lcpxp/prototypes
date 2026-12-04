# Code map

GENERATED FILE - do not edit by hand. Regenerate with `npm run map`.

Where to start: **docs/NAVIGATION.md** answers "I want to change X".
This file answers "where is it".

## Public surface

Everything one file can call in another. A surface in
`assets/js/pages/<module>/` is named for its directory, so
`App.appReviewRender` lives under `app-review/`.

| Surface | Defined in |
|---|---|
| `App.access` | assets/js/core/guard.js:104 (+3 more) |
| `App.accessReady` | assets/js/core/guard.js:103 |
| `App.appReview` | assets/js/pages/app-review/model.js:224 |
| `App.appReviewDetail` | assets/js/pages/app-review/detail.js:175 |
| `App.appReviewFindings` | assets/js/pages/app-review/findings.js:138 |
| `App.appReviewRender` | assets/js/pages/app-review/render.js:281 |
| `App.backlogExport` | assets/js/pages/backlog/export.js:80 |
| `App.backlogView` | assets/js/pages/backlog/backlog.js:388 |
| `App.blocks` | assets/js/core/blocks.js:104 (+4 more) |
| `App.canAccess` | assets/js/core/guard.js:96 |
| `App.copyText` | assets/js/core/ui.js:51 |
| `App.csvFromRows` | assets/js/core/ui.js:95 |
| `App.dashboardAreas` | assets/js/pages/dashboard/dashboard.js:130 |
| `App.dashboardCards` | assets/js/pages/dashboard/cards.js:25 (+9 more) |
| `App.dashboardLede` | assets/js/pages/dashboard/dashboard.js:138 |
| `App.dashboardPmDesk` | assets/js/pages/dashboard/pm-desk.js:51 |
| `App.dashboardStrip` | assets/js/pages/dashboard/strip.js:53 (+4 more) |
| `App.db` | assets/js/core/supabase.js:31 (+2 more) |
| `App.deepLinkScroll` | assets/js/core/ui.js:182 |
| `App.departmentLabel` | assets/js/core/registry.js:365 |
| `App.detail` | assets/js/core/detail.js:37 (+5 more) |
| `App.download` | assets/js/core/ui.js:75 (+3 more) |
| `App.drawer` | assets/js/core/drawer.js:35 |
| `App.escape` | assets/js/core/ui.js:17 |
| `App.euAcquirerAdminTool` | assets/js/core/console-tools.js:313<br>assets/js/core/console-tools.js:314 |
| `App.flashLabel` | assets/js/core/ui.js:44 (+2 more) |
| `App.futurePrototypesTable` | assets/js/pages/gallery.js:18 |
| `App.glossary` | assets/js/pages/glossary/glossary.js:15 (+3 more) |
| `App.ideasView` | assets/js/pages/ideas/render.js:37 (+7 more) |
| `App.itemHref` | assets/js/core/registry.js:286 |
| `App.lazyDetail` | assets/js/pages/shared/lazy-detail.js:46 |
| `App.linkHref` | assets/js/core/registry.js:339 |
| `App.links` | assets/js/core/links.js:28 (+5 more) |
| `App.methodBadge` | assets/js/core/ui.js:27 |
| `App.moduleHref` | assets/js/core/registry.js:276<br>tests/unit/platform/knowledge.test.js:159 |
| `App.notice` | assets/js/core/ui.js:65 |
| `App.onAuthed` | assets/js/core/guard.js:133 (+3 more) |
| `App.onThemeChange` | assets/js/core/ui.js:372 |
| `App.partnerSetupTool` | assets/js/core/console-tools.js:350<br>assets/js/core/console-tools.js:351 |
| `App.pciInterstitial` | assets/js/pages/pci/interstitial.js:21 |
| `App.pciIxopay` | assets/js/pages/pci/ixopay.js:130 |
| `App.platformCards` | assets/js/pages/platform/cards.js:201 |
| `App.platformKnowledge` | assets/js/pages/platform/knowledge.js:240 |
| `App.platformViews` | assets/js/pages/platform/views.js:314 |
| `App.portalReview` | assets/js/pages/portal-review/model.js:43 (+12 more) |
| `App.portalReviewRender` | assets/js/pages/portal-review/render.js:72 (+5 more) |
| `App.referenceRender` | assets/js/pages/reference/render.js:273 |
| `App.referenceTopics` | assets/js/pages/reference/topics.js:43 |
| `App.registry` | assets/js/core/registry.js:21 |
| `App.requireAuth` | assets/js/core/guard.js:31 |
| `App.roadmapDetail` | assets/js/pages/roadmap/detail-export.js:227 (+5 more) |
| `App.roadmapDetailBrief` | assets/js/pages/roadmap/detail-brief.js:235 |
| `App.roadmapDetailProse` | assets/js/pages/roadmap/detail-prose.js:244 |
| `App.roadmapDetailValues` | assets/js/pages/roadmap/detail-values.js:229 |
| `App.roadmapDrawer` | assets/js/pages/roadmap/drawer.js:19 |
| `App.roadmapExport` | assets/js/pages/roadmap/export.js:99 |
| `App.roadmapPrefs` | assets/js/pages/roadmap/prefs.js:52 |
| `App.roadmapSprintCards` | assets/js/pages/roadmap/views-sprint-cards.js:258 |
| `App.roadmapSprintHide` | assets/js/pages/roadmap/views-sprint-hide.js:76 |
| `App.roadmapSprintMvp` | assets/js/pages/roadmap/views-sprint-mvp.js:83 |
| `App.roadmapView` | assets/js/pages/roadmap/views-breakdown.js:58 (+9 more) |
| `App.roadmapViewsShared` | assets/js/pages/roadmap/views.js:405 |
| `App.root` | assets/js/core/guard.js:29 (+7 more) |
| `App.search` | assets/js/core/search.js:347 |
| `App.sendTool` | assets/js/core/console-tools.js:233<br>assets/js/core/console-tools.js:234 |
| `App.session` | assets/js/core/guard.js:39 |
| `App.sprints` | assets/js/core/sprints.js:103 |
| `App.statusBadge` | assets/js/core/ui.js:35 |
| `App.store` | assets/js/core/ui.js:138 |
| `App.theme` | assets/js/core/theme.js:65 |
| `App.tools` | assets/js/core/tools.js:63 (+6 more) |
| `App.usersView` | assets/js/pages/users.js:203 |
| `App.workItemsData` | assets/js/pages/shared/work-items-data.js:229 (+3 more) |

## Files by area

### assets/js/core/

Shared runtime. Loaded on every protected page in the order set by assets/js/core/includes.json.

| File | Lines | Purpose |
|---|---:|---|
| auth.js | 54 | auth.js - Login page logic for index.html. |
| blocks.js | 139 | blocks.js - The typed-block renderer, in one place. |
| config.example.js | 18 | config.example.js - OPTIONAL local override. |
| console-tools.js | 377 | console-tools.js - The nav's console-snippet tools: Acquirer send (App.sendTool), EU Acquirer admin (App.euAcquirerAdminTool) and High risk partner setup (App.partnerSetupTool). |
| detail.js | 142 | detail.js - The completeness contract for rendering a row. |
| drawer.js | 112 | drawer.js - A shared slide-over dialog surface. |
| guard.js | 168 | guard.js - Blocks unauthenticated access to protected pages and enforces per-module access. |
| includes.json | 113 | The core script include order, in one place. Every protected page loads these in this sequence; tests/checks/structure.test.js enforces it, and CLAUDE.md and docs/ARCHITECTURE.md cite this file rather than restating it. It was stated in three places before, and all three were stale: none of them mentioned links.js, detail.js, blocks.js, drawer.js, sprints.js or send-tool.js, and the gate checked five of the fourteen. |
| links.js | 168 | links.js - The typed knowledge graph, resolved for rendering. |
| registry.js | 372 | registry.js - Single source of truth for the hub's modules, the Supabase tables they read, and role names. |
| search.js | 356 | search.js - Global header search (App.search). |
| sprints.js | 115 | sprints.js - The sprint + date engine (App.sprints). |
| supabase.js | 36 | supabase.js - Initialises the Supabase client as App.db. |
| theme.js | 84 | theme.js - Light/dark theme control. |
| tools.js | 217 | tools.js - The nav's outbound links to external tools, rendered as icon buttons beside the theme switch. |
| ui.js | 399 | ui.js - Shared UI: top navigation, HTML escaping, badges, copy, downloads and the guarded localStorage helper (App.store). |

### assets/js/pages/

Page modules, one directory per module, mirroring modules/. A file here attaches App.<camelCase(directory)>...

| File | Lines | Purpose |
|---|---:|---|
| app-review/board.js | 233 | app-review/board.js - The triage board page for modules/app-review/wave.html: state, fetching, wiring and the filter interactions. |
| app-review/detail.js | 207 | app-review/detail.js - The drawer body for one application. |
| app-review/findings.js | 145 | app-review/findings.js - The cross-record half of the review model: duplicates, the partner-blocker rollup, and the findings that fire when a record's own state disagrees with its evidence. |
| app-review/model.js | 240 | app-review/model.js - What the board derives from a single row: its group, its age, its state marker, what it is waiting on, and the orderings built from those. |
| app-review/render.js | 292 | app-review/render.js - The board's HTML builders. |
| app-review/waves.js | 163 | app-review/waves.js - The wave list for modules/app-review/index.html, plus the standing watch list above it. |
| backlog/backlog.js | 393 | backlog/backlog.js - The master work list for modules/backlog/. |
| backlog/export.js | 87 | backlog/export.js - The backlog's CSV export: the column order, the flat record builder and the wiring. |
| dashboard/cards.js | 242 | dashboard/cards.js - The dashboard's four card sections: API reference, reviews, knowledge and tools (docs/plan/50-DASHBOARD.md). |
| dashboard/dashboard.js | 315 | dashboard/dashboard.js - Fetches and orchestrates the landing page (docs/plan/50-DASHBOARD.md). |
| dashboard/pm-desk.js | 91 | dashboard/pm-desk.js - The owner's PM desk, as counts only. |
| dashboard/strip.js | 131 | dashboard/strip.js - The now/next strip, the dashboard's headline (docs/plan/50-DASHBOARD.md). |
| eu-acquirer/app.js | 281 | eu-acquirer/app.js - The application summary page in the EU Acquirer replica: composition, state and behaviour. |
| eu-acquirer/data.js | 251 | eu-acquirer/data.js - Fixture data and the role switch for the EU Acquirer EU onboarding replica (modules/prototypes/eu-acquirer/). |
| eu-acquirer/list.js | 114 | eu-acquirer/list.js - The Applications list in the EU Acquirer replica. |
| eu-acquirer/sections.js | 238 | eu-acquirer/sections.js - The markup for each section of the application summary page, in the portal's own order. |
| eu-acquirer/shell.js | 96 | eu-acquirer/shell.js - Shared chrome for the EU Acquirer replica pages: the black portal header, the navigation sider, and the role switch that flips between the Acquirer and EU Acquirer views of the same page. |
| eu-acquirer/sim.js | 169 | eu-acquirer/sim.js - The simulation layer for the EU Acquirer replica: the toast stack, the email prompt, and the stepped progress modal that stands in for e-signature and the automated handoff. |
| gallery.js | 115 | gallery.js - Prototype registry for modules/prototypes/. |
| glossary/glossary.js | 170 | glossary/glossary.js - The Glossary page, modules/glossary/. |
| ideas/ideas.js | 71 | ideas/ideas.js - modules/prototypes/ideas.html. |
| ideas/render.js | 177 | ideas/render.js - The prototype ideas board's builders (App.ideasView). |
| integrations.js | 126 | integrations.js - Integration overview for modules/integrations/. |
| pci/interstitial.js | 144 | pci/interstitial.js - The PCI compliance "checkout interstitial" for the Acquirer replica. |
| pci/ixopay.js | 132 | pci/ixopay.js - In-page mock of the IXOPAY vendor client and its webhook/event bus for the PCI prototype. |
| pci/portal.js | 302 | pci/portal.js - The Acquirer Partner Portal replica: the "Merchant Prescreen & Quote" wizard. |
| pci/reports.js | 54 | pci/reports.js - Compliance reporting view for the PCI prototype, rendered from the IXOPAY mock's getReport(): portfolio totals, compliance status breakdown, webhooks outstanding, and the chases / follow-ups IXOPAY has performed. |
| platform/cards.js | 212 | platform/cards.js - One capability, as a card (App.platformCards). |
| platform/knowledge.js | 250 | platform/knowledge.js - The parts of the platform knowledge base the capability catalogue alone cannot show (App.platformKnowledge). |
| platform/platform.js | 312 | platform/platform.js - The shell of the platform knowledge page: what it fetches, which view is showing, and the filter and disclosure wiring over it. |
| platform/views.js | 330 | platform/views.js - The three top-level views of the platform page (App.platformViews), the sidebar index and the filter toolbar. |
| portal-review/board.js | 142 | portal-review/board.js - modules/portal-review/wave.html. |
| portal-review/model.js | 208 | portal-review/model.js - Every derivation the portal review board needs, as pure functions (App.portalReview). |
| portal-review/render.js | 249 | portal-review/render.js - The portal review board's HTML builders (App.portalReviewRender). |
| portal-review/triage.js | 108 | portal-review/triage.js - modules/portal-review/triage.html. |
| portal-review/waves.js | 129 | portal-review/waves.js - modules/portal-review/index.html. |
| reference/reference.js | 315 | reference/reference.js - The reference viewer ("swagger") for modules/reference/. |
| reference/render.js | 288 | reference/render.js - Pure HTML builders for the reference viewer. |
| reference/topics.js | 48 | reference/topics.js - Pure HTML builders for api_topics rows: the narrative sections of a spec (overview, conventions, runbooks, accepted values, gap registers). |
| roadmap/detail-brief.js | 241 | roadmap/detail-brief.js - "Where it stands": the current state of a piece of planned work, at the top of its drawer. |
| roadmap/detail-export.js | 232 | roadmap/detail-export.js - The AI-optimised JSON and the flat CSV exports for the roadmap (App.roadmapDetail.toKpiItem / toKpiRoadmap / toCsvRoadmap). |
| roadmap/detail-prose.js | 257 | roadmap/detail-prose.js - The drawer's late-arriving sections: an item's written detail, its user stories and acceptance criteria, and the notes recorded against it. |
| roadmap/detail-values.js | 269 | roadmap/detail-values.js - Formatting and derivation for the roadmap item drawer and both of its exports (App.roadmapDetailValues). |
| roadmap/detail.js | 471 | roadmap/detail.js - Pure builders for the roadmap item drawer and the AI-optimised JSON export (App.roadmapDetail). |
| roadmap/drawer.js | 109 | roadmap/drawer.js - The item detail drawer surface for the roadmap home: open/close, the ?item=<id> deep-link URL sync, and in-drawer navigation (a related-item link or a nested step row swaps the drawer to that item). |
| roadmap/export.js | 101 | roadmap/export.js - The roadmap home's export dropdown wiring and the small download helpers it shares with the detail drawer (App.roadmapExport). |
| roadmap/prefs.js | 106 | roadmap/prefs.js - The roadmap board's remembered view state (App.roadmapPrefs): which level and layout, and the eight view-only preferences that are NOT part of the shareable hash. |
| roadmap/roadmap.js | 475 | roadmap/roadmap.js - The roadmap home for modules/roadmap/. |
| roadmap/views-breakdown.js | 60 | roadmap/views-breakdown.js - The Detailed breakdown for the roadmap home: the Category -> Area -> item drill-down shown under the Work Items and Backlog levels when Detailed is on. |
| roadmap/views-cascade.js | 241 | roadmap/views-cascade.js - The Cascade layout for the roadmap home: the same work as stacked stage bands (Now/Next/Later, plus Parked for Backlog). |
| roadmap/views-exec.js | 102 | roadmap/views-exec.js - The Executive (Categories) board for the roadmap home: a department-first rollup of active work - each department, the categories it owns and their item counts, expanding to item rows when Detailed is on. |
| roadmap/views-sprint-cards.js | 270 | roadmap/views-sprint-cards.js - What each workstream buys, as the cards that sit below the sprint board. |
| roadmap/views-sprint-hide.js | 78 | roadmap/views-sprint-hide.js - Hide mode on the Sprint Roadmap: the view state that lets a reader drop rows from the board they are looking at. |
| roadmap/views-sprint-mvp.js | 85 | roadmap/views-sprint-mvp.js - The MVP marking on the Sprint Roadmap: which sprints of a workstream deliver its MVP, and which of its items make that MVP up. |
| roadmap/views-sprint.js | 540 | roadmap/views-sprint.js - The Sprint Roadmap: the same Now work the product board bands by horizon, placed instead against sprints. |
| roadmap/views-timeline.js | 294 | roadmap/views-timeline.js - The Timeline layout for the roadmap home: the continuous Delivered\|Now\|Next\|Later\|Parked axis where a bar SPANS the columns it runs across. |
| roadmap/views.js | 433 | roadmap/views.js - Pure HTML builders for the roadmap home (modules/roadmap/). |
| shared/lazy-detail.js | 111 | shared/lazy-detail.js - Fetching a row's heavy fields when the detail surface opens, instead of carrying them for every row on page load. |
| shared/proto-svg.js | 125 | shared/proto-svg.js - Inline SVG diagram viewer for a prototype overview page. |
| shared/work-items-data.js | 240 | shared/work-items-data.js - The reads over work_items and work_notes that the list pages deliberately no longer carry. |
| sprints/sprints.js | 369 | sprints/sprints.js - The Sprint Roadmap page shell. |
| users.js | 218 | users.js - User and access management for modules/users/. |

### assets/snippets/

Console snippets and prompts the nav's console tools fetch on first open and show byte for byte. Never loaded as page scripts.

| File | Lines | Purpose |
|---|---:|---|
| partner-setup-prompt.txt | 23 |  |
| partner-setup.js | 152 | High risk partner set-up - paste into the partner portal's browser console while the new partner's dashboard is open (address contains /app/<partnerId>/). |

### assets/css/

Stylesheets, loaded as a fixed stack: tokens, base, layout, components, pages, then page sheets. Every value comes from tokens.css.

| File | Lines | Purpose |
|---|---:|---|
| app-review-detail.css | 112 | app-review-detail.css - The application review detail drawer: the slide-over surface and the blocks inside it (findings, mail trail, confirmation state, record metadata). |
| app-review.css | 378 | app-review.css - The application review board and wave list. |
| base.css | 111 | base.css - Reset, typography and global element styles. |
| components.css | 587 | components.css - Reusable interface components: cards, forms, buttons, notices, tables, badges and toggles. |
| console-tool.css | 71 | console-tool.css - The modal shared by the nav's console-snippet tools (send-tool.js and eu-acquirer-admin-tool.js): a wide dialog with a header bar, a scrolling code block per snippet and a collapsed details section. |
| dashboard.css | 250 | dashboard.css - The rebuilt landing page (docs/plan/50-DASHBOARD.md). |
| glossary.css | 66 | glossary.css - The Glossary page, modules/glossary/. |
| ideas.css | 92 | ideas.css - The prototype ideas board and the gallery strip that points at it (docs/plan/70-PROTOTYPE-IDEAS.md). |
| layout.css | 411 | layout.css - Navigation, page scaffold and grids. |
| login.css | 70 | login.css - Sign-in page only. |
| pages.css | 227 | pages.css - The reference viewer ("swagger") page. |
| platform.css | 283 | platform.css - The platform knowledge page (modules/platform/). |
| portal-review.css | 269 | portal-review.css - The portal review board (docs/PORTAL-REVIEW.md). |
| prototype.css | 88 | prototype.css - Shared styles for a prototype's LPIO-framed overview page: the meta row, sections, step sequence, backlog list and the diagram figure. |
| ps-euacquirer.css | 212 | ps-euacquirer.css - The EU Acquirer EU onboarding replica layered on the Acquirer |
| ps-pci.css | 124 | ps-pci.css - The PCI feature layered on the Acquirer replica: the wizard |
| ps-sim.css | 191 | ps-sim.css - The simulation layer for the EU Acquirer replica: the toast stack, the modal shell used by the email prompt and the stepped progress runs, and the spinner/tick each step cycles through. |
| ps.css | 218 | ps.css - Acquirer Partner Portal replica shell for the PCI prototype (modules/prototypes/pci/demo.html). |
| roadmap-detail.css | 500 | roadmap-detail.css - Coarse progress bars, the expanded Executive child lists, and the right-hand item detail drawer. |
| roadmap-exec.css | 88 | roadmap-exec.css - The Executive board: the department-first rollup on the roadmap page. |
| roadmap-themes.css | 30 | roadmap-themes.css - The theme accent map: one rule per roadmap_categories.key, each setting the accent and soft tint that a lane label, card border, dot or rail reads. |
| roadmap-views.css | 559 | roadmap-views.css - The roadmap home's level views (Executive theme rollup, Team, Backlog) in Timeline and Cascade layouts, plus the level switcher. |
| roadmap.css | 364 | roadmap.css - The roadmap board (modules/roadmap/). |
| skeleton.css | 57 | skeleton.css - The loading placeholder for a region whose content arrives after first paint. |
| sprint-cards.css | 342 | sprint-cards.css - What each workstream buys, as the cards below the sprint board. |
| sprints.css | 549 | sprints.css - The Sprint Roadmap BOARD, and only that. |
| tokens.css | 463 | tokens.css - Design tokens for the LPIO hub. |

### modules/

One folder per module, named for its registry key. Pages are shells; the logic is in assets/js/pages/.

| File | Lines | Purpose |
|---|---:|---|
| app-review/index.html | 69 | Application review - LPIO |
| app-review/wave.html | 94 | Wave - Application review - LPIO |
| backlog/index.html | 93 | Backlog - LPIO |
| glossary/index.html | 59 | Glossary - LPIO |
| integrations/index.html | 58 | Integrations - LPIO |
| platform/index.html | 59 | Platform - LPIO |
| portal-review/index.html | 79 | Portal review - LPIO |
| portal-review/triage.html | 52 | Triage - Portal review - LPIO |
| portal-review/wave.html | 61 | Wave - Portal review - LPIO |
| prototypes/eu-acquirer/application.html | 46 | Application summary - Acquirer replica - LPIO |
| prototypes/eu-acquirer/applications.html | 45 | Applications - Acquirer replica - LPIO |
| prototypes/eu-acquirer/eu-acquirer-flow.svg | 171 |  |
| prototypes/eu-acquirer/index.html | 250 | EU Acquirer user role - EU merchant onboarding - LPIO |
| prototypes/gdpr/index.html | 44 | GDPR compliance prototype - LPIO |
| prototypes/ideas.html | 54 | Prototype ideas - LPIO |
| prototypes/index.html | 59 | Prototypes - LPIO |
| prototypes/pci/dashboard.html | 62 | Dashboard - Acquirer replica - LPIO |
| prototypes/pci/demo.html | 82 | Merchant Prescreen and Quote - Acquirer replica - LPIO |
| prototypes/pci/index.html | 151 | PCI compliance prototype - LPIO |
| prototypes/pci/pci-workflow.svg | 62 |  |
| prototypes/pci/reports.html | 72 | Compliance reporting - Acquirer replica - LPIO |
| prototypes/website-screening/index.html | 45 | Website screening prototype - LPIO |
| reference/index.html | 71 | API reference - LPIO |
| roadmap/index.html | 138 | Roadmap - LPIO |
| sprints/index.html | 115 | Sprint roadmap - LPIO |
| users/index.html | 51 | Users - LPIO |

### supabase/migrations/

Applied migrations. Immutable once run - never edited, never reflowed.

| File | Lines | Purpose |
|---|---:|---|
| 20260713000000_module_access_and_function_hardening.sql | 93 | ---------------------------------------------------------------- Applied to the live project on 2026-07-13 via the Supabase MCP migration runner. |
| 20260713100000_api_spec_families.sql | 11 | Group api_specs rows into distinct reference sites. |
| 20260713110000_integrations.sql | 43 | Integrations overview: one row per third-party service connected to Launchpad. |
| 20260713120000_roadmap.sql | 135 | Roadmap skeleton. |
| 20260713130000_work_areas_and_backlog.sql | 187 | Work areas, backlog and intake framework (see docs/WORKFLOW.md). |
| 20260713140000_performance_rls_and_indexes.sql | 197 | ------------------------------------------------------------------ |
| 20260713150000_profiles_update_recursion_fix.sql | 28 | The profiles update policy compared role against a subselect on profiles itself, which re-enters the table's own RLS policies and recurses. |
| 20260714000000_api_reference_detail.sql | 34 | Reference detail columns so comprehensive API material lives |
| 20260714100000_api_reference_structure.sql | 119 | Generic reference structure so any comprehensive API guide fits the standard viewer without new code or schema per source: api_tags per-spec tag catalogue. |
| 20260715000000_roadmap_board_categories_presentation.sql | 60 | ------------------------------------------------------------------ |
| 20260715120000_platform_product_knowledge.sql | 86 | ---------------------------------------------------------------- 20260715120000_platform_product_knowledge.sql The Platform product-knowledge domain: the durable, queryable description of what Launchpad is and does today. |
| 20260716000000_roadmap_audience_and_area_theme.sql | 35 | ---------------------------------------------------------------- 20260716000000_roadmap_audience_and_area_theme.sql Roadmap refinement: the two-level taxonomy and the audience axis. |
| 20260716120000_roadmap_spans_and_backlog_horizons.sql | 25 | ------------------------------------------------------------------ |
| 20260716140000_unify_work_items.sql | 195 | ------------------------------------------------------------------ |
| 20260717000000_pxp_roadmap_fields.sql | 120 | ------------------------------------------------------------------ |
| 20260717120000_work_item_department.sql | 25 | ------------------------------------------------------------------ |
| 20260718120000_work_item_parent.sql | 36 | ---------------------------------------------------------------- 20260718120000_work_item_parent.sql Add an optional parent_id to work_items so a coarse item can break into ordered sub-steps that are themselves first-class work items (e.g. |
| 20260720000000_workstreams_and_visibility.sql | 98 | ---------------------------------------------------------------- 20260720000000_workstreams_and_visibility.sql Name the high-level layer and give it a shareholder-clean projection. |
| 20260720130000_category_department_and_fix_relates.sql | 74 | ---------------------------------------------------------------- 20260720130000_category_department_and_fix_relates.sql Two additive columns that finalise the work model (see docs/ROADMAP-PLAYBOOK.md and docs/DESIGN.md): 1. |
| 20260722000000_future_prototypes.sql | 68 | ------------------------------------------------------------- future_prototypes: a pre-draft shortlist of prototype ideas held for future reference. |
| 20260722153355_restore_roadmap_current_security_invoker.sql | 14 | ---------------------------------------------------------------- RECONSTRUCTED 2026-08-09 from supabase_migrations.schema_migrations. |
| 20260722153511_roadmap_current_canonical_column_order.sql | 43 | ---------------------------------------------------------------- RECONSTRUCTED 2026-08-09 from supabase_migrations.schema_migrations. |
| 20260722160000_work_item_associated_departments.sql | 68 | ---------------------------------------------------------------- 20260722160000_work_item_associated_departments.sql Business area associations for work_items. |
| 20260722170000_roadmap_move_workstream_cascade.sql | 65 | ------------------------------------------------------------------ |
| 20260722190000_work_item_deliverable_level.sql | 23 | Deliverables: a third presentation level for work_items. |
| 20260724142347_add_context_tables_domain_terms_journey_stages.sql | 90 | ---------------------------------------------------------------- RECONSTRUCTED 2026-08-09 from supabase_migrations.schema_migrations. |
| 20260727210907_add_assignee_to_work_items.sql | 39 | ---------------------------------------------------------------- RECONSTRUCTED 2026-08-09 from supabase_migrations.schema_migrations. |
| 20260728094808_roadmap_find_idf_weighting.sql | 18 | ---------------------------------------------------------------- Ledger placeholder. |
| 20260728120000_roadmap_searchable_and_find.sql | 190 | Contextualisation read surface: roadmap_searchable + roadmap_find. |
| 20260730120000_app_review.sql | 334 | ------------------------------------------------------------- App Review: waves of merchant application triage. |
| 20260809120000_schema_catchup_and_delete_guard.sql | 64 | ---------------------------------------------------------------- Bring a fresh project to the state the live one is already in, and close one long-standing hazard. |
| 20260809130647_knowledge_links_typed_vocabulary.sql | 340 | ---------------------------------------------------------------- Applied 2026-08-09 as knowledge_links_typed_vocabulary. |
| 20260809131500_backfill_relates_to_id_into_knowledge_links.sql | 25 | ---------------------------------------------------------------- Applied 2026-08-09. |
| 20260809132000_roadmap_searchable_links.sql | 50 | ---------------------------------------------------------------- Applied 2026-08-09. |
| 20260809132500_knowledge_graph_symmetric_both_ends.sql | 34 | ---------------------------------------------------------------- Applied 2026-08-09. |
| 20260809132501_roadmap_find_prune_stoplist.sql | 145 | ---------------------------------------------------------------- Applied 2026-08-09. |
| 20260809132701_product_capability_knowledge_kinds.sql | 15 | ---------------------------------------------------------------- Applied 2026-08-09. |
| 20260809133000_drop_relates_to_id.sql | 44 | ---------------------------------------------------------------- Applied 2026-08-09. |
| 20260809133500_roadmap_find_returns_links.sql | 206 | ---------------------------------------------------------------- Applied 2026-08-09. |
| 20260810215935_work_items_historic_at_latch.sql | 15 | Delivered work splits into two columns on the board: Completed (a rolling freshness window) and Historic. |
| 20260810220039_rename_historic_at_to_previously_completed_at.sql | 13 | The board's delivered columns are "Recently completed" and "Previously completed". |
| 20260811220737_portal_links.sql | 51 | ---------------------------------------------------------------- portal_links: outbound tool links rendered as icon buttons in the top nav. |
| 20260813223937_dashboard_summary.sql | 126 | ---------------------------------------------------------------- The dashboard rebuild (docs/plan/50-DASHBOARD.md). |
| 20260813230545_portal_review.sql | 285 | ---------------------------------------------------------------- Portal review (docs/plan/60-PORTAL-REVIEW.md). |
| 20260813233000_dashboard_summary_portal_waves.sql | 132 | The dashboard's Reviews section now covers both reviews. |
| 20260813234500_prototype_ideas.sql | 73 | Prototype ideas and plans (docs/plan/70-PROTOTYPE-IDEAS.md). |
| 20260816112327_work_items_board_view.sql | 35 | ---------------------------------------------------------------- work_items_board: every work_items column except details. |
| 20260816114710_work_item_embeddings.sql | 72 | ---------------------------------------------------------------- The semantic channel's store. |
| 20260816114803_pg_net_for_embeddings.sql | 6 | Kept as history: pg_net was enabled here and dropped again three migrations later, once measurement showed it cannot be awaited inside a transaction. |
| 20260816114921_embed_functions.sql | 137 | ---------------------------------------------------------------- The embedding plumbing: Postgres calls the `embed` Edge Function, waits for the answer and stores the vectors itself. |
| 20260816115026_embed_over_synchronous_http.sql | 68 | ---------------------------------------------------------------- Correction, made on measurement rather than reasoning: pg_net cannot be awaited. |
| 20260816115048_embed_text_window.sql | 21 | gte-small has a 512-token context and truncates past it, so sending a 9KB write-up buys nothing except edge-worker memory - and a batch of sixteen untrimmed items failed outright with WORKER_RESOURCE_LIMIT (HTTP 546). |
| 20260816115506_roadmap_find_semantic_channel.sql | 163 | ---------------------------------------------------------------- The semantic channel, blended into roadmap_find. |
| 20260816115826_embed_batch_of_four.sql | 104 | Two corrections found while writing the schema file, applied so the repo and the database say the same thing. |
| 20260830214715_pin_search_path_on_remaining_functions.sql | 77 | ---------------------------------------------------------------- pin_search_path_on_remaining_functions Sixteen of the eighteen functions in supabase/schema/ already set search_path = public, as do all three in policies.sql. |
| 20260830215036_revoke_execute_on_embed_functions.sql | 24 | ------------------------------------------------------------------ |
| 20260901160012_work_items_business_benefit_and_audiences.sql | 60 | Business benefit as a first-class, queryable field, with the granular audience tier beneath it and the route to market beside it. |
| 20260901160444_work_items_board_carries_benefit_columns.sql | 27 | A view freezes its columns at creation, so the seven benefit and audience columns added by the previous migration do not appear in work_items_board on their own. |
| 20260907180228_platform_knowledge_axes.sql | 93 | ---------------------------------------------------------------- Applied 2026-09-07. |
| 20260907180300_platform_as_of_from_created.sql | 24 | ---------------------------------------------------------------- Applied 2026-09-07. |
| 20260907180336_platform_context_functions.sql | 14 | ---------------------------------------------------------------- Applied 2026-09-07. |
| 20260907184036_platform_gaps_delivered_only.sql | 19 | ---------------------------------------------------------------- Applied 2026-09-07. |
| 20260907193920_integration_estate_capabilities_and_notes.sql | 66 | ---------------------------------------------------------------- Applied 2026-09-07. |
| 20260907194119_fix_integration_estate_view_fanout.sql | 44 | ---------------------------------------------------------------- Applied 2026-09-07. |
| 20260907194138_integration_views_security_invoker.sql | 20 | ---------------------------------------------------------------- Applied 2026-09-07. |
| 20260915164810_sprints_calendar.sql | 35 | ---------------------------------------------------------------- Applied 2026-09-15. |
| 20260915164839_sprint_plan_and_allocation.sql | 122 | ---------------------------------------------------------------- Applied 2026-09-15. |
| 20260915164849_work_item_metrics.sql | 42 | ---------------------------------------------------------------- Applied 2026-09-15. |
| 20260915164908_sprint_tables_policies.sql | 37 | ---------------------------------------------------------------- Applied 2026-09-15. |
| 20260915164926_sprint_functions_revoke_execute.sql | 16 | ---------------------------------------------------------------- Applied 2026-09-15. |
| 20260915165028_sprint_plan_views.sql | 112 | ---------------------------------------------------------------- Applied 2026-09-15. |
| 20260915165055_sprint_plan_readable_by_roadmap_members.sql | 22 | ---------------------------------------------------------------- Applied 2026-09-15. |
| 20260915180000_metric_rollup_attributes_workstream_metrics.sql | 31 | ---------------------------------------------------------------- Applied 2026-09-15. |
| 20260916105118_sprint_load_counts_exclusive_builds_against_capacity.sql | 36 | Capacity is SUBSTANTIAL BUILDS running at once, not items per sprint. |
| 20260916121500_sprint_plan_streams_carries_summary_and_audience_value.sql | 35 | The stakeholder cards below the sprint board are a DISCUSSION surface, not a paragraph to read: a short statement of what the thing is, then who stops doing what, then the prose for whoever wants it. |
| 20260921080014_work_items_scope_and_scale_notes.sql | 63 | Two readings the Sprint Roadmap could not carry before: what SHAPE a piece of work is, and which ceiling it lifts. |
| 20260921105313_work_items_board_carries_scope_and_scale_notes.sql | 28 | A view freezes its column list at creation, so the two columns added |
| 20260921150444_sprint_plan_streams_carries_associated_departments.sql | 40 | The cards can name the OWNING function but not the ones that merely have a claim on the work, because the view carried `department` and not `associated_departments`. |
| 20261001090000_work_items_user_stories.sql | 89 | User stories and acceptance criteria, held on the work item they describe, so Now work carries its own delivery detail and the drawer can show it. |
| 20261001100000_sprint_intake_and_placement.sql | 140 | Work joins and leaves the Sprint Roadmap by itself. |
| 20261001110000_sprint_order_sync_and_checks.sql | 255 | The Now column follows the sprint, and the plan says what it still needs. |
| 20261001120000_sprint_story_pack.sql | 236 | The stories leave as text someone can paste. |
| 20261022112559_work_items_now_ends_by_next.sql | 15 | A Now row ends by Next at the latest (the owner's rule, 22 Oct 2026). |
| 20261110100000_sprint_points_and_technical_notes.sql | 169 | Capacity in story points, estimates on stories, technical notes on items. |
| 20261110110000_sprint_story_fields_and_pack.sql | 275 | The one story renderer (sprint_story_fields) and the text pack rebuilt on it, with the Azure DevOps mapping of 10 Nov 2026: a category is an Epic, a workstream a Feature, a story a backlog item. |
| 20261110120000_screenshots_register.sql | 62 | The screenshot register and its private bucket. |
| 20261110130000_ado_profile_and_push_payload.sql | 293 | The Azure DevOps target (ado_profile), the rendering, the push payload and the receipt write-back. |
| 20261110140000_sprint_checks_and_ledger.sql | 271 | The readiness checks rebuilt with the hand-off checks, and the sprint ledger. |
| 20261111090000_sprint_story_purpose_override.sql | 25 | A story may carry its own purpose, as it may its own scope: where it does, that is the Purpose its backlog item gets, ahead of the first sentence of the item's benefit. |
| 20261117090000_restricted_accounts.sql | 82 | Restricted accounts (2026-11-17). |
| 20261117100000_restricted_accounts_explicit_denials.sql | 34 | Restricted accounts: explicit denials as well (2026-11-17). |
| 20261117120000_glossary_module.sql | 53 | ------------------------------------------------------------- Glossary module (17 Nov 2026). |
| 20261117140000_context_completeness_checks.sql | 300 | ------------------------------------------------------------- Context completeness checks on the plan (17 Nov 2026). |
| 20261117160000_planned_spec_status.sql | 14 | ------------------------------------------------------------- A spec can be 'planned' (17 Nov 2026). |
| 20261117170000_sprint_plan_snapshot.sql | 43 | ------------------------------------------------------------- Snapshots of the Sprint Roadmap (17 Nov 2026): one dated document per snapshot, so how the plan moved can be read back later. |
| 20261118100000_decisions_and_delivery_order.sql | 432 | Decisions surface on the stories they gate, dependencies outside development say who holds them, and the push follows delivery order. |
| 20261118160000_push_through_sprint_and_preview.sql | 161 | The push can stop at a sprint, and can be previewed before the owner confirms. |
| 20261118200000_bug_repro_steps_lead_with_the_fault.sql | 159 | A bug's repro steps open with what happens. |
| 20261118210000_bug_notes_in_repro_steps.sql | 169 | A bug is written the way the team's bugs already are: title, criteria and effort as fields, everything else in the repro steps. |
| 20261118220000_notes_dated_by_plan_snapshot.sql | 168 | Technical notes that carry no snapshot date of their own are dated by the plan's code snapshot, the code they were checked against, rather than printed as "undated". |
| 20261118230000_ado_carries_development_only.sql | 126 | Azure DevOps carries the development only. |
| 20261118231000_ado_carries_development_only_payload.sql | 165 | The payload half of ado_carries_development_only (applied as its own migration): no clarifications, no dependency on work outside development. |
| 20261119100000_stories_shape_and_parts.sql | 88 | Several user stories in one backlog item (owner, 19 Nov 2026), part 1 of 6. |
| 20261119100100_story_fields_read_parts.sql | 130 | Several user stories in one backlog item (owner, 19 Nov 2026), part 2 of 6. |
| 20261119100200_story_pack_and_description.sql | 179 | Several user stories in one backlog item (owner, 19 Nov 2026), part 3 of 6. |
| 20261119100300_payload_builder_and_correction.sql | 213 | Several user stories in one backlog item (owner, 19 Nov 2026), part 4 of 6. |
| 20261119100400_receipt_records_corrections.sql | 67 | Several user stories in one backlog item (owner, 19 Nov 2026), part 5 of 6. |
| 20261119100500_checks_count_criteria_per_story.sql | 327 | Several user stories in one backlog item (owner, 19 Nov 2026), part 6 of 6. |
| 20261125120000_sprint_plan_items_mvp.sql | 49 | ---------------------------------------------------------------- 20261125120000_sprint_plan_items_mvp.sql v_sprint_plan_items gains is_mvp: an item tagged 'mvp' is part of its workstream's MVP. |
| 20261201120000_pm_desk.sql | 363 | ---------------------------------------------------------------- 20261201120000_pm_desk.sql The owner's PM desk (docs/PM-DESK.md): * portal_owner and is_owner(): the owner as data, narrower than is_admin(). |

### supabase/schema/

Schema, one file per domain, run in lexical order.

| File | Lines | Purpose |
|---|---:|---|
| 00_core.sql | 122 | ---------------------------------------------------------------- 00_core.sql - Users, access grants and shared plumbing. |
| 10_reference.sql | 148 | ---------------------------------------------------------------- 10_reference.sql - The API reference domain: specs, endpoints, tag catalogue and narrative topics. |
| 20_portal.sql | 325 | ---------------------------------------------------------------- 20_portal.sql - Portal content domains: the integrations overview, the prototype gallery registry and the nav's outbound tool links. |
| 30_work.sql | 546 | ---------------------------------------------------------------- 30_work.sql - The working-record domain: shared area taxonomy, roadmap/backlog work items, intake and notes (see docs/WORKFLOW.md). |
| 31_roadmap_search.sql | 289 | Roadmap search: the contextualisation read surface. |
| 32_roadmap_board.sql | 166 | ---------------------------------------------------------------- 32_roadmap_board.sql - The roadmap's read-and-operate surface: the human-readable board view and the one operation that moves a whole workstream. |
| 33_links.sql | 361 | ---------------------------------------------------------------- 33_links.sql - The knowledge graph: typed, dated, owner-confirmed links between anything the system knows. |
| 34_embeddings.sql | 240 | ---------------------------------------------------------------- 34_embeddings.sql - The semantic channel's store and its plumbing. |
| 35_sprints.sql | 395 | ---------------------------------------------------------------- 35_sprints.sql - The Sprint Roadmap: the sprint calendar, the plan anchor and the per-item allocation. |
| 36_value.sql | 120 | ---------------------------------------------------------------- 36_value.sql - work_item_metrics: the countable half of business value. |
| 37_sprint_delivery.sql | 383 | ------------------------------------------------------------------ |
| 38_sprint_handoff.sql | 387 | ------------------------------------------------------------------ |
| 39_ado_push.sql | 450 | ------------------------------------------------------------------ |
| 39_sprint_checks.sql | 389 | ---------------------------------------------------------------- 39_sprint_checks.sql - What is read before and after a sprint: what the Sprint Roadmap still needs, finding by finding, and the ledger of what each sprint held and delivered. |
| 40_platform.sql | 105 | ---------------------------------------------------------------- 40_platform.sql - Platform product-knowledge domain. |
| 41_platform_context.sql | 273 | ---------------------------------------------------------------- 41_platform_context.sql - The retrieval surface for platform knowledge: everything the system knows about one area, in one call. |
| 45_context.sql | 67 | ---------------------------------------------------------------- 45_context.sql - Platform context that is neither a capability nor roadmap work: the terminology glossary and the canonical onboarding lifecycle. |
| 50_review.sql | 317 | ---------------------------------------------------------------- 50_review.sql - Application review: waves of merchant application triage against LP records (see docs/APP-REVIEW.md). |
| 51_review_guards.sql | 104 | ---------------------------------------------------------------- 51_review_guards.sql - The application-review guards, split out of 50_review.sql when that file reached its size-budget exception. |
| 52_portal_review.sql | 249 | ------------------------------------------------------------------ |
| 55_screenshots.sql | 69 | ---------------------------------------------------------------- 55_screenshots.sql - The screenshot register: every image LPio holds of a LaunchPad screen, where it came from and what it shows. |
| 60_pm_desk.sql | 303 | ------------------------------------------------------------------ |
| 90_dashboard.sql | 176 | ---------------------------------------------------------------- 90_dashboard.sql - Cross-domain functions. |

### supabase/

Policies, seed data, Edge Functions, and the generated snapshot the drift gate reads.

| File | Lines | Purpose |
|---|---:|---|
| functions/embed/index.ts | 61 |  |
| knowledge-coverage.json | 129 |  |
| policies.sql | 698 | ---------------------------------------------------------------- policies.sql - Row Level Security. |
| reference-coverage.json | 80 |  |
| schema-snapshot.json | 2014 |  |
| seed.sql | 514 | ---------------------------------------------------------------- seed.sql - OPTIONAL sample data. |

### tests/checks/

Repo-wide gates. These encode the CLAUDE.md rules as executable checks, so they hold when prose is forgotten.

| File | Lines | Purpose |
|---|---:|---|
| db-style-contract.test.js | 118 | tests/checks/db-style-contract.test.js - The database names styles. |
| knowledge-drift.test.js | 142 | tests/checks/knowledge-drift.test.js - Keeps what the system was told from quietly decaying. |
| knowledge-links.test.js | 143 | tests/checks/knowledge-links.test.js - The link vocabulary gate. |
| links.test.js | 160 | tests/checks/links.test.js - Internal references resolve. |
| one-home.test.js | 159 | tests/checks/one-home.test.js - One concept, one home. |
| perf.test.js | 274 | tests/checks/perf.test.js - Performance gates. |
| pm-desk.test.js | 184 | tests/checks/pm-desk.test.js - The owner's PM desk stays private. |
| reference-drift.test.js | 191 | tests/checks/reference-drift.test.js - Keeps the API reference from drifting further from the code it documents. |
| render-coverage.test.js | 425 | tests/checks/render-coverage.test.js - Nothing stored-but-invisible. |
| roadmap-intake.test.js | 102 | tests/checks/roadmap-intake.test.js - Contextualisation gates. |
| schema-drift.test.js | 197 | tests/checks/schema-drift.test.js - The repo must describe the database. |
| security.test.js | 239 | tests/checks/security.test.js - Security gates. |
| size.test.js | 126 | tests/checks/size.test.js - File size budgets. |
| sprint-contract.test.js | 157 | tests/checks/sprint-contract.test.js - The Sprint Roadmap's view reads a set of column names. |
| sprint-stories.test.js | 155 | tests/checks/sprint-stories.test.js - The sprint hand-off, held as claims about the command and the SQL rather than about any data. |
| structure.test.js | 319 | tests/checks/structure.test.js - Page structure gates. |
| style.test.js | 89 | tests/checks/style.test.js - Design-system gates. |
| surface.test.js | 128 | tests/checks/surface.test.js - The refactor safety net. |

### tests/unit/

Behaviour benchmarks, mirroring assets/js/pages/.

| File | Lines | Purpose |
|---|---:|---|
| ado-check.test.js | 177 | tests/unit/ado-check.test.js - Benchmarks for tools/ado/check.js, driven against a mocked Azure DevOps. |
| ado-correct.test.js | 128 | tests/unit/ado-correct.test.js - Benchmarks for tools/ado/correct.js, driven against a mocked Azure DevOps. |
| ado-engine.test.js | 314 | tests/unit/ado-engine.test.js - Benchmarks for tools/ado/engine.js, driven against a mocked Azure DevOps. |
| ado-sprints.test.js | 210 | tests/unit/ado-sprints.test.js - Benchmarks for tools/ado/sprints.js, driven against a mocked Azure DevOps. |
| ado-survey.test.js | 93 | tests/unit/ado-survey.test.js - Benchmarks for tools/ado/survey.js, driven against a mocked Azure DevOps. |
| app-review/detail.test.js | 130 | tests/unit/app-review/detail.test.js - The application drawer's Record block, on the completeness contract (docs/plan/40-SURFACING.md). |
| app-review/findings.test.js | 136 | tests/unit/app-review/findings.test.js - Benchmarks for the |
| app-review/model.test.js | 318 | tests/unit/app-review/model.test.js - Benchmarks for the application review derivations (App.appReview in appreview-model.js), loaded in a Node vm. |
| backlog/detail.test.js | 131 | tests/unit/backlog/detail.test.js - The backlog's two modals, both on the completeness contract (docs/plan/40-SURFACING.md). |
| backlog/export.test.js | 155 | tests/unit/backlog/export.test.js - The backlog CSV export (App.backlogExport), split out of backlog.js with the builder. |
| blocks.test.js | 123 | tests/unit/blocks.test.js - The typed-block renderer. |
| call-extract.test.js | 156 | tests/unit/call-extract.test.js - Benchmarks for the call-site extractor (scripts/extract-calls.js), inventory C of docs/plan/20-API-REFERENCE.md. |
| console-tools.test.js | 89 | tests/unit/console-tools.test.js - Benchmarks for the High risk partner setup tool in assets/js/core/console-tools.js. |
| coverage-reconcile.test.js | 278 | tests/unit/coverage-reconcile.test.js - Benchmarks for the coverage arithmetic in scripts/gen-coverage.js. |
| dashboard/access.test.js | 51 | tests/unit/dashboard/access.test.js - The dashboard names only what its viewer can open. |
| dashboard/cards.test.js | 278 | tests/unit/dashboard/cards.test.js - The dashboard's four card sections (docs/plan/50-DASHBOARD.md). |
| dashboard/pm-desk.test.js | 66 | tests/unit/dashboard/pm-desk.test.js - The PM desk strip renders counts and nothing else, and nothing at all without counts. |
| dashboard/strip.test.js | 164 | tests/unit/dashboard/strip.test.js - The dashboard's headline strip (docs/plan/50-DASHBOARD.md). |
| detail.test.js | 199 | tests/unit/detail.test.js - The completeness contract. |
| eu-acquirer/role.test.js | 207 | tests/unit/eu-acquirer/role.test.js - Benchmarks for the EU Acquirer scoped role (assets/js/pages/eu-acquirer/data.js and eu-acquirer-app.js). |
| gallery-future.test.js | 91 | tests/unit/gallery-future.test.js - Benchmarks for the prototype gallery's ideas strip (App.futurePrototypesTable in assets/js/pages/gallery.js, which now delegates to App.ideasView). |
| glossary.test.js | 65 | tests/unit/glossary.test.js - The Glossary page, modules/glossary/. |
| ideas/render.test.js | 166 | tests/unit/ideas/render.test.js - The prototype ideas board (docs/plan/70-PROTOTYPE-IDEAS.md). |
| links.test.js | 203 | tests/unit/links.test.js - The typed knowledge graph, resolved. |
| pci/ixopay.test.js | 81 | tests/unit/pci/ixopay.test.js - Benchmarks for the PCI prototype's mock IXOPAY client (assets/js/pages/pci/ixopay.js). |
| platform/knowledge.test.js | 190 | tests/unit/platform/knowledge.test.js - The stores the capability catalogue could not show. |
| platform/render.test.js | 191 | tests/unit/platform/render.test.js - Benchmarks for one capability as a card (App.platformCards in assets/js/pages/platform/cards.js). |
| platform/views.test.js | 216 | tests/unit/platform/views.test.js - The three top-level views (App.platformViews in assets/js/pages/platform/views.js). |
| portal-review/model.test.js | 286 | tests/unit/portal-review/model.test.js - The portal review board's model and its renderer (docs/plan/60-PORTAL-REVIEW.md). |
| reference/render.test.js | 212 | tests/unit/reference/render.test.js - Benchmarks for the reference viewer's HTML builders (assets/js/pages/reference/render.js). |
| registry.test.js | 92 | tests/unit/registry.test.js - Benchmarks for the module registry, the single source of truth for navigation, dashboard cards and access-control keys. |
| render-fallbacks.test.js | 163 | tests/unit/render-fallbacks.test.js - Two renderers that handled the values they were written for and quietly mishandled the rest. |
| roadmap/child-order.test.js | 102 | tests/unit/roadmap/child-order.test.js - Benchmarks for how a workstream's nested work items stack and colour. |
| roadmap/detail-brief.test.js | 244 | tests/unit/roadmap/detail-brief.test.js - Benchmarks for "Where it |
| roadmap/detail-delivery.test.js | 116 | tests/unit/roadmap/detail-delivery.test.js - Benchmarks for the owner's delivery detail: the drawer's estimate, technical notes and images (App.roadmapDetailProse.deliveryHtml) and the sprint page's points line (App.roadmapView.sprintLoad). |
| roadmap/detail-export.test.js | 230 | tests/unit/roadmap/detail-export.test.js - Benchmarks for the AI-optimised JSON export and the CSV builders (toKpiItem, toKpiRoadmap, toCsvRoadmap, csvFromRows). |
| roadmap/detail-prose.test.js | 171 | tests/unit/roadmap/detail-prose.test.js - Benchmarks for the drawer's late-arriving sections (App.roadmapDetailProse): the written detail and the notes. |
| roadmap/detail.test.js | 551 | tests/unit/roadmap/detail.test.js - Benchmarks for the item detail drawer (App.roadmapDetail.drawerHtml). |
| roadmap/export.test.js | 124 | tests/unit/roadmap/export.test.js - The roadmap's export dropdown wiring (App.roadmapExport.wire). |
| roadmap/run-on.test.js | 192 | tests/unit/roadmap/run-on.test.js - The run-on into Next |
| roadmap/views-custom.test.js | 258 | tests/unit/roadmap/views-custom.test.js - Benchmarks for the roadmap |
| roadmap/views-exec.test.js | 49 | tests/unit/roadmap/views-exec.test.js - Benchmarks for the Executive (Categories) board, split from roadmap-views.test.js per its size-budget exit plan. |
| roadmap/views-sprint-cards.test.js | 365 | tests/unit/roadmap/views-sprint-cards.test.js - Benchmarks for the workstream cards below the Sprint Roadmap (App.roadmapSprintCards), rendered into both boards by sprintStreams and sprintItems alike. |
| roadmap/views-sprint-mvp.test.js | 133 | tests/unit/roadmap/views-sprint-mvp.test.js - Benchmarks for the MVP marking on the Sprint Roadmap (assets/js/pages/roadmap/ views-sprint-mvp.js, drawn by views-sprint.js). |
| roadmap/views-sprint.test.js | 449 | tests/unit/roadmap/views-sprint.test.js - Benchmarks for the Sprint Roadmap BOARD (App.roadmapView.sprintStreams / sprintItems): the axis, the spans, the external marking and hide mode. |
| roadmap/views.test.js | 502 | tests/unit/roadmap/views.test.js - Benchmarks for the roadmap home's pure builders (App.roadmapView in roadmap-views.js + the exec board in roadmap-views-exec.js + the cascade half in roadmap-views-cascade.js). |
| route-extract.test.js | 108 | tests/unit/route-extract.test.js - Benchmarks for the route extractor (scripts/extract-routes.js), inventory A of docs/plan/20-API-REFERENCE.md. |
| search.test.js | 259 | tests/unit/search.test.js - Benchmarks for assets/js/core/search.js. |
| shared/lazy-detail.test.js | 184 | tests/unit/shared/lazy-detail.test.js - The lazy detail loader (docs/plan/80-LOAD-SPEED.md). |
| shared/work-items-data.test.js | 266 | tests/unit/shared/work-items-data.test.js - The reads that replace what the list pages stopped carrying (docs/plan/80-LOAD-SPEED.md). |
| sprints-drawer.test.js | 107 | tests/unit/sprints-drawer.test.js - The sprint page opens the ROADMAP's drawer. |
| sprints-table.test.js | 113 | tests/unit/sprints-table.test.js - The drift gate between the sprint ENGINE and the sprint TABLE. |
| sprints.test.js | 81 | tests/unit/sprints.test.js - Benchmarks for the sprint engine (App.sprints in assets/js/core/sprints.js). |
| tools-warm.test.js | 184 | tests/unit/tools-warm.test.js - Benchmarks for the Splunk warm-up in assets/js/core/tools.js: the front door opened before the search so the deep link lands on results rather than the tool's error page. |
| tools.test.js | 224 | tests/unit/tools.test.js - Benchmarks for assets/js/core/tools.js. |
| ui.test.js | 130 | tests/unit/ui.test.js - Benchmarks for assets/js/core/ui.js. |

### tests/

Shared fixtures and the budgets the gates read.

| File | Lines | Purpose |
|---|---:|---|
| fixtures/controllers/ComposedController.cs | 22 |  |
| fixtures/controllers/NamedSlotsController.cs | 17 |  |
| fixtures/controllers/NotAController.cs | 10 |  |
| fixtures/controllers/RetiredController.cs | 18 |  |
| fixtures/controllers/TokenController.cs | 16 |  |
| fixtures/controllers/UnversionedWidgetsController.cs | 18 |  |
| fixtures/services/api-base.token.ts | 24 |  |
| fixtures/services/bases.service.ts | 61 |  |
| fixtures/services/shapes.service.ts | 112 |  |
| knowledge-budget.json | 52 | Declared allowances for knowledge decay, enforced by tests/checks/knowledge-drift.test.js against the generated supabase/knowledge-coverage.json. Same ratchet idiom as tests/reference-budget.json: each number is a CEILING, not a target, and a session that fixes rows lowers it in the same commit. The gates that came before this one check structure - that a vocabulary is documented, that a stored value renders, that the reference matches the code. This one checks CONTENT: whether what the system was told is still anchored, sourced and reachable. Four figures are already at 0 and are the interesting ones, because they are the promise being kept: every glossary term has a definition and a source, every journey stage has a source, every source document has a digest, and no finding claims a promotion with nothing behind it. Those must not rise. The rest are the honest backlog, and docs/HANDOVER-CONTEXT.md is the session that closes them. |
| lib/repo.js | 33 | tests/lib/repo.js - Shared helpers for the benchmark suite. |
| lib/roadmap.js | 94 | tests/lib/roadmap.js - Shared loader and dataset for the roadmap view benchmarks (roadmap-views.test.js, roadmap-views-custom.test.js). |
| page-weight-budget.json | 114 | Per-page ceilings on local CSS+JS: the number of requests and their total uncompressed bytes. Seeded from the measured weight on 2026-08-29 with ~15% headroom, so a page cannot quietly double. This is a ratchet, not a target - lowering a ceiling after real work is welcome; raising one means saying why in the commit. The site has no build step, so these are the bytes a visitor actually fetches. |
| reference-budget.json | 28 | Declared allowances for API reference drift, enforced by tests/checks/reference-drift.test.js against the generated supabase/reference-coverage.json. Each number is a CEILING, not a target: a session that fixes rows lowers the ceiling in the same commit, and the ceiling can never rise without the owner agreeing to it in the commit message. This is the size-budget.json idiom applied to content: the gate cannot be turned on at zero because the work has not been done yet, but it can stop things getting worse from the day it lands. |
| size-budget.json | 117 | Line budgets per file type, enforced by tests/checks/size.test.js. soft = a warning that a split is due; hard = a failure, split before extending. Line count is only a PROXY for what actually degrades a reader, which is one concept stated in two places saying slightly different things - and that is enforced directly by the one-home gate. Where the two disagree, the one-home gate wins: a longer single file beats the same rule restated in three shorter ones. |
| surface-baseline.json | 922 | Generated baseline read by tests/checks/surface.test.js. Regenerate DELIBERATELY with `npm run surface` when a surface or an include genuinely changes, and read the diff: the point of this file is that such a change is a reviewable line, not a silent side effect. |

### scripts/

Generators: the codemap, the schema snapshot, coverage, knowledge, the audit.

| File | Lines | Purpose |
|---|---:|---|
| audit.js | 222 | scripts/audit.js - One-screen repo health report. |
| extract-calls.js | 336 | scripts/extract-calls.js - Reads a LP front-end checkout and emits the routes it actually calls: one entry per this.http.<verb> call site, with the URL expression resolved to a route key. |
| extract-routes.js | 165 | scripts/extract-routes.js - Reads a LP API checkout and emits its route inventory as JSON: one entry per [Http*] action attribute, composed onto its controller [Route], with the version resolved. |
| gen-codemap.js | 209 | scripts/gen-codemap.js - Generates docs/CODEMAP.md and llms.txt. |
| gen-coverage.js | 387 | scripts/gen-coverage.js - Generates supabase/reference-coverage.json, the repo's committed account of how far the API reference matches the code it documents. |
| gen-knowledge.js | 237 | scripts/gen-knowledge.js - Generates supabase/knowledge-coverage.json, the repo's committed account of whether what the system was told is still anchored, sourced and reachable. |
| gen-snapshot.js | 148 | scripts/gen-snapshot.js - Generates supabase/schema-snapshot.json, |
| gen-surface.js | 84 | scripts/gen-surface.js - Regenerates tests/surface-baseline.json. |

### docs/plan/

Workstream records. Each keeps the account of where its plan was wrong, which is the part a later wave needs.

| File | Lines | Purpose |
|---|---:|---|
| 00-PROGRAMME.md | 300 | Alignment programme |
| 10-CODE-REVIEW.md | 272 | Reviewing the LP codebase How to work through the two supplied repositories so that what comes out is usable as fact rather than as impression. |
| 20-API-REFERENCE.md | 176 | Aligning API reference 2.0 with the code *Closed 2026-08-14. |
| 30-KNOWLEDGE.md | 320 | Writing verified findings into the system |
| 40-SURFACING.md | 339 | Nothing buried, anywhere in the portal The system stores more than it shows. |
| 50-DASHBOARD.md | 278 | Rebuilding the dashboard *BUILT 2026-08-13.** What follows is the plan as written, with corrections where the build found the figures or the shape wrong. |
| 60-PORTAL-REVIEW.md | 339 | Portal review, as a feature *BUILT 2026-08-13.** Schema, area map, pages, protocol and command all landed. |
| 70-PROTOTYPE-IDEAS.md | 237 | Prototype ideas and plans *BUILT 2026-08-13.** Schema, board, gallery strip, protocol and command all landed. |
| 80-LOAD-SPEED.md | 92 | 80 - Stop loading item detail text on first paint *Closed 2026-08-16. |
| 90-REFACTOR.md | 313 | 90 - Refactor, optimise and re-navigate The ninth workstream, opened 2026-08-27. |

### docs/sessions-archive/

Closed session history. Read-only; its references describe the repo as it was.

| File | Lines | Purpose |
|---|---:|---|
| 2026-07-log-final.md | 902 | Session log Rolling record of work on this repository. |
| 2026-07.md | 189 | Session log archive - 2026-07 (earlier entries) Older checkpoints moved out of docs/SESSIONS.md to keep it within its line budget. |
| README.md | 13 | Session archive (closed) Read-only history. |

### docs/

Architecture, security, design, and the operating protocols.

| File | Lines | Purpose |
|---|---:|---|
| APP-REVIEW.md | 258 | Application review playbook The operating manual for a review wave. |
| ARCHITECTURE.md | 373 | Architecture How the portal fits together. |
| CHANGELOG.md | 282 | Changelog All notable user-facing changes to LPIO, newest first. |
| COPILOT.md | 211 | Copilot capture protocol How a knowledge round with an external document assistant runs: choosing the gaps, writing the request, validating the answer, storing what survives. |
| DESIGN.md | 140 | Design standards The visual and writing rules for every page in this portal. |
| DEVOPS.md | 337 | Azure DevOps hand-off How ready work leaves the Sprint Roadmap for Azure DevOps, how the push is verified, and how the two stay associated afterwards. |
| ESTIMATION.md | 113 | Estimation How work on the Sprint Roadmap is sized, and what a sprint holds. |
| HANDOVER-CONTEXT.md | 188 | Context-gathering handover A prompt for a claude.ai session with the Supabase connector. |
| HARNESS.md | 171 | Verification harness and working process How every change to this repository is made, verified and recorded. |
| KNOWLEDGE-MODEL.md | 230 | The knowledge model Why the roadmap and platform knowledge are shaped the way they are. |
| NAVIGATION.md | 66 | Navigation *I want to change X - what do I read?** docs/CODEMAP.md answers *where is it*. |
| PLATFORM.md | 281 | Platform product-knowledge protocol How the durable, structured answer to "what is LP, what does it do, what is in place today" gets built and kept current. |
| PM-DESK.md | 143 | PM desk The owner's private store of product-manager projects and the actions behind them: emails to send, Teams chats to start, meetings, calls, things to produce, decisions, checks, uploads and deadlines. |
| PORTAL-REVIEW.md | 208 | Portal review playbook How a portal review wave is opened, walked, answered, verified, triaged and closed. |
| PROTOTYPE-IDEAS.md | 150 | Prototype ideas and plans How an idea for a prototype is captured, prioritised, planned and promoted. |
| ROADMAP-INTAKE.md | 458 | Roadmap intake The contextualisation protocol: how a new request is placed against what already exists before anything is written. |
| ROADMAP-PLAYBOOK.md | 306 | Roadmap playbook The operating manual for the roadmap: the model, every field, the copy-paste operations and the quick-capture recipe. |
| ROADMAP-REVIEW.md | 172 | Roadmap review The review ritual: "let's go through the roadmap", or `/roadmap`. |
| ROADMAP.md | 309 | Roadmap Future direction for the hub, plus the working guide for the roadmap board. |
| SCREENSHOTS.md | 91 | Screenshots and mockups How images of LaunchPad screens are captured, made safe, registered and attached to work. |
| SECURITY.md | 150 | Security model This repository is public. |
| SETUP.md | 54 | Setup and day-to-day use The app ships with the public Supabase config built into assets/js/core/supabase.js, so it runs and deploys with no configuration step. |
| SPRINT-DELIVERY.md | 577 | Sprint delivery |
| SPRINTS.md | 127 | Sprints and dates How the roadmap connects sprints, calendar dates, quarters and the high-level Now / Next / Later bands. |
| STATE.md | 40 | Current state Updated: 2026-12-04 (PM desk live; owner away 3-7 Dec; workshop 8-9 Dec) # In progress Developer-readiness run (developer started 16 Nov 2026; unblocked 1 Dec, note 368be786). |
| VALUE-CAPTURE.md | 216 | Business benefit: the capture manual How to fill the fields that say WHY a roadmap row exists, and how to keep them honest. |
| WORKFLOW.md | 135 | Work intake and backlog workflow How working sessions between the repo owner and Claude turn supplied material and discussion into durable, queryable records. |

### .claude/

Slash commands and the permission settings a session runs under.

| File | Lines | Purpose |
|---|---:|---|
| commands/ado-push.md | 22 | Print the Azure DevOps push - the engine and the payload with its hash - for the owner to run in the browser console |
| commands/app-review.md | 45 | Work an application review wave - extract screenshots into rows, classify, reconcile against the mail trail |
| commands/pm.md | 27 | The owner's PM desk - brief with no arguments, or take in pasted replies and updates |
| commands/portal-review.md | 49 | Work a portal review wave - walk the area map, record findings as they are made, fold in answers, triage into roadmap work |
| commands/prototype-idea.md | 43 | Capture a prototype idea in one line, or run the review pass that prioritises and plans them |
| commands/roadmap-add.md | 56 | Quick-capture or update roadmap work from a one-line request, applied straight to Supabase |
| commands/roadmap.md | 39 | Run the roadmap review ritual - a quick, clickable pass over Now/Next, promotions, new work and decisions |
| commands/sprint-close.md | 29 | Close a sprint - build the end-of-sprint summary from the read-back, apply what corroborates, recalibrate capacity, roll the plan and refresh platform knowledge |
| commands/sprint-ready.md | 33 | Get a sprint ready before it starts - checks clean, items ready, load and pull-forward list set, payload built, start-of-sprint summary written |
| commands/sprint-status.md | 19 | Answer a question about past, current or future sprints from the sprint ledger and the sprint documents |
| commands/sprint-stories.md | 78 | Prepare the Sprint Roadmap for its sprint - order and readiness checks, user stories and acceptance criteria drafted and confirmed per workstream, then the packs for Azure DevOps and the company roadmap |
| settings.json | 50 | Committed, shared permissions for a session in this repo: an allow list covering the routine commands (npm/node, read-only and write git, the search tools, a local http server, file reads and edits) and a deny list that blocks the hard rules mechanically - reading config.js or .env, force-pushing, git add -f, rm -rf. .claude/settings.local.json is per-developer and gitignored. |

### .github/

CI: the test-and-deploy workflow.

| File | Lines | Purpose |
|---|---:|---|
| workflows/deploy.yml | 53 | Deploy to GitHub Pages Every push to main runs the test suite and, if green, publishes the site to GitHub Pages for review. |

### (root)

Repository root.

| File | Lines | Purpose |
|---|---:|---|
| .githooks/pre-commit | 38 | Pre-commit gate. Fast, zero dependencies. |
| .gitignore | 24 | Local configuration containing Supabase keys. Never commit. |
| .gitmessage | 12 | <type>: <imperative summary, max 60 chars> |
| CLAUDE.md | 308 |  |
| README.md | 29 | LPIO A login-gated project hub: dashboard, API reference material and prototypes, organised as modules around a central dashboard. |
| dashboard.html | 122 | Dashboard - LPIO |
| index.html | 50 | Sign in - LPIO |
| package.json | 17 | LPIO - static shell of a login-gated project hub. Content lives in Supabase. |
| tools/ado/check.js | 393 | tools/ado/check.js - Reads how the project and the sprints around today are set up, and checks them against how we run a sprint (docs/DEVOPS.md, Every sprint, and its board rules). |
| tools/ado/correct.js | 191 | tools/ado/correct.js - Carries a change made in LPio after a push across to the work items already in Azure DevOps (docs/DEVOPS.md, Corrections). |
| tools/ado/engine.js | 575 | tools/ado/engine.js - Carries a push payload from LPio into Azure DevOps, and reads Azure DevOps back. |
| tools/ado/sprints.js | 303 | tools/ado/sprints.js - Creates the sprints the Sprint Roadmap uses in Azure DevOps and selects them for the team, so the push can file each backlog item in its sprint (docs/DEVOPS.md, Before the first push). |
| tools/ado/survey.js | 221 | tools/ado/survey.js - Reads how a project's existing work is written, |

## Conventions for agents

- Read docs/NAVIGATION.md, docs/STATE.md and CLAUDE.md before anything else.
- Jump via the file:line references above; read targeted ranges, not whole files.
- The core include order is assets/js/core/includes.json. The size budgets are
  tests/size-budget.json. Both are the one home for their numbers.
- The suite in tests/ is the definition of done.
