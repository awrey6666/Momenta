/**
 * Momenta brand site — header, drawer, reveals, mobile dock
 */
(() => {
  "use strict";

  const nav = document.getElementById("siteHeader");
  const toggle = document.getElementById("navToggle");
  const drawer = document.getElementById("navDrawer");
  const dock = document.getElementById("mobileDock");
  const hero = document.getElementById("top");
  const navLinks = document.querySelectorAll(".site-nav__link[data-section]");
  let lastFocus = null;

  function setNavOpen(open) {
    if (!drawer || !nav || !toggle) return;

    if (open) {
      lastFocus = document.activeElement;
      drawer.hidden = false;
      void drawer.offsetWidth;
      drawer.classList.add("is-open");
      nav.classList.add("is-open");
      toggle.setAttribute("aria-expanded", "true");
      toggle.setAttribute("aria-label", "Փակել մենյուն");
      document.body.style.overflow = "hidden";
      drawer.querySelector(".nav-drawer__close")?.focus();
    } else {
      drawer.classList.remove("is-open");
      nav.classList.remove("is-open");
      toggle.setAttribute("aria-expanded", "false");
      toggle.setAttribute("aria-label", "Բացել մենյուն");
      document.body.style.overflow = "";

      const hide = () => {
        if (!drawer.classList.contains("is-open")) {
          drawer.hidden = true;
        }
        drawer.removeEventListener("transitionend", hide);
      };
      drawer.addEventListener("transitionend", hide);
      window.setTimeout(() => {
        if (!drawer.classList.contains("is-open")) drawer.hidden = true;
      }, 500);

      if (lastFocus && typeof lastFocus.focus === "function") {
        lastFocus.focus();
      } else {
        toggle.focus();
      }
    }
  }

  toggle?.addEventListener("click", () => {
    const open = !drawer?.classList.contains("is-open");
    setNavOpen(open);
  });

  drawer?.querySelectorAll("[data-close-nav]").forEach((el) => {
    el.addEventListener("click", () => setNavOpen(false));
  });

  drawer?.querySelectorAll("[data-nav-link]").forEach((link) => {
    link.addEventListener("click", () => setNavOpen(false));
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && drawer?.classList.contains("is-open")) {
      setNavOpen(false);
    }
  });

  function updateChrome() {
    const y = window.scrollY;
    const isMobile = window.innerWidth < 768;
    nav?.classList.toggle("is-scrolled", y > 16);

    if (!dock || !hero) {
      document.body.classList.remove("has-dock");
      return;
    }

    const heroBottom = hero.offsetTop + hero.offsetHeight;
    const pastHero = y > heroBottom - window.innerHeight * 0.45;
    const contact = document.getElementById("contact");
    const nearContact = contact
      ? contact.getBoundingClientRect().top < window.innerHeight * 0.7
      : window.innerHeight + y >= document.documentElement.scrollHeight - 140;
    const menuOpen = drawer?.classList.contains("is-open");
    const showDock = pastHero && !nearContact && !menuOpen && isMobile;

    dock.classList.toggle("is-visible", showDock);
    document.body.classList.toggle("has-dock", showDock);
  }

  window.addEventListener("scroll", updateChrome, { passive: true });
  window.addEventListener("resize", updateChrome, { passive: true });
  updateChrome();

  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener("click", (e) => {
      const id = anchor.getAttribute("href");
      if (!id || id === "#") return;
      const target = document.querySelector(id);
      if (!target) return;
      e.preventDefault();
      setNavOpen(false);
      window.setTimeout(() => {
        const offset = nav ? nav.offsetHeight + 8 : 0;
        const top = target.getBoundingClientRect().top + window.scrollY - offset;
        window.scrollTo({ top, behavior: "smooth" });
      }, 50);
    });
  });

  const sectionIds = ["about", "services", "work", "date", "process", "contact"];
  const sections = sectionIds
    .map((id) => document.getElementById(id))
    .filter(Boolean);

  if ("IntersectionObserver" in window && navLinks.length && sections.length) {
    const spy = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const id = entry.target.id;
          navLinks.forEach((link) => {
            link.classList.toggle("is-active", link.dataset.section === id);
          });
        });
      },
      { rootMargin: "-35% 0px -55% 0px", threshold: 0 }
    );
    sections.forEach((section) => spy.observe(section));
  }

  const reveals = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -6% 0px" }
    );
    reveals.forEach((el) => io.observe(el));
  } else {
    reveals.forEach((el) => el.classList.add("is-visible"));
  }
})();
