// MM Enterprises — Gallery Application Controller
import './analytics.js';
import { CATEGORIES, SERVICES } from './data.js';
import { injectComponents, showToast } from './components.js';
import { initAnimations, initNavbarScroll } from './animations.js';
import { getReviews, addReview, likeReview, initializeStorage } from './storage.js';

let currentCategory = 'all';

document.addEventListener('DOMContentLoaded', () => {
  initializeStorage();
  injectComponents('gallery');

  renderCategoryFilters();
  renderGallery();
  setupUploadModal();
  setupLightbox();

  requestAnimationFrame(() => {
    initAnimations();
    initNavbarScroll();
  });
});

function renderCategoryFilters() {
  const container = document.getElementById('galleryFilters');
  if (!container) return;

  container.innerHTML = CATEGORIES.map(c => `
    <button class="gallery-filter-btn ${c.id === currentCategory ? 'active' : ''}" data-cat="${c.id}">
      <span>${c.icon}</span> <span>${c.name}</span>
    </button>
  `).join('');

  container.querySelectorAll('.gallery-filter-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      container.querySelectorAll('.gallery-filter-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      currentCategory = btn.dataset.cat;
      renderGallery();
    });
  });
}

function renderGallery() {
  const grid = document.getElementById('galleryGrid');
  if (!grid) return;

  const reviews = getReviews();
  const filtered = currentCategory === 'all' 
    ? reviews 
    : reviews.filter(r => r.serviceType === currentCategory);

  if (filtered.length === 0) {
    grid.innerHTML = `
      <div style="grid-column: 1 / -1; text-align: center; padding: 60px 20px; background: var(--white); border-radius: var(--r-lg); border: 1px dashed var(--border);">
        <div style="font-size: 2.5rem; margin-bottom: 12px;">📸</div>
        <h3 style="font-size: 1.2rem; margin-bottom: 6px;">No photos in this category yet</h3>
        <p style="color: var(--text-muted); font-size: 0.9rem; margin-bottom: 16px;">Be the first customer to share your installation photo!</p>
        <button class="btn btn-navy btn-sm" id="emptyUploadBtn">Upload Installation Photo</button>
      </div>
    `;
    document.getElementById('emptyUploadBtn')?.addEventListener('click', () => {
      document.getElementById('uploadModalOverlay')?.classList.add('active');
    });
    return;
  }

  grid.innerHTML = filtered.map(r => `
    <article class="gallery-card reveal">
      <div class="gallery-card-img-wrap review-img-wrap" data-img="${r.photoUrl}" data-name="${r.customerName}" data-info="${r.community}, ${r.area}" data-stars="${'★'.repeat(r.rating)}">
        <img src="${r.photoUrl}" alt="Installation at ${r.community}" loading="lazy">
        <span class="gallery-card-badge">${getServiceName(r.serviceType)}</span>
        <div class="review-zoom-icon">🔍</div>
      </div>
      <div class="gallery-card-info">
        <div style="display:flex;align-items:center;justify-content:space-between;">
          <h4 class="gallery-card-title">${r.customerName}</h4>
          <span style="color:var(--gold);font-size:0.85rem;">${'★'.repeat(r.rating)}</span>
        </div>
        <div class="gallery-card-loc">📍 ${r.community}, ${r.area}</div>
        <p style="font-size:0.84rem;color:var(--text-body);margin:8px 0 4px;line-height:1.5;">"${r.reviewText}"</p>
        <div class="gallery-card-footer">
          <button class="like-btn" data-id="${r.id}" style="background:none;border:none;cursor:pointer;font-size:0.8rem;color:var(--text-muted);display:flex;align-items:center;gap:4px;">
            ❤️ Helpful (${r.likes || 0})
          </button>
          <span>${r.date || 'Recent'}</span>
        </div>
      </div>
    </article>
  `).join('');

  grid.querySelectorAll('.like-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      const count = likeReview(btn.dataset.id);
      btn.innerHTML = `❤️ Helpful (${count})`;
      btn.style.color = '#dc2626';
      showToast('Thanks for your reaction!');
    });
  });
}

function getServiceName(id) {
  const s = SERVICES.find(item => item.id === id);
  return s ? s.title : 'Home Solution';
}

function setupUploadModal() {
  const modalOverlay = document.getElementById('uploadModalOverlay');
  const openBtn = document.getElementById('openUploadModalBtn');
  const closeBtn = document.getElementById('closeUploadModalBtn');
  const cancelBtn = document.getElementById('cancelUploadBtn');
  const form = document.getElementById('uploadReviewForm');
  const fileInput = document.getElementById('reviewPhotoFile');
  const dropzone = document.getElementById('reviewDropzone');
  const preview = document.getElementById('photoPreview');
  const previewImg = document.getElementById('photoPreviewImg');

  let chosenPhotoData = '';

  const openModal = () => modalOverlay?.classList.add('active');
  const closeModal = () => {
    modalOverlay?.classList.remove('active');
    form?.reset();
    chosenPhotoData = '';
    if (preview) preview.style.display = 'none';
  };

  openBtn?.addEventListener('click', openModal);
  closeBtn?.addEventListener('click', closeModal);
  cancelBtn?.addEventListener('click', closeModal);
  modalOverlay?.addEventListener('click', (e) => {
    if (e.target === modalOverlay) closeModal();
  });

  // File drop / select
  dropzone?.addEventListener('click', () => fileInput?.click());
  fileInput?.addEventListener('change', (e) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (loadEvt) => {
        chosenPhotoData = loadEvt.target.result;
        if (previewImg && preview) {
          previewImg.src = chosenPhotoData;
          preview.style.display = 'block';
        }
      };
      reader.readAsDataURL(file);
    }
  });

  // Form submit
  form?.addEventListener('submit', (e) => {
    e.preventDefault();

    const customerName = document.getElementById('revCustomerName')?.value;
    const community = document.getElementById('revCommunity')?.value;
    const area = document.getElementById('revArea')?.value;
    const serviceType = document.getElementById('revServiceType')?.value;
    const rating = document.getElementById('revRating')?.value;
    const reviewText = document.getElementById('revComments')?.value;
    const photoUrlInput = document.getElementById('revPhotoUrl')?.value?.trim();

    const photoUrl = chosenPhotoData || photoUrlInput || '/images/ceiling-cloth-hangers.jpg';

    const newRev = addReview({
      customerName,
      community,
      area,
      serviceType,
      rating: Number(rating),
      reviewText,
      photoUrl,
    });

    showToast('Your installation review and photo have been published!');
    closeModal();
    renderGallery();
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
