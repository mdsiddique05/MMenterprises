// MM Enterprises — Product Detail Page Controller
import './analytics.js';
import { SERVICES, INITIAL_REVIEWS, FAQ_DATA, WA_NUM } from './data.js';
import { injectComponents, showToast } from './components.js';
import { initAnimations, initNavbarScroll } from './animations.js';
import { getReviews, likeReview, initializeStorage } from './storage.js';

document.addEventListener('DOMContentLoaded', () => {
  initializeStorage();
  injectComponents('products');

  // Identify current product from document attribute or path
  const slug = document.body.dataset.productSlug || getSlugFromPath();
  const service = SERVICES.find(s => s.slug === slug) || SERVICES[0];

  renderProductDetails(service);
  renderProductReviews(service);
  renderProductFAQ(service);
  setupLightbox();

  requestAnimationFrame(() => {
    initAnimations();
    initNavbarScroll();
  });
});

function getSlugFromPath() {
  const path = window.location.pathname;
  const match = path.match(/\/products\/([^\/]+)\.html/);
  return match ? match[1] : 'ceiling-cloth-hangers';
}

function renderProductDetails(service) {
  // Render Variants
  const variantsGrid = document.getElementById('variantsGrid');
  if (variantsGrid && service.variants) {
    variantsGrid.innerHTML = service.variants.map(v => `
      <div class="variant-card reveal">
        <div class="variant-card-img">
          <img src="${v.image || service.image}" alt="${v.name}" loading="lazy">
          <span class="variant-card-badge">${v.badge || 'Popular'}</span>
        </div>
        <div class="variant-card-body">
          <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:6px;">
            <div style="color:var(--gold);font-size:0.85rem;">${'★'.repeat(Math.round(v.rating || 5))} <span style="color:var(--text-muted);">(${v.reviews || 0})</span></div>
            <span style="font-size:0.75rem;background:var(--navy-soft);color:var(--navy);padding:2px 8px;border-radius:var(--r-full);font-weight:700;">${v.warranty}</span>
          </div>
          <h3 class="variant-card-title">${v.name}</h3>
          <p class="variant-card-desc">${v.desc}</p>
          
          <div class="variant-specs-title">Key Specifications</div>
          <ul class="variant-specs-list">
            ${(v.specs || []).map(sp => `<li><span>✓</span> <span>${sp}</span></li>`).join('')}
          </ul>

          <div class="variant-card-footer">
            <div>
              <div class="variant-price">₹${Number(v.price).toLocaleString()}</div>
              <span class="variant-unit">${v.priceUnit || 'Installed with warranty'}</span>
            </div>
            <a href="https://wa.me/${WA_NUM}?text=${encodeURIComponent(`Hello MM Enterprises, I am interested in ${v.name} (₹${v.price} ${v.priceUnit}). Please share installation details.`)}" target="_blank" rel="noopener" class="btn btn-navy btn-sm">
              Enquire
            </a>
          </div>
        </div>
      </div>
    `).join('');
  }

  // Render Comparison Table
  const compWrap = document.getElementById('comparisonWrap');
  if (compWrap && service.comparison) {
    const { headers, rows } = service.comparison;
    compWrap.innerHTML = `
      <table class="comparison-table">
        <thead>
          <tr>
            ${headers.map(h => `<th>${h}</th>`).join('')}
          </tr>
        </thead>
        <tbody>
          ${rows.map(row => `
            <tr>
              <td>${row[0]}</td>
              <td style="color:var(--navy);font-weight:600;">${row[1]}</td>
              <td style="color:var(--text-muted);">${row[2]}</td>
            </tr>
          `).join('')}
        </tbody>
      </table>
    `;
  }
}

function renderProductReviews(service) {
  const grid = document.getElementById('productReviewsGrid');
  if (!grid) return;

  const allReviews = getReviews();
  const filtered = allReviews.filter(r => r.serviceType === service.id);
  const reviewsToRender = filtered.length > 0 ? filtered : allReviews.slice(0, 3);

  grid.innerHTML = reviewsToRender.map(r => `
    <article class="review-card reveal">
      <div class="review-img-wrap" data-img="${r.photoUrl}" data-name="${r.customerName}" data-info="${r.community}, ${r.area}" data-stars="${'★'.repeat(r.rating)}">
        <img src="${r.photoUrl}" alt="Installation for ${r.customerName}" loading="lazy">
        <div class="review-zoom-icon">🔍</div>
        <span class="review-service-tag">${service.title}</span>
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

  grid.querySelectorAll('.like-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const count = likeReview(btn.dataset.id);
      btn.innerHTML = `❤️ Helpful (${count})`;
      btn.style.color = '#dc2626';
      showToast('Thanks for your feedback!');
    });
  });
}

function renderProductFAQ(service) {
  const faqGrid = document.getElementById('productFaqGrid');
  if (!faqGrid) return;

  const relevantFaqs = FAQ_DATA.filter(f => 
    f.q.toLowerCase().includes(service.title.toLowerCase().split(' ')[0].toLowerCase()) ||
    f.a.toLowerCase().includes(service.title.toLowerCase().split(' ')[0].toLowerCase())
  );

  const faqs = relevantFaqs.length >= 3 ? relevantFaqs : FAQ_DATA.slice(0, 5);

  faqGrid.innerHTML = faqs.map((f, i) => `
    <div class="faq-item ${i === 0 ? 'active' : ''} reveal">
      <button class="faq-q"><span>${f.q}</span><span class="faq-chevron">+</span></button>
      <div class="faq-a"><p>${f.a}</p></div>
    </div>
  `).join('');

  faqGrid.querySelectorAll('.faq-q').forEach(btn => {
    btn.addEventListener('click', () => {
      const item = btn.closest('.faq-item');
      const wasActive = item.classList.contains('active');
      faqGrid.querySelectorAll('.faq-item').forEach(i => i.classList.remove('active'));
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
