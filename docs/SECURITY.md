# Security model

This repository is public. This document defines what that means and
what keeps the portal's content private anyway.

## The boundary is the database, not the login page

Anyone can read every file in this repo, view the page source, and see
the Supabase project URL and anon key, which are committed in
assets/js/core/supabase.js. None of that is a secret:

- The anon key is designed to be shipped to browsers. On its own it
  grants only what Row Level Security policies allow, so it is
  committed on purpose and deploys with the static site.
- With RLS enabled and the policies in supabase/policies.sql applied,
  an unauthenticated holder of the anon key can read and write
  nothing. A signed-in member can read content but not change it.
  Only admins can write.

The login page is a front door for people. RLS is the lock. Never rely
on the JavaScript guard for security; it is a user-experience feature
that redirects people to sign in, and nothing more.

## What must never enter the repo

- The service_role key, under any circumstances. It bypasses RLS
  entirely. It belongs in the Supabase dashboard and nowhere else.
  The credential gate reads any committed JWT's role and fails the
  build on anything that is not the public anon key.
- assets/js/core/config.js stays gitignored. It is only an optional
  local override to point at a different project; the committed
  supabase.js already carries the public config.
- Real merchant names, live internal endpoint URLs, credentials,
  personal data, or realistic payloads containing any of these. All of
  that belongs in database rows, which RLS protects.
- Screenshots or logs that reveal any of the above.

If sensitive material is ever committed, rotating the exposed value is
mandatory; deleting the commit is not enough, because forks, clones
and caches persist.

## Rules for every new table

1. Enable RLS in the same change that creates the table.
2. Write explicit policies in supabase/policies.sql: who can select,
   who can write, always scoped to authenticated, with admin checks
   through the is_admin() function.
3. Assume a table with no policies is world-readable via the anon key,
   because with RLS off, it is.

## Application review: read-only by design

The review tables (50_review.sql) hold the most commercially sensitive
data in the portal - merchant and partner names, application ids, risk
levels and mail-trail contents. They are handled differently from every
other content table, and the difference is deliberate:

- **Select is the only policy granted.** There is no insert, update or
  delete policy for authenticated users, not even for admins, so no
  write path to this data exists from the browser at all. Every write
  happens in a Claude Code session over the service connection. Adding
  a write policy here does not just enable an edit, it moves the
  boundary of the feature - do not add one without the owner asking.
- **Screenshots are never persisted.** They carry everything sensitive
  in image form. The session extracts what it needs and lets the image
  go; review_evidence.screenshot_ref is a human-written locator, never
  a URL and never an image. There is no storage bucket, and adding one
  would need the owner's agreement first.
- **Nothing about a record reaches browser storage.** Filter state is
  held in memory for the session only.
- **App Review is kept out of global search**, so merchant names never
  surface in a nav dropdown.

Verified on the live project: as anon, all six tables return zero rows;
as a signed-in member whose app-review grant is revoked, zero rows; as
a signed-in user holding the grant, insert is refused outright and
update and delete affect no rows (RLS filters them to nothing rather
than erroring, so check the row count, not just the absence of an
error, when re-testing this).

## PM desk: unreadable from the browser

The owner's PM desk (pm_projects, pm_actions; docs/PM-DESK.md) holds who
to write to, what to say and when. It is stricter than application review:

- **No client policy at all**, and client table privileges revoked. No
  browser session reads a row, the owner's included; Claude sessions use
  the service connection. Adding a policy moves the boundary of the
  feature - do not add one without the owner asking.
- **Owner, not admin.** is_owner() is an admin whose account is the one
  portal_owner row, so a second admin would not inherit the owner's
  material. The identity is data, never in this repo.
- **Counts only in the portal.** pm_desk_counts() returns integers to the
  owner and null to anyone else; the dashboard strip is injected for the
  owner and has no markup for anyone else.
- **Private is a property of the row.** work_documents and work_notes rows
  tagged 'private', knowledge_links rows with a pm_ end, and the pm_
  entity types read behind is_owner().

tests/checks/pm-desk.test.js fails on any change that would expose a row.

## Account and access practice

- Accounts are created by an admin in the Supabase dashboard
  (Authentication, then Users, then Add user, then Create new user, with
  a password and Auto Confirm ticked). The login page is password only,
  so an emailed invite link has nowhere to land. Self-service signup is
  not offered by the portal and should remain disabled in the Supabase
  auth settings for this project.
- **New accounts start restricted.** The trigger that creates the
  profile also writes the account's module_access rows: a `'*'` row
  that denies everything, and grants for Platform, the Glossary,
  Integrations and API reference. A restricted account is allow-list based: it sees only
  modules a row grants, so a module added later stays hidden from it.
  An admin grants more with the toggles on the Users page, which marks
  the account "restricted". To make an account open instead, delete its
  `'*'` row.
- **'internal' is the owner's working material** on otherwise shared
  pages: draft API specs (and their endpoints, tags and topics),
  planned capabilities, integration notes and the header tool buttons.
  It has no page and no toggle; restricted accounts do not have it.
  A spec the team is building is set to `planned`, not `draft`: an agreed
  design reads with the API reference grant, so the developer sees it
  while the owner's drafts stay internal.
  Accounts made before 2026-11-17 are open and keep everything.
- Grant the admin role sparingly, via SQL:
  update public.profiles set role = 'admin' where email = '...';
- Remove leavers in the Supabase dashboard; the profile row cascades.
- Use strong, unique passwords for the Supabase account itself and
  enable MFA on it. The dashboard account is the real crown jewels.

## Residual risks to keep in mind

- Content is only as private as the weakest RLS policy. Review
  policies.sql whenever the schema changes.
- Access is controlled per module, not per document (the one
  exception is the 'internal' key above): the
  module_access table and has_module_access() gate reads of specs,
  endpoints, integrations, prototypes, roadmap and backlog rows
  (including work-item delivery phases), ingested work documents and
  notes, and the user list, with admins always allowed. A module toggle on the users page changes what the
  database will return, not just what the UI shows. If per-document
  control is ever needed, it is again RLS policy work first.
- The page guard (guard.js) redirects users without a grant, but the
  page files themselves are public; only the data behind them is
  protected.
- The repo being public means its structure, table names and rendering
  logic are visible. That is accepted by design; nothing in structure
  alone should be sensitive.
