(function () {
  function slugify(text) {
    return text
      .toLowerCase()
      .trim()
      .replace(/[^\w\s-]/g, "")
      .replace(/\s+/g, "-")
      .replace(/-+/g, "-");
  }

  function getScrollTop() {
    return Math.max(
      0,
      window.scrollY ||
        window.pageYOffset ||
        document.documentElement.scrollTop ||
        document.body.scrollTop ||
        0
    );
  }

  function getNavbarHeight() {
    const navbar = document.querySelector("nav.navbar");
    return navbar ? navbar.offsetHeight || 70 : 70;
  }

  function initSynSilkTOC() {
    const placeholder = document.getElementById("toc-placeholder");
    if (!placeholder) return;

    const container =
      document.querySelector(".page-layout main") ||
      document.querySelector(".page-layout section") ||
      document.querySelector("main") ||
      document.body;

    const headings = Array.from(container.querySelectorAll("h2, h3")).filter(
      (el) => !el.closest("#toc-placeholder") && el.textContent.trim()
    );

    if (headings.length < 2) {
      placeholder.style.display = "none";
      return;
    }

    placeholder.style.display = "";
    placeholder.innerHTML = "";

    const usedIds = new Set(
      Array.from(document.querySelectorAll("[id]")).map((el) => el.id)
    );

    const list = document.createElement("ul");
    list.className = "toc-list";

    headings.forEach((heading) => {
      if (!heading.id) {
        let base = slugify(heading.textContent) || "section";
        let unique = base;
        let i = 2;
        while (usedIds.has(unique)) {
          unique = `${base}-${i++}`;
        }
        heading.id = unique;
        usedIds.add(unique);
      }

      const li = document.createElement("li");
      li.className = heading.tagName === "H3" ? "toc-item toc-item--sub" : "toc-item";

      const link = document.createElement("a");
      link.href = `#${heading.id}`;
      link.textContent = heading.textContent.trim();
      link.dataset.target = heading.id;

      li.appendChild(link);
      list.appendChild(li);
    });

    const mobileQuery = window.matchMedia("(max-width: 959px)");
    let ignoreScrollUntil = 0;
    let lastScrollY = getScrollTop();
    let ticking = false;

    placeholder.innerHTML = `
      <button type="button" class="toc-toggle" aria-expanded="false">
        On this page
      </button>
    `;
    placeholder.appendChild(list);

    const toggleBtn = placeholder.querySelector(".toc-toggle");
    const links = Array.from(placeholder.querySelectorAll("a"));

    function setCollapsed(collapsed) {
      placeholder.classList.toggle("is-collapsed", collapsed);
      if (toggleBtn) toggleBtn.setAttribute("aria-expanded", String(!collapsed));
    }

    function setActiveLink(id) {
      links.forEach((a) => a.classList.toggle("is-active", a.dataset.target === id));
    }

    // Start collapsed on mobile so it never blocks the page, open on desktop
    setCollapsed(mobileQuery.matches);

    if (toggleBtn) {
      toggleBtn.addEventListener("click", () => {
        if (!mobileQuery.matches) return;
        const willCollapse = !placeholder.classList.contains("is-collapsed");
        setCollapsed(willCollapse);
        placeholder.classList.remove("toc--hidden");
        // Ignore the minor scroll shift caused by expanding/collapsing
        ignoreScrollUntil = Date.now() + 350;
        lastScrollY = getScrollTop();
      });
    }

    // Smooth scroll with full navbar height reserved
    links.forEach((link) => {
      link.addEventListener("click", (e) => {
        const targetId = link.dataset.target;
        const targetEl = targetId ? document.getElementById(targetId) : null;
        if (!targetEl) return;

        e.preventDefault();

        const offset = getNavbarHeight() + 24;
        const targetY =
          targetEl.getBoundingClientRect().top + getScrollTop() - offset;

        ignoreScrollUntil = Date.now() + 800;

        window.scrollTo({
          top: Math.max(0, targetY),
          behavior: "smooth",
        });

        history.replaceState(null, "", `#${targetId}`);
        setActiveLink(targetId);

        if (mobileQuery.matches) {
          setCollapsed(true);
          placeholder.classList.add("toc--hidden");
        }
      });
    });

    function updateMobileScrollState() {
      const navbar = document.querySelector("nav.navbar");
      const navHeight = getNavbarHeight();
      const navHidden = navbar ? navbar.classList.contains("navbar--hidden") : false;

      placeholder.style.setProperty("--toc-top", navHidden ? "12px" : `${navHeight + 12}px`);

      if (!mobileQuery.matches) {
        placeholder.classList.remove("toc--hidden");
        setCollapsed(false);
        lastScrollY = getScrollTop();
        return;
      }

      if (Date.now() < ignoreScrollUntil) {
        lastScrollY = getScrollTop();
        return;
      }

      const currentScrollY = getScrollTop();
      const diff = currentScrollY - lastScrollY;
      const isOpen = !placeholder.classList.contains("is-collapsed");

      // Never hide the TOC while the user has the dropdown open
      if (isOpen) {
        placeholder.classList.remove("toc--hidden");
        lastScrollY = currentScrollY;
        return;
      }

      if (currentScrollY <= navHeight + 20) {
        placeholder.classList.remove("toc--hidden");
      } else if (diff > 18) {
        placeholder.classList.add("toc--hidden");
      } else if (diff < -18) {
        placeholder.classList.remove("toc--hidden");
      }

      lastScrollY = currentScrollY;
    }

    function onScroll() {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          updateMobileScrollState();
          ticking = false;
        });
        ticking = true;
      }
    }

    window.addEventListener("scroll", onScroll, { passive: true });
    mobileQuery.addEventListener("change", () => {
      setCollapsed(mobileQuery.matches);
      updateMobileScrollState();
    });
    updateMobileScrollState();

    // Highlight active section while scrolling
    if ("IntersectionObserver" in window) {
      const observer = new IntersectionObserver(
        (entries) => {
          const visible = entries
            .filter((e) => e.isIntersecting)
            .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
          if (visible.length > 0) {
            setActiveLink(visible[0].target.id);
          }
        },
        { rootMargin: "-18% 0px -70% 0px", threshold: 0 }
      );

      headings.forEach((h) => observer.observe(h));
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initSynSilkTOC);
  } else {
    initSynSilkTOC();
  }
})();