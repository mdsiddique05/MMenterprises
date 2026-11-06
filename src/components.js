// Shared Navigation & Footer Components
// Injected into every page for consistency

const PHONE = '+918247475426';
const PHONE_DISPLAY = '+91 82474 75426';
const WA_LINK = `https://wa.me/918247475426?text=${encodeURIComponent('Hello MM Enterprises, I am interested in your services. Please share details.')}`;

export function getNavHTML(activePage = '') {
  return `
  <nav class="navbar" id="mainNav">
    <div class="container navbar-inner">
      <a href="/" class="brand">
        <img src="/images/mm_logo.jpeg" alt="MM Enterprises" class="brand-logo">
        <div class="brand-text">
          <div class="brand-name">MM Enterprises</div>
          <div class="brand-tagline">Quality Matters</div>
        </div>
      </a>

      <ul class="nav-links" id="navLinks">
        <li><a href="/" class="nav-link ${activePage === 'home' ? 'active' : ''}">Home</a></li>
        <li class="nav-item">
          <a href="/#services" class="nav-link ${activePage === 'products' ? 'active' : ''}">Products ▾</a>
          <div class="nav-dropdown">
            <a href="/products/ceiling-cloth-hangers.html" class="dropdown-link"><span class="dropdown-icon">👔</span> Ceiling Cloth Hangers</a>
            <a href="/products/invisible-grills.html" class="dropdown-link"><span class="dropdown-icon">🛡️</span> Invisible Safety Grills</a>
            <a href="/products/pigeon-nets.html" class="dropdown-link"><span class="dropdown-icon">🕊️</span> Anti-Pigeon Bird Nets</a>
            <a href="/products/mosquito-nets.html" class="dropdown-link"><span class="dropdown-icon">🦟</span> Mosquito Nets & Mesh</a>
            <a href="/products/shoe-racks.html" class="dropdown-link"><span class="dropdown-icon">👟</span> Metal Shoe Racks</a>
            <a href="/products/upvc-windows.html" class="dropdown-link"><span class="dropdown-icon">🪟</span> UPVC Windows & Doors</a>
          </div>
        </li>
        <li><a href="/gallery.html" class="nav-link ${activePage === 'gallery' ? 'active' : ''}">Gallery</a></li>
        <li><a href="/contact.html" class="nav-link ${activePage === 'contact' ? 'active' : ''}">Contact</a></li>
        <li><a href="/#faq" class="nav-link">FAQ</a></li>
      </ul>

      <div class="nav-actions" id="navActions">
        <a href="tel:${PHONE}" class="btn btn-outline btn-sm">📞 Call Now</a>
        <a href="${WA_LINK}" target="_blank" rel="noopener" class="btn btn-navy btn-sm">💬 WhatsApp Us</a>
      </div>

      <button class="mobile-toggle" id="mobileToggle" aria-label="Open menu">☰</button>
    </div>
  </nav>
  `;
}

export function getFooterHTML() {
  return `
  <footer class="footer">
    <div class="container footer-grid">
      <div class="footer-brand">
        <h3>MM Enterprises</h3>
        <p>Hyderabad's trusted home improvement experts — ceiling cloth drying hangers, invisible safety grills, pigeon nets, mosquito screens, metal shoe racks & UPVC window solutions. Quality matters.</p>
      </div>

      <div class="footer-col">
        <h4>Products</h4>
        <ul class="footer-links">
          <li><a href="/products/ceiling-cloth-hangers.html">Ceiling Cloth Hangers</a></li>
          <li><a href="/products/invisible-grills.html">Invisible Safety Grills</a></li>
          <li><a href="/products/pigeon-nets.html">Anti-Pigeon Nets</a></li>
          <li><a href="/products/mosquito-nets.html">Mosquito Screens</a></li>
          <li><a href="/products/shoe-racks.html">Metal Shoe Racks</a></li>
          <li><a href="/products/upvc-windows.html">UPVC Windows</a></li>
        </ul>
      </div>

      <div class="footer-col">
        <h4>Quick Links</h4>
        <ul class="footer-links">
          <li><a href="/gallery.html">Installation Gallery</a></li>
          <li><a href="/contact.html">Contact Us</a></li>
          <li><a href="/#faq">FAQ</a></li>
          <li><a href="/#areas">Areas Served</a></li>
          <li><a href="/#process">How It Works</a></li>
        </ul>
      </div>

      <div class="footer-col">
        <h4>Contact Us</h4>
        <ul class="footer-links" style="gap:14px;">
          <li>📞 <a href="tel:${PHONE}">Call Now: ${PHONE_DISPLAY}</a></li>
          <li>💬 <a href="${WA_LINK}" target="_blank" rel="noopener">WhatsApp Us</a></li>
          <li>📍 Hyderabad, Telangana</li>
        </ul>
      </div>
    </div>

    <div class="container footer-bottom">
      <div>© ${new Date().getFullYear()} MM Enterprises. All rights reserved.</div>
      <div style="display:flex;gap:12px;">
        <a href="${WA_LINK}" target="_blank" rel="noopener" style="color:#25d366;">WhatsApp</a>
        <a href="tel:${PHONE}" style="color:var(--gold);">Call Us</a>
      </div>
    </div>
  </footer>

  <!-- Floating WhatsApp -->
  <a href="${WA_LINK}" target="_blank" rel="noopener" class="float-wa" aria-label="Chat on WhatsApp">
    <svg viewBox="0 0 24 24" fill="currentColor"><path d="M12.04 2c-5.46 0-9.91 4.45-9.91 9.91 0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.816 9.816 0 0012.04 2zm.01 1.67c2.2 0 4.26.86 5.82 2.41a8.17 8.17 0 012.41 5.83c0 4.54-3.7 8.24-8.24 8.24-1.42 0-2.82-.37-4.05-1.07l-.29-.17-3.01.79.8-2.93-.19-.3a8.177 8.177 0 01-1.25-4.56c0-4.54 3.7-8.24 8.24-8.24zm4.52 11.66c-.25-.12-1.47-.72-1.7-.81-.23-.08-.39-.12-.56.12-.17.25-.64.81-.79.97-.14.17-.29.19-.54.06-.25-.12-1.05-.39-2-1.23-.74-.66-1.23-1.47-1.38-1.72-.14-.25-.02-.38.11-.5.11-.11.25-.29.37-.43.12-.14.17-.25.25-.41.08-.17.04-.31-.02-.43s-.56-1.34-.76-1.84c-.2-.48-.4-.42-.56-.43h-.48c-.17 0-.43.06-.66.31-.23.25-.87.85-.87 2.07 0 1.22.89 2.4 1.01 2.57.12.17 1.75 2.67 4.23 3.75.59.25 1.05.41 1.41.52.59.19 1.13.16 1.56.1.48-.07 1.47-.6 1.68-1.18.21-.58.21-1.07.15-1.18-.06-.11-.22-.18-.47-.3z"/></svg>
    <span>Chat with Us</span>
  </a>

  <!-- Mobile Sticky Bar -->
  <div class="mobile-cta-bar">
    <div class="mobile-cta-grid">
      <a href="tel:${PHONE}" class="btn btn-outline-navy" style="padding:10px;">📞 Call Now</a>
      <a href="${WA_LINK}" target="_blank" rel="noopener" class="btn btn-navy" style="padding:10px;">💬 WhatsApp Us</a>
    </div>
  </div>

  <!-- Toast Container -->
  <div class="toast-wrap" id="toastContainer"></div>
  `;
}

export function injectComponents(activePage = '') {
  // Inject nav before main content
  const navPlaceholder = document.getElementById('nav-placeholder');
  if (navPlaceholder) {
    navPlaceholder.innerHTML = getNavHTML(activePage);
  }

  // Inject footer
  const footerPlaceholder = document.getElementById('footer-placeholder');
  if (footerPlaceholder) {
    footerPlaceholder.innerHTML = getFooterHTML();
  }

  // Mobile toggle
  const toggle = document.getElementById('mobileToggle');
  const navLinks = document.getElementById('navLinks');
  const navActions = document.getElementById('navActions');
  if (toggle && navLinks) {
    toggle.addEventListener('click', () => {
      navLinks.classList.toggle('mobile-open');
      if (navActions) navActions.classList.toggle('mobile-open');
      toggle.textContent = navLinks.classList.contains('mobile-open') ? '✕' : '☰';
    });
  }
}

// Toast notification
export function showToast(message, type = 'success') {
  const container = document.getElementById('toastContainer');
  if (!container) return;
  const toast = document.createElement('div');
  toast.className = `toast toast-${type}`;
  toast.innerHTML = `<span>${type === 'success' ? '✓' : type === 'error' ? '✕' : 'ℹ'}</span> <span>${message}</span>`;
  container.appendChild(toast);
  setTimeout(() => {
    toast.style.opacity = '0';
    toast.style.transform = 'translateY(10px)';
    setTimeout(() => toast.remove(), 300);
  }, 3500);
}
