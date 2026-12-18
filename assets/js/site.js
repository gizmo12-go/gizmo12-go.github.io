// Mobile menu, active section highlighting, and number counters.
(function () {
  var toggle = document.querySelector(".nav-toggle");
  var nav = document.getElementById("site-nav");
  if (toggle && nav) {
    toggle.addEventListener("click", function () {
      var open = toggle.getAttribute("aria-expanded") !== "true";
      nav.classList.toggle("is-open", open);
      toggle.setAttribute("aria-expanded", String(open));
    });
    nav.addEventListener("click", function (e) {
      if (e.target.closest("a")) { nav.classList.remove("is-open"); toggle.setAttribute("aria-expanded", "false"); }
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && toggle.getAttribute("aria-expanded") === "true") {
        nav.classList.remove("is-open"); toggle.setAttribute("aria-expanded", "false"); toggle.focus();
      }
    });
  }

  // Highlight the pill for the section in view (home page only).
  var links = Array.prototype.slice.call(document.querySelectorAll('.site-nav a[href^="#"]'));
  if (links.length && "IntersectionObserver" in window) {
    var byId = {};
    links.forEach(function (a) { byId[a.getAttribute("href").slice(1)] = a; });
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting && byId[en.target.id]) {
          links.forEach(function (a) { a.classList.remove("is-active"); a.removeAttribute("aria-current"); });
          byId[en.target.id].classList.add("is-active");
          byId[en.target.id].setAttribute("aria-current", "location");
        }
      });
    }, { rootMargin: "-45% 0px -50% 0px" });
    Object.keys(byId).forEach(function (id) { var s = document.getElementById(id); if (s) io.observe(s); });
  }

  // Count up to the real number already in the page. Skipped for reduced motion.
  var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var counters = document.querySelectorAll("[data-count]");
  if (!reduce && counters.length && "IntersectionObserver" in window) {
    var co = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (!en.isIntersecting) return;
        co.unobserve(en.target);
        var el = en.target, end = parseInt(el.getAttribute("data-count"), 10), suffix = el.getAttribute("data-suffix") || "";
        var start = null, dur = 1200;
        function tick(t) {
          if (!start) start = t;
          var p = Math.min((t - start) / dur, 1), v = Math.round(end * (1 - Math.pow(1 - p, 3)));
          el.textContent = v.toLocaleString("en-US") + suffix;
          if (p < 1) requestAnimationFrame(tick);
        }
        requestAnimationFrame(tick);
      });
    }, { threshold: 0.6 });
    counters.forEach(function (c) { co.observe(c); });
  }

  // Click-to-play YouTube. Without JavaScript the link opens the video on YouTube.
  document.addEventListener("click", function (e) {
    var a = e.target.closest && e.target.closest(".yt-lite");
    if (!a) return;
    e.preventDefault();
    var f = document.createElement("iframe");
    f.src = a.getAttribute("data-embed");
    f.title = a.getAttribute("data-title") || "Video";
    f.allow = "autoplay; encrypted-media; picture-in-picture";
    f.allowFullscreen = true;
    f.referrerPolicy = "strict-origin-when-cross-origin";
    a.replaceWith(f);
    f.focus();
  });

  // Click-to-enlarge for screenshots and diagrams on case study and sample pages.
  var zoomables = document.querySelectorAll(".cs-media img, .prose img, .gallery img, .course-thumb img, .doc-page img, .doc-single img");
  if (zoomables.length && typeof HTMLDialogElement === "function") {
    var dlg = document.createElement("dialog");
    dlg.className = "lightbox";
    dlg.setAttribute("aria-label", "Enlarged image");
    dlg.innerHTML = '<button class="lightbox-close" type="button">Close</button><img alt=""><p></p>';
    document.body.appendChild(dlg);
    var big = dlg.querySelector("img"), cap = dlg.querySelector("p"), opener = null;
    var close = function () { dlg.close(); };
    dlg.querySelector(".lightbox-close").addEventListener("click", close);
    dlg.addEventListener("click", function (e) { if (e.target === dlg) close(); });
    dlg.addEventListener("close", function () { big.removeAttribute("src"); if (opener) opener.focus(); });
    var open = function (img, from) {
      opener = from || img;
      big.src = img.currentSrc || img.src;
      big.alt = img.alt || "";
      cap.textContent = img.alt || "";
      cap.hidden = !img.alt;
      dlg.showModal();
    };
    Array.prototype.forEach.call(zoomables, function (img) {
      var link = img.closest("a");
      if (link && /\.(webp|png|jpe?g)$/i.test(link.getAttribute("href") || "")) {
        // A link straight to the image file: show it enlarged instead of leaving the page.
        link.setAttribute("aria-label", "Enlarge image" + (img.alt ? ": " + img.alt : ""));
        link.addEventListener("click", function (e) { e.preventDefault(); opener = link; open(img, link); });
        img.classList.add("zoomable");
        return;
      }
      if (link || !img.alt) return;
      img.classList.add("zoomable");
      img.tabIndex = 0;
      img.setAttribute("role", "button");
      img.setAttribute("aria-label", "Enlarge image" + (img.alt ? ": " + img.alt : ""));
      img.addEventListener("click", function () { open(img); });
      img.addEventListener("keydown", function (e) {
        if (e.key === "Enter" || e.key === " ") { e.preventDefault(); open(img); }
      });
    });
  }

  // Document viewers: Previous / Next buttons, page counter, arrow keys.
  Array.prototype.forEach.call(document.querySelectorAll(".doc-viewer"), function (v) {
    var track = v.querySelector(".doc-track"), pages = track.children, n = pages.length;
    var prev = v.querySelector(".doc-prev"), next = v.querySelector(".doc-next"), num = v.querySelector(".doc-count b");
    var step = function () { return n > 1 ? pages[1].offsetLeft - pages[0].offsetLeft : track.clientWidth; };
    var current = function () { return Math.max(0, Math.min(n - 1, Math.round(track.scrollLeft / step()))); };
    var idx = 0, moving = false, t = null;
    var show = function (i) { num.textContent = i + 1; prev.disabled = i === 0; next.disabled = i === n - 1; };
    // Keep our own page index so quick repeated presses each move one page.
    var go = function (i) {
      idx = Math.max(0, Math.min(n - 1, i)); moving = true; show(idx);
      track.scrollTo({ left: idx * step(), behavior: reduce ? "auto" : "smooth" });
    };
    var sync = function () { moving = false; idx = current(); show(idx); };
    prev.addEventListener("click", function () { go(idx - 1); });
    next.addEventListener("click", function () { go(idx + 1); });
    track.addEventListener("keydown", function (e) {
      if (e.key === "ArrowRight") { e.preventDefault(); go(idx + 1); }
      else if (e.key === "ArrowLeft") { e.preventDefault(); go(idx - 1); }
      else if (e.key === "Home") { e.preventDefault(); go(0); }
      else if (e.key === "End") { e.preventDefault(); go(n - 1); }
    });
    track.addEventListener("scroll", function () { clearTimeout(t); t = setTimeout(sync, 120); }, { passive: true });
    window.addEventListener("resize", sync);
    sync();
  });
})();
