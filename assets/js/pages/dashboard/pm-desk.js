// ------------------------------------------------------------------
// dashboard/pm-desk.js - The owner's PM desk, as counts only.
//
// The desk's rows (pm_projects, pm_actions) are unreadable from any
// browser session by design; Claude sessions hold the detail and it is
// discussed in chat (docs/SECURITY.md, "PM desk"). The page's one
// window onto it is pm_desk_counts(), which returns integers to the
// owner and null to everyone else.
//
// Hidden, including its existence: dashboard.html carries no markup
// for it. The section is created here, only for an admin session and
// only when the function returned counts. Anyone else never calls the
// function and never sees an element.
//
// Counts only, by rule: html() reads named integer keys and nothing
// else, and tests/checks/pm-desk.test.js fails if a row field appears.
// ------------------------------------------------------------------

(function () {
  "use strict";

  window.App = window.App || {};

  var esc = App.escape;

  // Every action kind pm_actions.kind allows, in reading order.
  var KINDS = [
    { key: "email", label: "Emails to send" },
    { key: "teams", label: "Teams chats" },
    { key: "meeting", label: "Meetings" },
    { key: "call", label: "Calls" },
    { key: "produce", label: "Things to produce" },
    { key: "decide", label: "Decisions" },
    { key: "check", label: "Checks" },
    { key: "upload", label: "Uploads" },
    { key: "deadline", label: "Deadlines" },
    { key: "other", label: "Other" },
  ];

  function count(value) {
    var n = Number(value);
    return Number.isFinite(n) && n > 0 ? Math.floor(n) : 0;
  }

  function tile(label, value, tone) {
    return '<div class="pm-tile' + (tone ? " pm-tile--" + tone : "") + '">' +
      '<span class="stat">' + esc(count(value)) + "</span>" +
      '<span class="pm-tile-label">' + esc(label) + "</span></div>";
  }

  App.dashboardPmDesk = {
    KINDS: KINDS,

    // Pure: counts in, HTML out. Returns "" for anything that is not a
    // counts object, so a null from a non-owner renders nothing.
    html: function (c) {
      if (!c || typeof c !== "object") return "";
      var kinds = c.open_by_kind || {};
      var headline =
        tile("Active projects", c.projects_active) +
        tile("Overdue", c.overdue, count(c.overdue) ? "alert" : "") +
        tile("Due today", c.due_today) +
        tile("Waiting", c.waiting);
      var byKind = KINDS.filter(function (k) {
        return k.key !== "other" || count(kinds.other);
      }).map(function (k) { return tile(k.label, kinds[k.key]); }).join("");
      return '<div class="ds-head"><h2>PM desk</h2>' +
        '<p class="ds-figure">Counts only. The detail is in your Claude sessions.</p></div>' +
        '<div class="pm-tiles">' + headline + "</div>" +
        '<div class="pm-tiles pm-tiles--kinds">' + byKind + "</div>";
    },

    // Owner only. Never calls the function for anyone else, and inserts
    // nothing unless counts came back.
    load: async function () {
      if (!(App.access && App.access.admin)) return;
      var res = await App.db.rpc("pm_desk_counts");
      if (res.error || !res.data) return;
      var markup = App.dashboardPmDesk.html(res.data);
      if (!markup) return;
      var anchor = document.getElementById("ds-now-next");
      if (!anchor || !anchor.parentNode) return;
      var section = document.createElement("section");
      section.className = "ds-section";
      section.id = "ds-pm-desk";
      section.innerHTML = markup;
      anchor.parentNode.insertBefore(section, anchor);
    },
  };
})();
