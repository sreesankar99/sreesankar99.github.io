/* ==========================================================================
   Portfolio behaviour. Content lives in data.js; you rarely need to edit this.
   ========================================================================== */
(function () {
  "use strict";

  var D = window.PORTFOLIO;
  if (!D) { return; }

  /* ---------- Icons (inline SVG, no external requests) ---------- */
  var S = 'viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"';
  var ICONS = {
    linkedin: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" focusable="false"><path d="M20.45 20.45h-3.56v-5.57c0-1.33-.03-3.04-1.85-3.04-1.86 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.45v6.29zM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12zM7.12 20.45H3.56V9h3.56v11.45zM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0z"/></svg>',
    github: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" focusable="false"><path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.58.1.79-.25.79-.56v-2c-3.2.7-3.87-1.37-3.87-1.37-.52-1.33-1.28-1.69-1.28-1.69-1.04-.71.08-.7.08-.7 1.15.08 1.76 1.19 1.76 1.19 1.02 1.76 2.69 1.25 3.34.96.1-.74.4-1.25.73-1.54-2.55-.29-5.24-1.28-5.24-5.69 0-1.26.45-2.28 1.19-3.09-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.17 1.18a11 11 0 0 1 5.78 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.81 1.19 1.83 1.19 3.09 0 4.42-2.69 5.39-5.25 5.68.41.36.78 1.06.78 2.14v3.17c0 .31.21.67.8.56A11.51 11.51 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5z"/></svg>',
    mail: '<svg ' + S + '><rect x="3" y="5" width="18" height="14" rx="2.5"/><path d="m4 7 8 6 8-6"/></svg>',
    phone: '<svg ' + S + '><path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A15 15 0 0 1 3 6a2 2 0 0 1 2-2z"/></svg>',
    pin: '<svg ' + S + '><path d="M12 21s7-6.2 7-11.5A7 7 0 0 0 5 9.5C5 14.8 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.5"/></svg>',
    download: '<svg ' + S + '><path d="M12 4v11m0 0-4-4m4 4 4-4M5 20h14"/></svg>',
    chevron: '<svg ' + S + '><path d="m6 9 6 6 6-6"/></svg>',
    github2: '<svg ' + S + '><path d="M9 19c-4.3 1.4-4.3-2.5-6-3m12 5v-3.5c0-1 .1-1.4-.5-2 2.8-.3 5.5-1.4 5.5-6a4.6 4.6 0 0 0-1.3-3.2 4.2 4.2 0 0 0-.1-3.2s-1.1-.3-3.5 1.3a12.3 12.3 0 0 0-6.2 0C6.5 2.8 5.4 3.1 5.4 3.1a4.2 4.2 0 0 0-.1 3.2A4.6 4.6 0 0 0 4 9.5c0 4.6 2.7 5.7 5.5 6-.6.6-.6 1.2-.5 2V21"/></svg>',
    external: '<svg ' + S + '><path d="M14 4h6v6M20 4l-9 9M18 14v4a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4"/></svg>',
    code: '<svg ' + S + '><path d="m8 8-5 4 5 4M16 8l5 4-5 4M14 5l-4 14"/></svg>',
    sparkles: '<svg ' + S + '><path d="M12 3l1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9L12 3zM19 16l.8 2.2L22 19l-2.2.8L19 22l-.8-2.2L16 19l2.2-.8L19 16z"/></svg>',
    brain: '<svg ' + S + '><circle cx="6" cy="6" r="2"/><circle cx="6" cy="18" r="2"/><circle cx="12" cy="12" r="2"/><circle cx="18" cy="6" r="2"/><circle cx="18" cy="18" r="2"/><path d="M8 6.5l2.5 4M8 17.5l2.5-4M14 11l2.5-3.5M14 13l2.5 3.5"/></svg>',
    chart: '<svg ' + S + '><path d="M4 20V10m6 10V4m6 16v-7m5 7H3"/></svg>',
    eye: '<svg ' + S + '><path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/></svg>',
    dashboard: '<svg ' + S + '><rect x="3" y="3" width="8" height="10" rx="2"/><rect x="13" y="3" width="8" height="6" rx="2"/><rect x="13" y="11" width="8" height="10" rx="2"/><rect x="3" y="15" width="8" height="6" rx="2"/></svg>'
  };

  function icon(name) { return ICONS[name] || ""; }
  function esc(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  function isUrl(u) { return typeof u === "string" && /^https?:\/\/\S+$/i.test(u.trim()); }
  function $(sel, root) { return (root || document).querySelector(sel); }
  function $$(sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); }

  /* ---------- Static icon slots & resume links ---------- */
  $$("[data-icon]").forEach(function (el) { el.innerHTML = icon(el.getAttribute("data-icon")); });
  $$("a[data-resume]").forEach(function (a) { a.setAttribute("href", D.person.resume); });
  var yearEl = $("#year");
  if (yearEl) { yearEl.textContent = new Date().getFullYear(); }

  /* ---------- Reusable components ---------- */
  function badge(text) { return '<li class="badge">' + esc(text) + "</li>"; }

  function socialLinks() {
    var items = [];
    if (isUrl(D.person.linkedin)) { items.push({ href: D.person.linkedin, label: "LinkedIn profile", icon: "linkedin" }); }
    if (isUrl(D.person.github)) { items.push({ href: D.person.github, label: "GitHub profile", icon: "github" }); }
    return items.map(function (i) {
      return '<li><a href="' + esc(i.href) + '" target="_blank" rel="noopener noreferrer" aria-label="' + i.label + '">' + icon(i.icon) + "</a></li>";
    }).join("");
  }
  $$("[data-social]").forEach(function (ul) { ul.innerHTML = socialLinks(); });

  function contactLinks() {
    var p = D.person, rows = [];
    rows.push({ href: "mailto:" + p.email, label: "Email", text: p.email, icon: "mail" });
    if (isUrl(p.linkedin)) { rows.push({ href: p.linkedin, label: "LinkedIn", text: p.linkedin.replace(/^https?:\/\//, ""), icon: "linkedin", ext: true }); }
    if (isUrl(p.github)) { rows.push({ href: p.github, label: "GitHub", text: p.github.replace(/^https?:\/\//, ""), icon: "github", ext: true }); }
    if (p.phoneHref) { rows.push({ href: p.phoneHref, label: "Phone", text: p.phoneDisplay, icon: "phone" }); }
    return rows.map(function (r) {
      return '<li><a href="' + esc(r.href) + '"' + (r.ext ? ' target="_blank" rel="noopener noreferrer"' : "") + ">" +
        icon(r.icon) + "<span><small>" + r.label + "</small>" + esc(r.text) + "</span></a></li>";
    }).join("");
  }
  var cl = $("#contact-links");
  if (cl) { cl.innerHTML = contactLinks(); }

  function skillCard(s) {
    return '<article class="glass skill-card"><h3><span class="icon-tile">' + icon(s.icon) + "</span>" + esc(s.title) +
      '</h3><ul class="badges">' + s.items.map(badge).join("") + "</ul></article>";
  }

  var STATUS = {
    development: { label: "In Development", cls: "development" },
    completed: { label: "Completed", cls: "completed" }
  };

  function projectCard(p, idx) {
    var st = STATUS[p.status] || STATUS.completed;
    var fid = "features-" + (p.id || idx);
    var links = "";
    if (isUrl(p.github)) {
      links += '<a class="btn btn-small btn-outline" href="' + esc(p.github) + '" target="_blank" rel="noopener noreferrer">' + icon("github2") + 'GitHub<span class="sr-only"> repository for ' + esc(p.title) + "</span></a>";
    }
    if (isUrl(p.demo)) {
      links += '<a class="btn btn-small btn-primary" href="' + esc(p.demo) + '" target="_blank" rel="noopener noreferrer">' + icon("external") + 'Live Demo<span class="sr-only"> of ' + esc(p.title) + "</span></a>";
    }
    var media = p.image
      ? '<div class="project-media"><img src="' + esc(p.image) + '" alt="' + esc(p.imageAlt || "") + '" width="640" height="360" loading="lazy" decoding="async"><span class="status ' + st.cls + '">' + st.label + "</span></div>"
      : '<div class="project-media"><span class="status ' + st.cls + '">' + st.label + "</span></div>";
    return '<article class="glass project-card">' + media +
      '<div class="project-body"><h3>' + esc(p.title) + "</h3><p>" + esc(p.summary) + "</p>" +
      '<ul class="badges" aria-label="Technologies">' + p.tech.map(badge).join("") + "</ul>" +
      '<button class="toggle" type="button" aria-expanded="false" aria-controls="' + fid + '"><span>Key features</span>' + icon("chevron") + "</button>" +
      '<div class="features" id="' + fid + '"><div class="features-inner"><ul>' + p.features.map(function (f) { return "<li>" + esc(f) + "</li>"; }).join("") + "</ul></div></div>" +
      (links ? '<div class="project-links">' + links + "</div>" : "") +
      "</div></article>";
  }

  function serviceCard(s) {
    return '<article class="glass service-card"><span class="icon-tile">' + icon(s.icon) + "</span><h3>" + esc(s.title) + "</h3><p>" + esc(s.description) + "</p></article>";
  }

  function educationItem(e) {
    var done = e.status === "completed";
    var chip = '<span class="chip-status ' + (done ? "completed" : "in-progress") + '">' + (done ? "Completed" : "Status: In progress") + "</span>";
    var meta = [e.period, e.detail].filter(Boolean).join(" · ");
    return '<li class="glass timeline-item ' + (done ? "completed" : "in-progress") + '">' + chip +
      "<h3>" + esc(e.title) + '</h3><p class="org">' + esc(e.org) + ", " + esc(e.place) + "</p>" +
      (meta ? '<p class="meta">' + esc(meta) + "</p>" : "") + "</li>";
  }

  function mount(id, items, fn) { var el = document.getElementById(id); if (el) { el.innerHTML = items.map(fn).join(""); } }
  mount("skills-grid", D.skills, skillCard);
  mount("projects-grid", D.projects, projectCard);
  mount("services-grid", D.services, serviceCard);
  mount("education-list", D.education, educationItem);

  /* Expand / collapse project features */
  document.addEventListener("click", function (e) {
    var btn = e.target.closest ? e.target.closest(".toggle") : null;
    if (!btn) { return; }
    var open = btn.getAttribute("aria-expanded") === "true";
    btn.setAttribute("aria-expanded", String(!open));
    var panel = document.getElementById(btn.getAttribute("aria-controls"));
    if (panel) { panel.classList.toggle("open", !open); }
  });

  /* ---------- Header: scrolled state, mobile menu, active link ---------- */
  var header = $(".site-header");
  function onScroll() { header.classList.toggle("scrolled", window.scrollY > 8); }
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });

  var toggle = $(".nav-toggle"), nav = $("#nav");
  function setMenu(open) {
    nav.classList.toggle("open", open);
    toggle.setAttribute("aria-expanded", String(open));
    toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
  }
  toggle.addEventListener("click", function () { setMenu(!nav.classList.contains("open")); });
  $$("#nav a").forEach(function (a) { a.addEventListener("click", function () { setMenu(false); }); });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && nav.classList.contains("open")) { setMenu(false); toggle.focus(); }
  });
  window.addEventListener("resize", function () { if (window.innerWidth > 880) { setMenu(false); } });

  if ("IntersectionObserver" in window) {
    var links = $$(".nav-list a");
    var map = {};
    links.forEach(function (a) { map[a.getAttribute("href").slice(1)] = a; });
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting && map[en.target.id]) {
          links.forEach(function (l) { l.classList.remove("active"); l.removeAttribute("aria-current"); });
          map[en.target.id].classList.add("active");
          map[en.target.id].setAttribute("aria-current", "true");
        }
      });
    }, { rootMargin: "-45% 0px -50% 0px" });
    Object.keys(map).forEach(function (id) { var s = document.getElementById(id); if (s) { io.observe(s); } });
  }

  /* ---------- Direct email buttons ---------- */
  (function () {
    var email = D.person.email;
    var subject = encodeURIComponent("Hello " + D.person.name.split(" ")[0]);
    var app = $("#mail-app"), gm = $("#mail-gmail"), addr = $("#mail-address"), copy = $("#mail-copy");
    if (app) { app.href = "mailto:" + email + "?subject=" + subject; }
    if (gm) { gm.href = "https://mail.google.com/mail/?view=cm&fs=1&to=" + encodeURIComponent(email) + "&su=" + subject; }
    if (addr) { addr.textContent = email; }
    if (copy) {
      copy.addEventListener("click", function () {
        var done = function () { copy.textContent = "Copied"; setTimeout(function () { copy.textContent = "Copy address"; }, 2000); };
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(email).then(done, function () { copy.textContent = email; });
        } else { copy.textContent = email; }
      });
    }
  })();

  /* ---------- Hero neural-network canvas ---------- */
  var canvas = $("#neural-canvas");
  if (canvas && canvas.getContext) {
    var ctx = canvas.getContext("2d");
    var reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    var nodes = [], W = 0, H = 0, dpr = 1, raf = 0, visible = true;
    var mouse = { x: -999, y: -999 };
    var COLORS = ["59,130,255", "139,92,246", "34,211,238"];

    function size() {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      var r = canvas.getBoundingClientRect();
      W = r.width; H = r.height;
      canvas.width = Math.round(W * dpr); canvas.height = Math.round(H * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      var count = Math.max(22, Math.min(62, Math.round((W * H) / 24000)));
      nodes = [];
      for (var i = 0; i < count; i++) {
        nodes.push({
          x: Math.random() * W, y: Math.random() * H,
          vx: (Math.random() - .5) * .22, vy: (Math.random() - .5) * .22,
          r: Math.random() * 1.6 + .9, c: COLORS[i % 3]
        });
      }
    }

    function draw(step) {
      ctx.clearRect(0, 0, W, H);
      var link = Math.min(150, Math.max(105, W / 9));
      for (var i = 0; i < nodes.length; i++) {
        var a = nodes[i];
        if (step) {
          a.x += a.vx; a.y += a.vy;
          if (a.x < 0 || a.x > W) { a.vx *= -1; }
          if (a.y < 0 || a.y > H) { a.vy *= -1; }
        }
        for (var j = i + 1; j < nodes.length; j++) {
          var b = nodes[j], dx = a.x - b.x, dy = a.y - b.y, d = Math.sqrt(dx * dx + dy * dy);
          if (d < link) {
            ctx.strokeStyle = "rgba(" + a.c + "," + (0.22 * (1 - d / link)).toFixed(3) + ")";
            ctx.lineWidth = 1;
            ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke();
          }
        }
        var md = Math.hypot(a.x - mouse.x, a.y - mouse.y);
        var glow = md < 140 ? 1 - md / 140 : 0;
        ctx.fillStyle = "rgba(" + a.c + "," + (0.55 + glow * .45).toFixed(2) + ")";
        ctx.beginPath(); ctx.arc(a.x, a.y, a.r + glow * 2, 0, 6.2832); ctx.fill();
      }
    }

    function loop() {
      draw(true);
      raf = (visible && !document.hidden) ? requestAnimationFrame(loop) : 0;
    }
    function start() {
      cancelAnimationFrame(raf); raf = 0;
      if (reduce.matches) { draw(false); return; }
      loop();
    }

    size(); start();
    var rt;
    window.addEventListener("resize", function () {
      clearTimeout(rt);
      rt = setTimeout(function () { size(); start(); }, 150);
    });
    if (!reduce.matches) {
      canvas.parentElement.addEventListener("pointermove", function (e) {
        var r = canvas.getBoundingClientRect(); mouse.x = e.clientX - r.left; mouse.y = e.clientY - r.top;
      }, { passive: true });
      canvas.parentElement.addEventListener("pointerleave", function () { mouse.x = mouse.y = -999; });
    }
    if (reduce.addEventListener) { reduce.addEventListener("change", start); }
    document.addEventListener("visibilitychange", function () { if (!document.hidden && !raf) { start(); } });
    if ("IntersectionObserver" in window) {
      new IntersectionObserver(function (en) {
        visible = en[0].isIntersecting;
        if (visible && !raf && !reduce.matches) { start(); }
      }).observe(canvas);
    }
  }
})();
