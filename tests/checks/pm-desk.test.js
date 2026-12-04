// ------------------------------------------------------------------
// tests/checks/pm-desk.test.js - The owner's PM desk stays private.
//
// pm_projects and pm_actions hold the owner's projects and actions:
// who to email, what to say, when. No browser session may read a row,
// the owner's included; Claude sessions hold the detail over the
// service connection. The browser's one window is pm_desk_counts(),
// integers to the owner and null to everyone else (docs/SECURITY.md,
// "PM desk"). Each check below fails on a change that would expose
// the rows.
// ------------------------------------------------------------------
"use strict";
const test = require("node:test");
const assert = require("node:assert/strict");
const { read, trackedFiles } = require("../lib/repo.js");

const TABLES = ["pm_projects", "pm_actions"];
const PRIVATE = [...TABLES, "portal_owner"];
const SCHEMA = "supabase/schema/60_pm_desk.sql";
const policies = read("supabase/policies.sql");
const schema = read(SCHEMA);

// Every column of both tables, read from the schema, so a new column
// is covered by the front-end check without editing this file.
function columns(table) {
  const body = schema.split(`create table if not exists public.${table} (`)[1].split("\n);")[0];
  return [...body.matchAll(/^\s{2}(\w+)\s+(?:uuid|text|integer|date|timestamptz)\b/gm)]
    .map((m) => m[1]);
}

function countsFunction() {
  const all = trackedFiles()
    .filter((f) => f.startsWith("supabase/schema/") && f.endsWith(".sql"))
    .map(read).join("\n");
  const start = all.indexOf("function public.pm_desk_counts()");
  assert.ok(start !== -1, "pm_desk_counts() is not defined in supabase/schema/");
  const rest = all.slice(start);
  return rest.slice(0, rest.indexOf("\n$$;") + 4);
}

test("RLS is enabled on both PM desk tables and the owner marker", () => {
  for (const t of PRIVATE) {
    assert.match(policies, new RegExp(`alter table public\\.${t}\\s+enable row level security`, "i"),
      `${t} must have RLS enabled in policies.sql`);
  }
});

test("neither PM desk table has any policy, in any SQL file", () => {
  const sql = trackedFiles().filter((f) => f.startsWith("supabase/") && f.endsWith(".sql"));
  const offences = [];
  for (const f of sql) {
    // Code only: a comment may explain the tables without reading them.
    const text = read(f).replace(/^\s*\/\/.*$/gm, "");
    for (const t of TABLES) {
      if (new RegExp(`create policy[^;]*?on\\s+public\\.${t}\\b`, "i").test(text)) {
        offences.push(`${f}: a policy on ${t}`);
      }
      // The content-table loop creates read and write policies for
      // every table it names.
      if (new RegExp(`\\('${t}',`).test(text)) offences.push(`${f}: ${t} in a policy loop`);
      if (new RegExp(`grant[^;]*on\\s+(?:table\\s+)?public\\.${t}\\b[^;]*to[^;]*(anon|authenticated|public)`, "i").test(text)) {
        offences.push(`${f}: a table grant on ${t}`);
      }
    }
  }
  assert.deepEqual(offences, [],
    "The PM desk tables must be unreadable from the browser. Adding a policy or " +
    "grant moves the boundary of the feature; the owner has to ask for it.\n" +
    offences.join("\n"));
});

test("table privileges are revoked from anon and authenticated", () => {
  for (const t of PRIVATE) {
    assert.match(policies,
      new RegExp(`revoke all on table public\\.${t}\\s+from anon, authenticated;`, "i"),
      `${t}: revoke all from anon and authenticated, so a stray policy still reads nothing`);
  }
});

test("pm_desk_counts is SECURITY DEFINER, pinned, and checks the owner first", () => {
  const fn = countsFunction();
  assert.match(fn, /security definer/i);
  assert.match(fn, /set search_path = public/);
  const body = fn.slice(fn.indexOf("begin"));
  const guard = body.search(/if not coalesce\(public\.is_owner\(\), false\) then\s+return null;/);
  assert.ok(guard !== -1, "the owner check must return null to anyone else");
  assert.ok(guard < body.indexOf("public.pm_"),
    "the owner check must run before any read of the desk tables");
});

test("pm_desk_counts returns integers only, never a row field", () => {
  const fn = countsFunction();
  const body = fn.slice(fn.indexOf("return jsonb_build_object("));
  // Every value is a count(*)::int subquery or a nested object of them.
  const values = [...body.matchAll(/^\s*'(\w+)',\s*(.*)$/gm)];
  assert.ok(values.length >= 14, "expected the headline counts and one per kind");
  for (const [, key, expr] of values) {
    if (expr.startsWith("jsonb_build_object")) continue;
    assert.match(expr, /^\(select count\(\*\)::int from /, `${key} must be a count`);
  }
  for (const col of ["title", "summary", "next_step", "people", "who", "draft", "notes",
    "resolution", "do_on", "id", "project_id", "source_document_id"]) {
    assert.doesNotMatch(body, new RegExp(`select[^;]*\\b${col}\\b[^;]*from public\\.pm_`, "i"),
      `pm_desk_counts must not select ${col}`);
  }
});

test("EXECUTE goes to authenticated only", () => {
  assert.match(policies, /revoke execute on function public\.pm_desk_counts\(\) from public, anon;/);
  assert.match(policies, /grant execute on function public\.pm_desk_counts\(\) to authenticated;/);
  assert.doesNotMatch(policies, /grant execute on function public\.pm_desk_counts\(\) to [^;]*anon/);
});

test("the front end renders no row field and reads only the counts function", () => {
  const offences = [];
  const fields = [...new Set(TABLES.flatMap(columns))]
    .filter((c) => !["id", "status", "kind"].includes(c));
  assert.ok(fields.includes("draft") && fields.includes("title"), "column read failed");
  const front = trackedFiles().filter((f) =>
    (f.startsWith("assets/js/") || f.startsWith("modules/") || f.endsWith(".html")) &&
    !f.startsWith("supabase/"));
  for (const f of front) {
    // Code only: a comment may explain the tables without reading them.
    const text = read(f).replace(/^\s*\/\/.*$/gm, "");
    for (const t of TABLES) {
      if (new RegExp(`\\b${t}\\b`).test(text)) offences.push(`${f} names ${t}`);
    }
  }
  const desk = read("assets/js/pages/dashboard/pm-desk.js");
  for (const c of fields) {
    if (new RegExp(`\\.${c}\\b|\\["${c}"\\]`).test(desk)) offences.push(`pm-desk.js reads .${c}`);
  }
  assert.match(desk, /App\.db\.rpc\("pm_desk_counts"\)/);
  assert.doesNotMatch(desk, /App\.db\.from\(/, "pm-desk.js must not read a table");
  assert.doesNotMatch(read("dashboard.html"), /pm-desk"|ds-pm-desk|PM desk/,
    "dashboard.html must carry no markup for the desk; it is injected for the owner");
  assert.deepEqual(offences, [], offences.join("\n"));
});

test("is_owner() is an admin AND the portal_owner row, never a value in the repo", () => {
  const fn = policies.slice(policies.indexOf("function public.is_owner()"));
  const body = fn.slice(0, fn.indexOf("$$;"));
  assert.match(body, /security definer/i);
  assert.match(body, /set search_path = public/);
  assert.match(body, /public\.is_admin\(\) and exists \(\s*select 1 from public\.portal_owner\s*where user_id = \(select auth\.uid\(\)\)/);
  assert.doesNotMatch(body, /[0-9a-f]{8}-[0-9a-f]{4}-/i, "no account id in the repo");
  assert.doesNotMatch(read("supabase/schema/00_core.sql"),
    /insert into public\.portal_owner[^;]*values\s*\('[0-9a-f]{8}-/i, "no account id in the repo");
});

test("rows tagged 'private' and links with a pm_ end read behind is_owner()", () => {
  const owner = "(select public.is_owner())";
  for (const t of ["work_documents", "work_notes"]) {
    const line = policies.split("\n").find((l) => l.trim().startsWith(`('${t}',`));
    assert.ok(line && line.includes("''private'' = any(tags)") && line.includes(owner),
      `${t}: a 'private' row must be readable by the owner alone`);
  }
  const links = policies.split("\n").find((l) => l.trim().startsWith("('knowledge_links',"));
  assert.ok(links && /left\(from_type, 3\) <> ''pm_''/.test(links) &&
    /left\(to_type, 3\) <> ''pm_''/.test(links) && links.includes(owner),
    "knowledge_links: a link with a pm_ end must be readable by the owner alone");
  const types = policies.split("\n").find((l) => l.trim().startsWith("('link_entity_types',"));
  assert.ok(types && /left\(key, 3\) <> ''pm_''/.test(types) && types.includes(owner),
    "link_entity_types: the pm_ types must be readable by the owner alone");
});

test("pm_context() is for the service connection only", () => {
  assert.match(policies,
    /revoke execute on function public\.pm_context\(uuid\) from public, anon, authenticated;/);
  assert.doesNotMatch(policies, /grant execute on function public\.pm_context/);
  const fn = schema.slice(schema.indexOf("function public.pm_context("));
  assert.doesNotMatch(fn.slice(0, fn.indexOf("$$;")), /security definer/i,
    "pm_context must not run with elevated rights");
});

test("no page renders a pm_ link end", () => {
  const registry = read("assets/js/core/registry.js");
  assert.doesNotMatch(registry, /\bpm_(project|action)\b/,
    "the registry must not name the pm_ link types; that is what keeps them off every page");
  assert.match(read("assets/js/core/links.js"),
    /if \(!known\[row\.from_type\] \|\| !known\[row\.to_type\]\) return;/,
    "App.links.index must drop a link whose end the registry does not name");
});
