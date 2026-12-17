/* ===== IRG Training Library — public, no login, no tracking ===== */
(function () {
  "use strict";

  var LIB = { brand: "HR Training Library", tagline: "People Management & HR Excellence" };
  var state = { view: "list", mid: null };

  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) { return ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]; }); }
  function byId(x) { return document.getElementById(x); }
  var app = function () { return byId("app"); };

  /* ---------- content blocks ---------- */
  function renderBlocks(blocks) {
    if (!blocks) return "";
    return blocks.map(function (b) {
      switch (b.t) {
        case "h": return "<h2>" + esc(b.x) + "</h2>";
        case "sub": return '<h3 class="sub">' + esc(b.x) + "</h3>";
        case "p": return "<p>" + esc(b.x) + "</p>";
        case "quote": return '<div class="quote">' + esc(b.x) + "</div>";
        case "ul": return "<ul>" + b.x.map(function (i) { return "<li>" + esc(i) + "</li>"; }).join("") + "</ul>";
        case "ol": return "<ol>" + b.x.map(function (i) { return "<li>" + esc(i) + "</li>"; }).join("") + "</ol>";
        case "callout": return '<div class="callout"><div class="ct">' + esc(b.title) + "</div>" + b.lines.map(function (l) { return "<p>" + esc(l) + "</p>"; }).join("") + "</div>";
        case "table":
          return '<table class="tbl"><thead><tr>' + b.head.map(function (h) { return "<th>" + esc(h) + "</th>"; }).join("") + "</tr></thead><tbody>" +
            b.rows.map(function (r) { return "<tr>" + r.map(function (c) { return "<td>" + esc(c) + "</td>"; }).join("") + "</tr>"; }).join("") + "</tbody></table>";
        case "links":
          return '<div class="reslinks">' + b.x.map(function (l) { return '<a class="reslink lib-link" href="' + esc(l.url) + '" target="_blank" rel="noopener noreferrer">' + esc(l.label) + " ↗</a>"; }).join("") + "</div>";
        default: return "";
      }
    }).join("");
  }

  function topbar() {
    return '<div class="topbar">' +
      '<div class="brand"><span class="nm">' + esc(LIB.brand) + '</span><span class="tag">' + esc(LIB.tagline) + "</span></div>" +
      '<div class="spacer"></div></div>';
  }

  function moduleLabel(id) { return id === "8.1-8.2" ? "8.1–8.2" : (id === "pto" ? "PTO" : id); }

  /* deep-link slugs: each training gets its own URL, e.g. ...#m8-5 */
  function slugFor(id) { return "m" + String(id).replace(/[^a-z0-9]+/gi, "-").replace(/^-+|-+$/g, "").toLowerCase(); }
  function idFromSlug(s) { for (var i = 0; i < MODULES.length; i++) { if (slugFor(MODULES[i].id) === s) return MODULES[i].id; } return null; }

  /* ================= LIBRARY LIST ================= */
  function renderList() {
    document.body.className = "";
    var levels = typeof LEVELS !== "undefined" ? LEVELS : null;
    var byLevel = [1, 2, 3, 4].map(function (lv) {
      var mods = MODULES.filter(function (m) { return m.level === lv; });
      if (!mods.length) return "";
      var heading = levels ? esc(levels[lv]) : "Level " + lv;
      var rows = mods.map(function (m) {
        var tp = m.type === "course" ? '<span class="tpill course">Course</span>' : '<span class="tpill self">Self-paced</span>';
        return '<div class="mitem" data-mid="' + esc(m.id) + '">' +
          '<div class="no">' + esc(moduleLabel(m.id)) + "</div>" +
          '<div class="mtxt"><h4>' + esc(m.title) + '</h4><div class="ms">' + esc(m.subtitle) + "</div></div>" +
          '<div class="rt">' + tp + '<span class="takelink">Open →</span></div></div>';
      }).join("");
      return '<div class="section-title">' + heading + '</div><div class="mlist">' + rows + "</div>";
    }).join("");

    app().innerHTML = topbar() +
      '<div class="wrap">' +
      '<div class="center-head"><div class="eyebrow">Training Resources</div>' +
      "<h1>Browse &amp; Take a Training</h1>" +
      "<p>Open any training below to take it. These are quick, self-paced resources — use them whenever you need a refresher.</p><div class=\"rule\"></div></div>" +
      byLevel +
      '<div class="footnote">IRG Hospitality · training resources</div>' +
      "</div>";

    Array.prototype.forEach.call(document.querySelectorAll(".mitem"), function (it) {
      it.onclick = function () { location.hash = slugFor(it.getAttribute("data-mid")); };
    });
  }

  /* ================= LESSON ================= */
  function renderLesson() {
    document.body.className = "";
    var m = MODULES.filter(function (x) { return x.id === state.mid; })[0];
    if (!m) { state.view = "list"; renderList(); return; }

    var objectives = "<ul>" + m.objectives.map(function (o) { return "<li>" + esc(o) + "</li>"; }).join("") + "</ul>";
    var coursesHtml = "";
    if (m.courses && m.courses.length) {
      coursesHtml = "<h2>" + (m.courses.length > 1 ? "Courses" : "Course") + "</h2>" +
        m.courses.map(function (c) {
          return '<div class="course"><div class="cn">' + esc(c.name) + '</div><div class="cc">' + esc(c.covers) + "</div>" +
            '<a class="lib-link btn outline sm" href="' + esc(c.url) + '" target="_blank" rel="noopener noreferrer">Open course ↗</a></div>';
        }).join("") +
        '<p class="course-note">Courses open in a new tab — come back to this one when you’re done.</p>';
    }
    var checkHtml = (m.check || []).map(function (qa, i) {
      var opts = (qa.options || []).map(function (opt, j) {
        return '<button class="opt" type="button" data-i="' + j + '">' +
          '<span class="olab">' + String.fromCharCode(65 + j) + '</span>' +
          '<span class="otext">' + esc(opt) + "</span></button>";
      }).join("");
      return '<div class="qa mc" data-correct="' + qa.correct + '">' +
        '<div class="q">' + (i + 1) + ". " + esc(qa.q) + "</div>" +
        '<div class="opts">' + opts + "</div>" +
        '<div class="verdict hidden"></div>' +
        '<div class="model hidden"><b>Why:</b> ' + esc(qa.a) + "</div></div>";
    }).join("");

    var applyHtml = m.scenario ? (
      '<div class="part-rule"><span class="k">Apply It</span><span class="t">' + esc(m.scenario.title) + "</span></div>" +
      '<div class="callout"><p>' + esc(m.scenario.text) + "</p></div>" +
      '<div class="qa apply"><div class="q">' + esc(m.scenario.prompt) + "</div>" +
      '<textarea class="apply-text" placeholder="Write your response here — then unlock a strong example…"></textarea>' +
      (m.scenario.model ? (
        '<div class="qa-actions"><button class="linkcaps reveal-strong" type="button" disabled>Show a strong response</button>' +
        '<span class="apply-hint">Write your response first to unlock this</span></div>' +
        '<div class="model hidden"><b>A strong response:</b> ' + esc(m.scenario.model) + "</div>"
      ) : "") +
      "</div>"
    ) : "";
    var checkSection = (m.check && m.check.length) ? ('<div class="part-rule"><span class="k">Check</span><span class="t">Check Yourself</span></div>' + checkHtml) : "";

    app().innerHTML = topbar() +
      '<div class="wrap">' +
      '<span class="crumb" id="back">← All trainings</span>' +
      '<div class="mhead"><div class="eyebrow">Training ' + esc(moduleLabel(m.id)) + "</div><h1>" + esc(m.title) + '</h1><div class="sub">' + esc(m.subtitle) + "</div></div>" +
      '<div class="meta"><span>' + esc(m.audience) + "</span><span>" + esc(m.time) + "</span></div>" +
      '<div class="block"><h2>Why this matters</h2><p>' + esc(m.why) + "</p><h2>What you’ll be able to do</h2>" + objectives + coursesHtml + renderBlocks(m.content) + "</div>" +
      applyHtml +
      checkSection +
      '<div style="margin:22px 0"><button class="btn outline sm" id="back2">← Back to all trainings</button></div>' +
      '<div class="footnote">' + esc(m.title) + "</div></div>";

    byId("back").onclick = function () { location.hash = ""; };
    byId("back2").onclick = function () { location.hash = ""; };
    // Multiple-choice checks: pick an option, see correct/incorrect + why
    Array.prototype.forEach.call(document.querySelectorAll(".qa.mc"), function (qa) {
      var correct = parseInt(qa.getAttribute("data-correct"), 10);
      var answered = false;
      var opts = qa.querySelectorAll(".opt");
      var verdict = qa.querySelector(".verdict");
      var model = qa.querySelector(".model");
      Array.prototype.forEach.call(opts, function (opt) {
        opt.addEventListener("click", function () {
          if (answered) return;
          answered = true;
          var chosen = parseInt(opt.getAttribute("data-i"), 10);
          Array.prototype.forEach.call(opts, function (o, j) {
            o.classList.add("locked");
            if (j === correct) o.classList.add("correct");
            else if (j === chosen) o.classList.add("wrong");
          });
          verdict.textContent = chosen === correct ? "✓ Correct" : "✗ Not quite — the right answer is highlighted";
          verdict.classList.add(chosen === correct ? "ok" : "no");
          verdict.classList.remove("hidden");
          model.classList.remove("hidden");
        });
      });
    });

    // Apply It: unlock the strong-response reveal only after they've written something
    Array.prototype.forEach.call(document.querySelectorAll(".qa.apply"), function (qa) {
      var ta = qa.querySelector(".apply-text");
      var btn = qa.querySelector(".reveal-strong");
      var hint = qa.querySelector(".apply-hint");
      var model = qa.querySelector(".model");
      if (!btn) return;
      if (ta) {
        ta.addEventListener("input", function () {
          var ready = ta.value.trim().length >= 1;
          btn.disabled = !ready;
          if (hint) hint.style.display = ready ? "none" : "";
        });
      }
      btn.addEventListener("click", function () {
        if (btn.disabled) return;
        model.classList.toggle("hidden");
        btn.textContent = model.classList.contains("hidden") ? "Show a strong response" : "Hide strong response";
      });
    });
    Array.prototype.forEach.call(document.querySelectorAll("a.lib-link"), function (a) {
      a.addEventListener("click", function (e) { var w = window.open(a.href, "_blank", "noopener"); if (w) { e.preventDefault(); try { w.opener = null; } catch (err) {} } });
    });
  }

  function render() {
    if (state.view === "lesson") renderLesson(); else renderList();
    window.scrollTo(0, 0);
  }
  function route() {
    var h = (location.hash || "").replace(/^#/, "");
    var id = h ? idFromSlug(h) : null;
    if (id) { state.view = "lesson"; state.mid = id; } else { state.view = "list"; state.mid = null; }
    render();
  }
  window.addEventListener("hashchange", route);
  route();
})();
