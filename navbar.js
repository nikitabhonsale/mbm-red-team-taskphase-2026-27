(function () {
  function initSynSilkNavbar() {
    const placeholder = document.getElementById("navbar-placeholder");
    if (!placeholder) return;

    const navItemsHTML = `
      <a href="index.html" data-page="index.html">Home</a>
      <div class="dropdown">
        <a href="#" class="dropdown-trigger" aria-expanded="false">Project &#9660;</a>
        <div class="dropdown-content">
          <a href="Description.html" data-page="Description.html">Description</a>
          <a href="Design.html" data-page="Design.html">Design</a>
          <a href="Engineering.html" data-page="Engineering.html">Engineering</a>
          <a href="ProofOfConcept.html" data-page="ProofOfConcept.html">Proof of Concept</a>
          <a href="Results.html" data-page="Results.html">Results</a>
          <a href="Implementation.html" data-page="Implementation.html">Implementation</a>
          <a href="Safety.html" data-page="Safety.html">Safety</a>
          <a href="Contribution.html" data-page="Contribution.html">Contribution</a>
        </div>
      </div>
      <div class="dropdown">
        <a href="#" class="dropdown-trigger" aria-expanded="false">Wet Lab &#9660;</a>
        <div class="dropdown-content">
          <a href="Notebook.html" data-page="Notebook.html">Notebook</a>
          <a href="LabSafety.html" data-page="LabSafety.html">Lab Safety</a>
          <a href="Experiment.html" data-page="Experiment.html">Experiment</a>
        </div>
      </div>
      <div class="dropdown">
        <a href="#" class="dropdown-trigger" aria-expanded="false">Dry Lab &#9660;</a>
        <div class="dropdown-content">
          <a href="Model.html" data-page="Model.html">Model</a>
          <a href="Software.html" data-page="Software.html">Software</a>
        </div>
      </div>
      <div class="dropdown">
        <a href="#" class="dropdown-trigger" aria-expanded="false">Engagement &#9660;</a>
        <div class="dropdown-content">
          <a href="HP.html" data-page="HP.html">Human Practices</a>
          <a href="Sustainability.html" data-page="Sustainability.html">Sustainability</a>
          <a href="Collaboration.html" data-page="Collaboration.html">Collaboration</a>
        </div>
      </div>
      <div class="dropdown">
        <a href="#" class="dropdown-trigger" aria-expanded="false">Team &#9660;</a>
        <div class="dropdown-content">
          <a href="Team.html" data-page="Team.html">Team</a>
          <a href="Sponsors.html" data-page="Sponsors.html">Sponsors</a>
        </div>
      </div>
    `;

    placeholder.innerHTML = `
      <nav class="navbar" aria-label="Primary navigation">
        <div class="nav-title">SynSilk</div>

        <div class="nav-links">
          ${navItemsHTML}
        </div>

        <div class="mobile-overflow">
          <button
            type="button"
            class="dots-btn"
            id="overflowToggle"
            aria-label="Open navigation menu"
            aria-expanded="false"
          >
            &#8942;
          </button>
          <div class="mobile-menu" id="mobileMenu">
            ${navItemsHTML}
          </div>
        </div>
      </nav>
    `;

    const navbar = placeholder.querySelector("nav.navbar");

    // Highlight active page
    const currentPage = (window.location.pathname.split("/").pop() || "index.html").toLowerCase();
    placeholder.querySelectorAll("a[data-page]").forEach((link) => {
      if (link.getAttribute("data-page").toLowerCase() === currentPage) {
        link.classList.add("active");
        const parentDropdown = link.closest(".dropdown");
        if (parentDropdown) {
          const trigger = parentDropdown.querySelector(".dropdown-trigger");
          if (trigger) trigger.classList.add("active");
        }
      }
    });

    const overflowBtn = document.getElementById("overflowToggle");
    const mobileMenu = document.getElementById("mobileMenu");

    function closeDropdowns(exceptDropdown = null) {
      placeholder.querySelectorAll(".dropdown.is-open").forEach((drop) => {
        if (drop !== exceptDropdown) {
          drop.classList.remove("is-open");
          const trig = drop.querySelector(".dropdown-trigger");
          if (trig) trig.setAttribute("aria-expanded", "false");
        }
      });
    }

    function closeMobileMenu() {
      if (!mobileMenu || !overflowBtn) return;
      mobileMenu.classList.remove("is-open");
      overflowBtn.setAttribute("aria-expanded", "false");
    }

    if (overflowBtn && mobileMenu) {
      overflowBtn.addEventListener("click", (e) => {
        e.stopPropagation();
        const isOpen = mobileMenu.classList.toggle("is-open");
        overflowBtn.setAttribute("aria-expanded", String(isOpen));
      });
    }

    placeholder.querySelectorAll(".dropdown-trigger").forEach((trigger) => {
      trigger.addEventListener("click", (e) => {
        e.preventDefault();
        e.stopPropagation();
        const dropdown = trigger.closest(".dropdown");
        const willOpen = !dropdown.classList.contains("is-open");
        closeDropdowns(dropdown);
        dropdown.classList.toggle("is-open", willOpen);
        trigger.setAttribute("aria-expanded", String(willOpen));
      });
    });

    document.addEventListener("click", (e) => {
      if (!e.target.closest(".dropdown")) closeDropdowns();
      if (!e.target.closest(".mobile-overflow")) closeMobileMenu();
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        closeDropdowns();
        closeMobileMenu();
      }
    });

    // Hide on scroll down, show on scroll up
    function getScrollTop() {
      return Math.max(
        0,
        window.scrollY || window.pageYOffset || document.documentElement.scrollTop || document.body.scrollTop || 0
      );
    }

    let lastScrollY = getScrollTop();
    let ticking = false;

    function updateNavbarVisibility() {
      if (!navbar) return;
      const currentScrollY = getScrollTop();
      const navHeight = navbar.offsetHeight || 70;
      const diff = currentScrollY - lastScrollY;

      if (currentScrollY <= navHeight) {
        navbar.classList.remove("navbar--hidden");
      } else if (diff > 5) {
        navbar.classList.add("navbar--hidden");
        closeDropdowns();
        closeMobileMenu();
      } else if (diff < -5) {
        navbar.classList.remove("navbar--hidden");
      }

      lastScrollY = currentScrollY;
      ticking = false;
    }

    function onScroll() {
      if (!ticking) {
        window.requestAnimationFrame(updateNavbarVisibility);
        ticking = true;
      }
    }

    window.addEventListener("scroll", onScroll, { passive: true });
    document.addEventListener("scroll", onScroll, { passive: true });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initSynSilkNavbar);
  } else {
    initSynSilkNavbar();
  }
})();