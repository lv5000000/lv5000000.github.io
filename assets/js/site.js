/* Louis Verbeke — portfolio
   Small progressive enhancements; the site works without JavaScript. */
(() => {
  "use strict";

  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  const header = document.querySelector("[data-header]");
  const clamp = (v, lo, hi) => Math.min(hi, Math.max(lo, v));

  /* ------------------------------------------------------------------ *
   * Header: border when scrolled, mobile menu, "do the links fit?"      *
   * ------------------------------------------------------------------ */
  const nav = document.getElementById("site-nav");
  const menuButton = header && header.querySelector(".menu-button");

  function setMenu(open) {
    if (!header || !menuButton) return;
    header.classList.toggle("menu-open", open);
    menuButton.setAttribute("aria-expanded", String(open));
  }

  function fitNav() {
    if (!header || !nav) return;
    const wasOpen = header.classList.contains("menu-open");
    header.classList.remove("nav-mobile");
    let mobile = window.innerWidth <= 800;
    if (!mobile) {
      const list = nav.querySelector(".nav-list");
      mobile = list && list.scrollWidth > nav.clientWidth + 1;
    }
    header.classList.toggle("nav-mobile", mobile);
    if (!mobile && wasOpen) setMenu(false);
    // In the mobile menu the project list is always expanded.
    const pm = header.querySelector(".project-menu");
    if (pm) pm.open = mobile;
  }

  if (menuButton) {
    menuButton.addEventListener("click", () =>
      setMenu(!header.classList.contains("menu-open")),
    );
    nav.addEventListener("click", (e) => {
      if (e.target.closest("a")) setMenu(false);
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") setMenu(false);
    });
  }

  function onScrollHeader() {
    if (header) header.classList.toggle("is-scrolled", window.scrollY > 4);
  }

  /* ------------------------------------------------------------------ *
   * Hero name docks into the header while scrolling (homepage only)     *
   * ------------------------------------------------------------------ */
  const heroName = document.querySelector("[data-hero-name]");
  const wordmark = document.querySelector("[data-wordmark]");
  const wordmarkText = wordmark && wordmark.querySelector(".wordmark-text");
  let dock = null;

  function measureDock() {
    if (!heroName || !wordmarkText) return;
    heroName.style.transform = "";
    const r = heroName.getBoundingClientRect();
    const slot = wordmarkText.getBoundingClientRect();
    const about = document.getElementById("about-me");
    const headerH = header.offsetHeight;
    const top0 = r.top + window.scrollY;
    let distance = 150;
    if (window.innerWidth > 580 && about) {
      const aboutTop = about.getBoundingClientRect().top + window.scrollY;
      distance = Math.max(150, aboutTop - headerH);
    }
    dock = {
      top0,
      left0: r.left,
      height: r.height,
      dx: slot.left - r.left,
      slotTop: slot.top - (header.getBoundingClientRect().top || 0),
      scale: slot.width / r.width,
      distance,
      headerH,
    };
    updateDock();
  }

  function updateDock() {
    if (!dock) return;
    const y = window.scrollY;
    let p;
    if (reduceMotion.matches) {
      p = y > dock.top0 + dock.height - dock.headerH ? 1 : 0;
      heroName.style.transform = "";
    } else {
      p = clamp(y / dock.distance, 0, 1);
      const e = p < 0.5 ? 2 * p * p : 1 - Math.pow(-2 * p + 2, 2) / 2;
      const naturalTop = dock.top0 - y;
      const desiredTop = dock.top0 + (dock.slotTop - dock.top0) * e;
      const s = 1 + (dock.scale - 1) * e;
      heroName.style.transform =
        p >= 1
          ? ""
          : `translate3d(${(dock.dx * e).toFixed(2)}px, ${(desiredTop - naturalTop).toFixed(2)}px, 0) scale(${s.toFixed(4)})`;
    }
    const docked = p >= 1;
    heroName.classList.toggle("is-docked", docked);
    heroName.style.pointerEvents = p > 0 ? "none" : "";
    wordmark.classList.toggle("is-docking", !docked);
    header.classList.toggle("is-hero-hidden", !docked);
  }

  /* ------------------------------------------------------------------ *
   * Scroll-spy for the homepage nav                                     *
   * ------------------------------------------------------------------ */
  const spyLinks = [...document.querySelectorAll("[data-spy]")];
  if (spyLinks.length && "IntersectionObserver" in window) {
    const byId = new Map(spyLinks.map((a) => [a.dataset.spy, a]));
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          spyLinks.forEach((a) => {
            a.classList.remove("active");
            a.removeAttribute("aria-current");
          });
          const link = byId.get(entry.target.id);
          if (link) {
            link.classList.add("active");
            link.setAttribute("aria-current", "true");
          }
        });
      },
      { rootMargin: "-45% 0px -54% 0px" },
    );
    byId.forEach((_, id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
  }

  /* ------------------------------------------------------------------ *
   * Animated <details> (CV rows, "earlier" groups, technical notes)     *
   * ------------------------------------------------------------------ */
  const EASE = "cubic-bezier(0.22, 1, 0.36, 1)";

  document
    .querySelectorAll("details.cv-row, details.cv-more, details.technical-notes")
    .forEach((details) => {
      const summary = details.querySelector(":scope > summary");
      if (!summary) return;
      let anim = null;

      summary.addEventListener("click", (e) => {
        if (e.target.closest("a")) return; // a link in the row: just follow it
        if (reduceMotion.matches || !details.animate) return;
        e.preventDefault();
        if (anim) anim.cancel();
        const start = details.offsetHeight;
        const opening = !details.open;
        if (opening) details.open = true;
        const end = opening ? details.offsetHeight : summary.offsetHeight;
        details.style.overflow = "hidden";
        anim = details.animate(
          { height: [`${start}px`, `${end}px`] },
          { duration: 360, easing: EASE },
        );
        const done = () => {
          if (!opening) details.open = false;
          details.style.overflow = "";
          anim = null;
        };
        anim.onfinish = done;
        anim.oncancel = () => {
          details.style.overflow = "";
          anim = null;
        };
      });
    });

  document.querySelectorAll(".cv-close").forEach((btn) => {
    btn.addEventListener("click", () => {
      const more = btn.closest("details.cv-more");
      if (!more) return;
      more.open = false;
      more.scrollIntoView({ block: "nearest", behavior: reduceMotion.matches ? "auto" : "smooth" });
    });
  });

  /* ------------------------------------------------------------------ *
   * Project menu dropdown: close on outside click / Escape              *
   * ------------------------------------------------------------------ */
  const projectMenu = document.querySelector(".project-menu");
  if (projectMenu) {
    document.addEventListener("click", (e) => {
      if (header.classList.contains("nav-mobile")) return;
      if (!projectMenu.contains(e.target)) projectMenu.open = false;
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && !header.classList.contains("nav-mobile")) projectMenu.open = false;
    });
  }

  /* ------------------------------------------------------------------ *
   * Ongoing durations: recompute "N yrs M mos" from data-duration-start *
   * ------------------------------------------------------------------ */
  function formatDuration(months) {
    if (months <= 0) return "Upcoming";
    const y = Math.floor(months / 12);
    const m = months % 12;
    const parts = [];
    if (y) parts.push(`${y} yr${y > 1 ? "s" : ""}`);
    if (m) parts.push(`${m} mo${m > 1 ? "s" : ""}`);
    return parts.join(" ");
  }

  const now = new Date();
  document.querySelectorAll("[data-duration-start]").forEach((el) => {
    const [y, m] = el.dataset.durationStart.split("-").map(Number);
    const months = (now.getFullYear() - y) * 12 + (now.getMonth() + 1 - m) + 1;
    const icon = el.querySelector("svg");
    el.textContent = formatDuration(months);
    if (icon) el.prepend(icon);
  });

  /* ------------------------------------------------------------------ *
   * Looping videos (video(..., loop=True)): no autoplay for reduced motion *
   * ------------------------------------------------------------------ */
  document.querySelectorAll("video[data-loop]").forEach((v) => {
    const apply = () => {
      if (reduceMotion.matches) {
        v.pause();
        v.controls = true;
      } else {
        v.controls = false;
        v.play().catch(() => {});
      }
    };
    apply();
    if (reduceMotion.addEventListener) reduceMotion.addEventListener("change", apply);
  });

  /* ------------------------------------------------------------------ *
   * "Back to overview" lands on the project card, centred              *
   * ------------------------------------------------------------------ */
  function centreCard() {
    const hash = decodeURIComponent(location.hash || "");
    if (!hash.startsWith("#portfolio-")) return;
    const card = document.getElementById(hash.slice(1));
    if (card && card.classList.contains("project-card")) {
      card.scrollIntoView({ block: "center" });
    }
  }

  /* ------------------------------------------------------------------ *
   * Wire up                                                             *
   * ------------------------------------------------------------------ */
  let ticking = false;
  window.addEventListener(
    "scroll",
    () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        onScrollHeader();
        updateDock();
        ticking = false;
      });
    },
    { passive: true },
  );

  let resizeTimer;
  window.addEventListener("resize", () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(() => {
      fitNav();
      measureDock();
    }, 80);
  });

  fitNav();
  onScrollHeader();
  measureDock();
  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(() => {
      fitNav();
      measureDock();
    });
  }
  window.addEventListener("load", () => {
    measureDock();
    centreCard();
  });
})();
