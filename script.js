(function () {
  function initTeamCarousel() {
    const carousel = document.querySelector(".team-carousel");
    const track = carousel?.querySelector(".carousel-track");
    const slides = Array.from(track?.querySelectorAll(".carousel-slide") || []);
    const dotsContainer = document.querySelector(".carousel-dots");

    if (!carousel || !track || slides.length === 0) return;

    const firstBtn = carousel.querySelector(".carousel-first");
    const prevBtn = carousel.querySelector(".carousel-prev");
    const nextBtn = carousel.querySelector(".carousel-next");
    const lastBtn = carousel.querySelector(".carousel-last");

    let currentIndex = 0;

    // Build dot buttons dynamically
    const dots = slides.map((_, idx) => {
      const dot = document.createElement("button");
      dot.type = "button";
      dot.className = "carousel-dot";
      dot.setAttribute("role", "tab");
      dot.setAttribute("aria-label", `Go to team photo ${idx + 1}`);
      dot.addEventListener("click", () => goToSlide(idx));
      dotsContainer?.appendChild(dot);
      return dot;
    });

    function goToSlide(index) {
      currentIndex = (index + slides.length) % slides.length;
      track.style.transform = `translateX(-${currentIndex * 100}%)`;

      dots.forEach((dot, idx) => {
        const isActive = idx === currentIndex;
        dot.classList.toggle("is-active", isActive);
        dot.setAttribute("aria-selected", String(isActive));
      });
    }

    firstBtn?.addEventListener("click", () => goToSlide(0));
    lastBtn?.addEventListener("click", () => goToSlide(slides.length - 1));
    prevBtn?.addEventListener("click", () => goToSlide(currentIndex - 1));
    nextBtn?.addEventListener("click", () => goToSlide(currentIndex + 1));

    // Support left/right arrow keys when focused inside the carousel
    carousel.addEventListener("keydown", (e) => {
      if (e.key === "ArrowLeft") goToSlide(currentIndex - 1);
      if (e.key === "ArrowRight") goToSlide(currentIndex + 1);
    });

    goToSlide(0);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initTeamCarousel);
  } else {
    initTeamCarousel();
  }
})();