// Eduvia site v2: progressive enhancement for the shared parts. No dependencies.
// Without JS: the language menus still open (<details>); the burger does nothing and the footer
// keeps every link. Cookie consent lives in assets/cookies.js, unchanged.
(function () {
  "use strict";

  // ---- language menus (<details data-lang>): close on outside click and on Escape ----
  var langs = Array.prototype.slice.call(document.querySelectorAll("details[data-lang]"));
  function closeLangs(except) {
    langs.forEach(function (d) { if (d !== except) d.open = false; });
  }
  // The header menu hangs below a hero that clips its glows (overflow:hidden), so on a short
  // hero the list was cut off. While open it is pinned to the viewport at the same spot.
  function placeLang(d) {
    var hdr = d.closest(".hdr"), m = d.querySelector(".langmenu");
    if (!hdr || !m) return;
    var r = hdr.getBoundingClientRect();
    m.classList.add("langmenu--pinned");
    m.style.top = (r.top + 104) + "px";
    m.style.right = (document.documentElement.clientWidth - r.right + 150) + "px";
  }
  langs.forEach(function (d) {
    d.addEventListener("toggle", function () { if (d.open) { closeLangs(d); placeLang(d); } });
  });
  window.addEventListener("scroll", function () {
    langs.forEach(function (d) { if (d.open && d.closest(".hdr")) placeLang(d); });
  }, { passive: true });
  window.addEventListener("resize", function () {
    langs.forEach(function (d) { if (d.open && d.closest(".hdr")) placeLang(d); });
  });
  document.addEventListener("click", function (e) {
    langs.forEach(function (d) { if (d.open && !d.contains(e.target)) d.open = false; });
  });

  // ---- mobile menu (P3): full-screen dialog ----
  var menu = document.getElementById("v2-menu");
  var openers = Array.prototype.slice.call(document.querySelectorAll("[data-menu-open]"));
  var lastOpener = null;
  function focusables() {
    return Array.prototype.filter.call(
      menu.querySelectorAll("a[href], button:not([disabled]), summary"),
      function (el) { return el.offsetParent !== null || el === document.activeElement; }
    );
  }
  function openMenu(e) {
    lastOpener = e && e.currentTarget;
    menu.hidden = false;
    document.documentElement.classList.add("menu-open");
    openers.forEach(function (b) { b.setAttribute("aria-expanded", "true"); });
    var x = menu.querySelector("[data-menu-close]");
    if (x) x.focus();
  }
  function closeMenu() {
    if (!menu || menu.hidden) return;
    menu.hidden = true;
    document.documentElement.classList.remove("menu-open");
    openers.forEach(function (b) { b.setAttribute("aria-expanded", "false"); });
    closeLangs(null);
    if (lastOpener && document.contains(lastOpener)) lastOpener.focus();
  }
  if (menu) {
    openers.forEach(function (b) { b.addEventListener("click", openMenu); });
    menu.querySelectorAll("[data-menu-close]").forEach(function (b) { b.addEventListener("click", closeMenu); });
    // A link to an anchor on this page closes the menu so the target is visible.
    menu.addEventListener("click", function (e) {
      var a = e.target.closest && e.target.closest("a[href]");
      if (a && a.getAttribute("href").charAt(0) === "#") closeMenu();
    });
    // The menu exists only below 1100px (base.css); leaving that width closes it.
    var mq = window.matchMedia("(min-width: 1100px)");
    var onMq = function () { if (mq.matches) closeMenu(); };
    if (mq.addEventListener) mq.addEventListener("change", onMq); else if (mq.addListener) mq.addListener(onMq);
  }

  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") {
      var open = langs.filter(function (d) { return d.open; });
      if (open.length) {
        open.forEach(function (d) { d.open = false; d.querySelector("summary").focus(); });
        return;
      }
      closeMenu();
      return;
    }
    // aria-modal menu: keep Tab inside while it is open (WCAG 2.4.3)
    if (e.key !== "Tab" || !menu || menu.hidden) return;
    var f = focusables();
    if (!f.length) return;
    var first = f[0], last = f[f.length - 1];
    if (e.shiftKey && (document.activeElement === first || !menu.contains(document.activeElement))) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && (document.activeElement === last || !menu.contains(document.activeElement))) { e.preventDefault(); first.focus(); }
  });

  // ---- body colour behind the page (base.css): hero colour at the top, page colour below it ----
  var hero = document.querySelector(".hero");
  if (hero && "IntersectionObserver" in window) {
    new IntersectionObserver(function (es) {
      document.body.classList.toggle("past-hero", !es[es.length - 1].isIntersecting);
    }).observe(hero);
  }

  // ---- store campaign label (ported 1:1 from assets/site.js; Privacy Policy Section 3.9) ----
  // Store campaign attribution. The App Store counts installs per `ct` (App Store Connect →
  // App Analytics → Campaigns, provider token pt), Google Play per the `referrer` utm_campaign.
  // An ad that lands here with ?ct=… (or utm_campaign=…) passes its campaign through, so an install
  // from a Meta ad shows up under that ad's campaign; a plain visit counts as site_<lang>.
  // Nothing is stored: the value lives only in this page's URL and the outgoing link.
  var PT = "128637089";
  var q = new URLSearchParams(location.search);
  var clean = function (v) { return v && /^[A-Za-z0-9_.-]{1,40}$/.test(v) ? v : null; };
  var lang = (document.documentElement.getAttribute("lang") || "uk").split("-")[0];
  var passed = clean(q.get("ct")) || clean(q.get("utm_campaign"));
  var ct = passed || "site_" + lang;
  document.querySelectorAll('a[href*="apps.apple.com/app/"]').forEach(function (a) {
    var m = a.getAttribute("href").match(/id(\d+)/);
    if (m) a.href = "https://apps.apple.com/app/apple-store/id" + m[1] + "?pt=" + PT + "&ct=" + encodeURIComponent(ct) + "&mt=8";
  });
  document.querySelectorAll('a[href*="play.google.com/store/apps/details"]').forEach(function (a) {
    var u = new URL(a.getAttribute("href"));
    u.searchParams.set("referrer", "utm_source=geteduvia.com&utm_medium=website&utm_campaign=" + ct);
    a.href = u.toString();
  });
  // Keep the campaign when the visitor switches language, so the ad's ct is not lost on /de/ etc.
  if (passed) {
    document.querySelectorAll('a[hreflang]').forEach(function (a) {
      var u = new URL(a.href, location.href);
      if (u.origin !== location.origin) return;
      u.searchParams.set("ct", ct);
      a.href = u.toString();
    });
  }
})();
