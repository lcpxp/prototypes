// ------------------------------------------------------------------
// tests/unit/dashboard/pm-desk.test.js - The PM desk strip renders
// counts and nothing else, and nothing at all without counts.
// ------------------------------------------------------------------
"use strict";
const test = require("node:test");
const assert = require("node:assert/strict");
const vm = require("node:vm");
const { read } = require("../../lib/repo.js");

function load() {
  const sandbox = {
    window: null, navigator: {}, setTimeout, JSON, Object, Array, String, Math, Number,
    document: { addEventListener() {}, getElementById() { return null; } },
  };
  sandbox.window = sandbox;
  vm.createContext(sandbox);
  vm.runInContext(read("assets/js/core/ui.js"), sandbox, { filename: "ui.js" });
  vm.runInContext(read("assets/js/pages/dashboard/pm-desk.js"), sandbox,
    { filename: "dashboard-pm-desk.js" });
  return sandbox.App;
}
const App = load();
const desk = App.dashboardPmDesk;

const counts = {
  projects_active: 4, due_today: 2, overdue: 1, waiting: 3,
  open_by_kind: { email: 5, teams: 2, meeting: 1, call: 0, produce: 2,
    decide: 1, check: 0, upload: 1, deadline: 2, other: 0 },
};

test("a null or non-object (a non-owner) renders nothing", () => {
  assert.equal(desk.html(null), "");
  assert.equal(desk.html(undefined), "");
  assert.equal(desk.html("x"), "");
});

test("every headline and kind count renders as a labelled figure", () => {
  const html = desk.html(counts);
  for (const label of ["Active projects", "Overdue", "Due today", "Waiting",
    "Emails to send", "Teams chats", "Meetings", "Calls", "Things to produce",
    "Decisions", "Checks", "Uploads", "Deadlines"]) {
    assert.ok(html.includes(label), label);
  }
  assert.ok(html.includes('<span class="stat">5</span>'));
  assert.ok(html.includes("pm-tile--alert"), "overdue above zero is flagged");
  assert.ok(!html.includes(">Other<"), "Other shows only when it has a count");
});

test("anything that is not a count is dropped, never rendered", () => {
  const html = desk.html({
    projects_active: "<b>Secret project</b>", overdue: -2, waiting: 1.7,
    title: "Email someone", draft: "Dear someone",
    open_by_kind: { email: "Dear someone" },
  });
  assert.ok(!/Secret|someone|<b>/.test(html), "only integers reach the page");
  assert.ok(html.includes('<span class="stat">1</span>'), "fractions floor");
});

test("every kind the schema allows has a label", () => {
  const schema = read("supabase/schema/60_pm_desk.sql");
  const allowed = schema.match(/check \(kind in \(([^)]*)\)\)/)[1]
    .match(/'(\w+)'/g).map((v) => v.slice(1, -1));
  assert.deepEqual(Array.from(desk.KINDS, (k) => k.key), allowed);
});
