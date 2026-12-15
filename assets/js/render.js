/* ============================================================================
   render.js — builds every section of the page from the files in content/
   ----------------------------------------------------------------------------
   You normally don't need to edit this file. Each function below fills one
   <section> in index.html:

     renderProfile()      → #profile       (content/profile.js)
     renderResearch()     → #research      (content/research.js)
     renderNews()         → #news          (content/news.js)
     renderPublications() → #publications  (content/publications.js)
     renderEntries()      → #conferences, #teaching, #education
     renderService()      → #service       (content/cv-sections.js)
     renderFooter()       → #footer

   The Lab section is built separately by assets/js/lab.js.
   ============================================================================ */

(function () {
  var $ = function (id) { return document.getElementById(id); };

  // Escape plain text so characters like & and < display correctly
  function esc(s) {
    return String(s == null ? "" : s)
      .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  }
  function ext(url) {               // open outside links in a new tab
    return /^https?:/.test(url) ? ' target="_blank" rel="noopener"' : "";
  }

  /* ---------- PROFILE ---------- */
  function awardsHTML(list) {
    if (!list || !list.length) return "";
    return '<div class="awards"><h4>Honors &amp; Awards</h4><ul>' + list.map(function (a) {
      return '<li>' + esc(a.title) + (a.year ? ' <span class="yr">' + esc(a.year) + '</span>' : '') + '</li>';
    }).join("") + '</ul></div>';
  }
  function renderProfile() {
    var p = window.PROFILE; if (!p) return;
    var links = p.links.map(function (l) {
      return '<a href="' + esc(l.url) + '"' + ext(l.url) + '>' + esc(l.label) + '</a>';
    }).join('<span class="sep">/</span>');

    $("profile").innerHTML =
      '<div class="profile-text">' +
        '<h1>' + esc(p.name) + '</h1>' +
        '<p class="role">' + esc(p.role) + '</p>' +
        p.bio.map(function (b) { return '<p>' + b + '</p>'; }).join("") +
        '<p class="links">' + links + '</p>' +
        '<p class="email">' + esc(p.emailText) + '</p>' +
      '</div>' +
      // Photo: if images/profile.jpg is missing, fall back to the initials circle
      '<div class="photo-wrap">' +
        '<img class="photo" src="' + esc(p.photo) + '" alt="' + esc(p.name) + '" ' +
          'onerror="this.style.display=\'none\';this.nextElementSibling.style.display=\'grid\'">' +
        '<div class="photo placeholder" style="display:none">' + esc(p.initials) + '</div>' +
        awardsHTML(p.awards) +
      '</div>';

    if (p.cv) $("nav-cv").href = p.cv;
  }

  /* ---------- RESEARCH INTERESTS ---------- */
  function renderResearch() {
    var r = window.RESEARCH; if (!r) return;
    $("research").innerHTML =
      '<h2>Research Interests</h2>' +
      '<div class="themes">' + r.cards.map(function (c) {
        return '<div class="theme"><h3>' + esc(c.title) + '</h3><p>' + esc(c.text) + '</p></div>';
      }).join("") + '</div>' +
      '<ul class="tags">' + r.tags.map(function (t) { return '<li>' + esc(t) + '</li>'; }).join("") + '</ul>';
  }

  /* ---------- NEWS ---------- */
  var NEWS_VISIBLE = 6;
  function renderNews() {
    var n = window.NEWS || [];
    var rows = n.map(function (item, i) {
      return '<tr class="' + (i >= NEWS_VISIBLE ? "more" : "") + '">' +
             '<td class="date">' + esc(item.date) + '</td><td>' + item.text + '</td></tr>';
    }).join("");
    $("news").innerHTML = '<h2>News</h2><table class="news">' + rows + '</table>' +
      (n.length > NEWS_VISIBLE ? '<button class="text-btn" id="news-more">Show all news</button>' : "");
    var btn = $("news-more");
    if (btn) btn.onclick = function () { $("news").classList.toggle("expanded");
      btn.textContent = $("news").classList.contains("expanded") ? "Show less" : "Show all news"; };
  }

  /* ---------- PUBLICATIONS ----------
     Two views, chosen with the "View by" buttons:
       Topic → groups from PUB_GROUPS (filter buttons per topic)
       Type  → Conference Papers / Journal Articles / Book Chapters (like the CV)  */
  var TYPES = [
    { key: "Conference",   heading: "Conference Papers", prefix: "C" },
    { key: "Journal",      heading: "Journal Articles",  prefix: "J" },
    { key: "Book Chapter", heading: "Book Chapters",     prefix: "B" }
  ];
  function highlightMe(authors) {
    var me = window.PROFILE ? window.PROFILE.name : "";
    return esc(authors).replace(esc(me), '<span class="me">' + esc(me) + '</span>');
  }
  function paperHTML(p, label) {
    var title = p.url
      ? '<a class="title" href="' + esc(p.url) + '"' + ext(p.url) + '>' + esc(p.title) + '</a>'
      : '<span class="title">' + esc(p.title) + '</span>';
    var links = Object.keys(p.links || {}).map(function (k) {
      return '<a href="' + esc(p.links[k]) + '"' + ext(p.links[k]) + '>' + esc(k) + '</a>';
    }).join("");
    return '<li>' + (label ? '<span class="pub-num">[' + label + ']</span> ' : '') + title +
      '<div class="authors">' + highlightMe(p.authors) + '</div>' +
      '<div class="venue"><span class="badge">' + esc(p.badge) + '</span>' + esc(p.venue) +
        (p.rank ? ' <span class="rank">' + esc(p.rank) + '</span>' : '') +
        (p.award ? ' · <strong class="award">' + esc(p.award) + '</strong>' : '') + '</div>' +
      (links ? '<div class="plinks">' + links + '</div>' : '') +
      '</li>';
  }
  var pubView = "topic";
  function renderPublications() {
    var pubs = window.PUBLICATIONS || [], groups = window.PUB_GROUPS || [];
    var scholar = (window.PROFILE.links.filter(function (l) { return /scholar/i.test(l.label); })[0] || {}).url;
    var count = function (t) { return pubs.filter(function (p) { return p.type === t; }).length; };
    var nC = count("Conference"), nJ = count("Journal"), nB = count("Book Chapter");

    var html = '<h2>Publications</h2>' +
      '<p class="note">' + pubs.length + ' publications: ' + nC + ' conference papers, ' + nJ + ' journal articles, ' + nB + ' book chapters' +
        (scholar ? ' · <a href="' + esc(scholar) + '" target="_blank" rel="noopener">Google Scholar</a>' : '') + '</p>' +
      '<div class="view-toggle"><span class="opt-label">View by</span>' +
        '<button data-v="topic"' + (pubView === "topic" ? ' class="active"' : '') + '>Topic</button>' +
        '<button data-v="type"' + (pubView === "type" ? ' class="active"' : '') + '>Type</button></div>';

    if (pubView === "topic") {
      html += '<div class="filters"><button class="active" data-f="all">All</button>' +
        groups.map(function (g) { return '<button data-f="' + g.key + '">' + esc(g.label) + '</button>'; }).join("") + '</div>';
      groups.forEach(function (g) {
        var list = pubs.filter(function (p) { return p.group === g.key; });
        if (!list.length) return;
        html += '<div class="pub-group" data-g="' + g.key + '"><h3 class="group">' + esc(g.heading) + '</h3>' +
                '<ul class="pubs">' + list.map(function (p) { return paperHTML(p); }).join("") + '</ul></div>';
      });
    } else {
      TYPES.forEach(function (t) {
        var list = pubs.filter(function (p) { return p.type === t.key; });
        if (!list.length) return;
        html += '<div class="pub-group"><h3 class="group">' + t.heading + '</h3><ul class="pubs">' +
          list.map(function (p, i) { return paperHTML(p, t.prefix + (i + 1)); }).join("") + '</ul></div>';
      });
    }
    $("publications").innerHTML = html;

    document.querySelectorAll("#publications .view-toggle button").forEach(function (b) {
      b.onclick = function () { pubView = b.dataset.v; renderPublications(); };
    });
    var buttons = document.querySelectorAll("#publications .filters button");
    buttons.forEach(function (b) {
      b.onclick = function () {
        buttons.forEach(function (x) { x.classList.remove("active"); });
        b.classList.add("active");
        document.querySelectorAll("#publications .pub-group").forEach(function (el) {
          el.style.display = (b.dataset.f === "all" || el.dataset.g === b.dataset.f) ? "" : "none";
        });
      };
    });
  }

  /* ---------- EDUCATION / TALKS ---------- */
  function renderEntries(id, heading, items) {
    if (!items || !items.length) { $(id).style.display = "none"; return; }
    $(id).innerHTML = '<h2>' + heading + '</h2><ul class="entries">' + items.map(function (e) {
      return '<li><div>' + e.what + (e.detail ? '<br><span class="sub">' + esc(e.detail) + '</span>' : '') +
             '</div><div class="when">' + esc(e.when) + '</div></li>';
    }).join("") + '</ul>';
  }

  /* ---------- SERVICE ---------- */
  function renderService() {
    var s = window.SERVICE; if (!s) return;
    var prof = (s.profiles || []).map(function (l) {
      return '<a href="' + esc(l.url) + '"' + ext(l.url) + '>' + esc(l.label) + '</a>';
    }).join(" · ");
    $("service").innerHTML = '<h2>Professional Service</h2>' +
      (prof ? '<p class="note">Reviewer profile: ' + prof + '</p>' : '') +
      '<ul class="service">' + (s.roles || []).map(function (r) {
        return '<li><strong>[' + esc(r.role) + ']</strong> ' + esc(r.venues) + '</li>';
      }).join("") + '</ul>';
  }

  /* ---------- FOOTER ---------- */
  function renderFooter() {
    var p = window.PROFILE;
    $("footer").innerHTML = '<p>© ' + new Date().getFullYear() + ' ' + esc(p.name) +
      ' · Last updated ' + esc(p.lastUpdated) + '</p>';
  }

  // show the name in the top bar only after scrolling past the big name
  function watchScroll() {
    var nav = document.querySelector(".nav"), h1 = document.querySelector("#profile h1");
    function check() { nav.classList.toggle("scrolled", h1.getBoundingClientRect().bottom < 60); }
    window.addEventListener("scroll", check, { passive: true }); check();
  }

  renderProfile();
  renderResearch();
  renderNews();
  renderPublications();
  renderEntries("conferences", "Conferences &amp; Talks", window.CONFERENCES);
  renderEntries("teaching", "Teaching Experience", window.TEACHING);
  renderEntries("education", "Education", window.EDUCATION);
  renderService();
  renderFooter();
  watchScroll();
})();
