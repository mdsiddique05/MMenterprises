// MM Enterprises — Home Page Application Controller
import './analytics.js';
import { SERVICES, INITIAL_REVIEWS, AREAS, COMMUNITIES, FAQ_DATA } from './data.js';
import { injectComponents, showToast } from './components.js';
import { initAnimations, initNavbarScroll, initCounters, initParallax } from './animations.js';
import { getProducts, getReviews, likeReview, initializeStorage } from './storage.js';

document.addEventListener('DOMContentLoaded', () => {
  initializeStorage();
  injectComponents('home');
  renderServices();
  renderReviews();
  renderAreas();
  renderFAQ();
  setupLightbox();

  // Initialize animations after render
  requestAnimationFrame(() => {
    initAnimations();
    initNavbarScroll();
    initCounters();
    initParallax();
  });
});

function renderServices() {
  const grid = document.getElementById('servicesGrid');
  if (!grid) return;
  grid.innerHTML = SERVICES.map(s => `
    <a href="/products/${s.slug}.html" class="service-card reveal">
      <div class="service-card-img">
        <img src="${s.image}" alt="${s.title} installation Hyderabad" loading="lazy">
        <span class="service-card-badge">${s.badge}</span>
      </div>
      <div class="service-card-body">
        <h3>${s.title}</h3>
        <p>${s.tagline}</p>
        <div class="service-card-price">
          <div>
            <span class="price-tag">From ${s.startingPrice}</span>
            <span class="price-unit">Installed with warranty</span>
          </div>
          <span class="btn btn-navy btn-sm">View Details →</span>
        </div>
      </div>
    </a>
  `).join('');
}

function renderReviews() {
  const grid = document.getElementById('reviewsGrid');
  if (!grid) return;
  const reviews = getReviews().slice(0, 6);
  grid.innerHTML = reviews.map(r => `
    <article class="review-card reveal">
      <div class="review-img-wrap" data-img="${r.photoUrl}" data-name="${r.customerName}" data-info="${r.community}, ${r.area}" data-stars="${'★'.repeat(r.rating)}">
        <img src="${r.photoUrl}" alt="Installation by ${r.customerName}" loading="lazy">
        <div class="review-zoom-icon">🔍</div>
        <span class="review-service-tag">${getCatName(r.serviceType)}</span>
      </div>
      <div class="review-body">
        <div class="review-header">
          <div class="reviewer">
            <h4>${r.customerName} ${r.verified ? '<span class="verified-tag">✓ Verified</span>' : ''}</h4>
            <div class="reviewer-loc">📍 ${r.community}, ${r.area}</div>
          </div>
          <div class="review-stars">${'★'.repeat(r.rating)}${'☆'.repeat(5 - r.rating)}</div>
        </div>
        <p class="review-text">"${r.reviewText}"</p>
        <div class="review-footer">
          <button class="like-btn" data-id="${r.id}">❤️ Helpful (${r.likes || 0})</button>
          <span style="color:var(--text-muted);">${r.date}</span>
        </div>
      </div>
    </article>
  `).join('');

  // Like buttons
  grid.querySelectorAll('.like-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const count = likeReview(btn.dataset.id);
      btn.innerHTML = `❤️ Helpful (${count})`;
      btn.style.color = '#dc2626';
      showToast('Thanks for your feedback!');
    });
  });
}

function getCatName(id) {
  const map = { 'cloth-hangers': 'Cloth Hangers', 'invisible-grills': 'Invisible Grills', 'pigeon-nets': 'Pigeon Nets', 'mosquito-nets': 'Mosquito Nets', 'shoe-racks': 'Shoe Racks', 'upvc-windows': 'UPVC Windows' };
  return map[id] || id;
}

function renderAreas() {
  const commList = document.getElementById('communitiesList');
  if (commList) commList.innerHTML = COMMUNITIES.map(c => `<span class="area-tag">🏢 ${c}</span>`).join('');

  const areaList = document.getElementById('areasList');
  if (areaList) areaList.innerHTML = AREAS.map(a => `<span class="area-tag">📍 ${a}</span>`).join('');
}

function renderFAQ() {
  const grid = document.getElementById('faqGrid');
  if (!grid) return;
  grid.innerHTML = FAQ_DATA.map((f, i) => `
    <div class="faq-item ${i === 0 ? 'active' : ''} reveal">
      <button class="faq-q"><span>${f.q}</span><span class="faq-chevron">+</span></button>
      <div class="faq-a"><p>${f.a}</p></div>
    </div>
  `).join('');

  grid.querySelectorAll('.faq-q').forEach(btn => {
    btn.addEventListener('click', () => {
      const item = btn.closest('.faq-item');
      const wasActive = item.classList.contains('active');
      grid.querySelectorAll('.faq-item').forEach(i => i.classList.remove('active'));
      if (!wasActive) item.classList.add('active');
    });
  });
}

function setupLightbox() {
  const lightbox = document.getElementById('lightbox');
  const closeBtn = document.getElementById('lightboxClose');
  if (!lightbox) return;

  document.addEventListener('click', (e) => {
    const wrap = e.target.closest('.review-img-wrap');
    if (wrap) {
      document.getElementById('lightboxImg').src = wrap.dataset.img;
      document.getElementById('lightboxName').textContent = wrap.dataset.name;
      document.getElementById('lightboxInfo').textContent = wrap.dataset.info;
      document.getElementById('lightboxStars').textContent = wrap.dataset.stars;
      lightbox.classList.add('active');
    }
  });

  closeBtn?.addEventListener('click', () => lightbox.classList.remove('active'));
  lightbox.addEventListener('click', (e) => { if (e.target === lightbox) lightbox.classList.remove('active'); });
}
