// MM Enterprises — Contact & Booking Page Controller
import './analytics.js';
import { AREAS, COMMUNITIES, FAQ_DATA } from './data.js';
import { injectComponents } from './components.js';
import { initAnimations, initNavbarScroll } from './animations.js';

document.addEventListener('DOMContentLoaded', () => {
  injectComponents('contact');

  renderAreas();
  renderContactFAQ();

  requestAnimationFrame(() => {
    initAnimations();
    initNavbarScroll();
  });
});

function renderAreas() {
  const commList = document.getElementById('contactCommunitiesList');
  if (commList) {
    commList.innerHTML = COMMUNITIES.map(c => `<span class="area-tag">🏢 ${c}</span>`).join('');
  }

  const areaList = document.getElementById('contactAreasList');
  if (areaList) {
    areaList.innerHTML = AREAS.map(a => `<span class="area-tag">📍 ${a}</span>`).join('');
  }
}

function renderContactFAQ() {
  const faqGrid = document.getElementById('contactFaqGrid');
  if (!faqGrid) return;

  faqGrid.innerHTML = FAQ_DATA.slice(0, 6).map((f, i) => `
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
