(function () {
  function initSynSilkFooter() {
    const placeholder = document.getElementById("footer-placeholder");
    if (!placeholder) return;

    placeholder.innerHTML = `
      <footer class="site-footer" aria-label="Site footer">
        <div class="footer-container">
          <!-- Logo + Contact Us + Address -->
          <div class="footer-top">
            <div class="footer-left">
              <a href="index.html" class="footer-logo-link" aria-label="SynSilk Home">
                <img src="images/logo.jpg" alt="SynSilk Team Logo" class="footer-logo">
              </a>

              <div class="footer-contact">
                <h2 class="footer-heading">Contact Us</h2>
                
                <div class="footer-socials" aria-label="Social media">
                  <a href="https://www.instagram.com/c0c0.nut.wata?knvt=MWNjdjcyNjU5OWxtNg==" target="_blank" rel="noopener noreferrer" aria-label="Instagram" class="social-icon">
                    <svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                      <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
                      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
                      <p><a href="https://www.instagram.com/c0c0.nut.wata?knvt=MWNjdjcyNjU5OWxtNg==" target="_blank" rel="noopener noreferrer">c0c0.nut.wata</a></p>
                      <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
                    </svg>
                  </a>
                </div>
              </div>
            </div>

            <div class="footer-right">
              <div class="footer-address">
                <h2 class="footer-heading">Address</h2>
                <p>Manipal Institute of Technology</p>
                <p>Udupi-Karkala Road, Eshwar Nagar</p>
                <p>Manipal, Karnataka - 576104</p>
              </div>
            </div>
          </div>

          <!-- Sponsors -->
          <div class="footer-sponsors">
            <h2 class="footer-heading">Sponsors</h2>
            <div class="sponsor-logos">
              <img src="images/sponsor1.jpg" alt="Sponsor 1">
              <img src="images/sponsor2.jpg" alt="Sponsor 2">
              <img src="images/sponsor3.jpg" alt="Sponsor 3">
              <img src="images/sponsor4.jpg" alt="Sponsor 4">
              <img src="images/sponsor5.jpg" alt="Sponsor 5">
              <img src="images/sponsor6.jpg" alt="Sponsor 6">
            </div>
          </div>

          <!--  iGEM License + Repository -->
          <div class="footer-bottom">
            <p>
              &copy; 2026 - Content on this site is licensed under a
              <a href="https://creativecommons.org/licenses/by/4.0/" target="_blank" rel="noopener noreferrer">Creative Commons Attribution 4.0 International license</a>.
            </p>
            <p>
              The repository used to create this website is available at
              <a href="https://github.com/nikitabhonsale/mbm-red-team-taskphase-2026-27e" target="_blank" rel="noopener noreferrer">github.com/nikitabhonsale/mbm-red-team-taskphase-2026-27e</a>.
            </p>
          </div>
        </div>
      </footer>
    `;
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initSynSilkFooter);
  } else {
    initSynSilkFooter();
  }
})();