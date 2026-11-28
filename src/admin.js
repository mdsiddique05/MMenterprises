// MM Enterprises — Admin Dashboard Controller
import './analytics.js';
import { 
  getProducts, addProduct, updateProduct, deleteProduct,
  getReviews, addReview, updateReview, deleteReview,
  getBookings, updateBookingStatus, deleteBooking,
  exportBackupJSON, importBackupJSON, initializeStorage 
} from './storage.js';
import { showToast } from './components.js';

let currentUser = null;
let currentTab = 'products';

document.addEventListener('DOMContentLoaded', async () => {
  setupAuthForm();
  initializeStorage();
  try {
    await checkAuth();
  } catch (err) {
    console.error('Admin session check failed:', err);
    showLoginError('Unable to check your admin session. Check your connection and server configuration, then reload the page.');
  }
});

function showLoginError(message) {
  const errEl = document.getElementById('adminLoginError');
  if (errEl) {
    errEl.textContent = message;
    errEl.style.display = 'block';
  }
}

async function checkAuth() {
  const response = await fetch('/api/admin-session', { cache: 'no-store' });
  if (!response.ok) {
    const result = await response.json();
    throw new Error(result.error || 'Unable to verify your admin session.');
  }

  const session = await response.json();
  currentUser = session.authenticated ? { username: session.username } : null;

  const authView = document.getElementById('adminAuthView');
  const dashView = document.getElementById('adminDashboardView');
  const userEmailEl = document.getElementById('adminUserEmail');
  const statusPill = document.getElementById('adminStatusPill');

  if (statusPill) {
    statusPill.className = 'admin-status-pill live';
    statusPill.textContent = '● Server Auth';
  }

  if (currentUser) {
    if (authView) authView.style.display = 'none';
    if (dashView) dashView.style.display = 'block';
    if (userEmailEl) userEmailEl.textContent = currentUser.username;

    renderStats();
    setupTabs();
    renderCurrentTab();
    setupProductModals();
    setupReviewModals();
    setupBackupTools();
    setupLogout();
  } else {
    if (authView) authView.style.display = 'block';
    if (dashView) dashView.style.display = 'none';
  }
}

function setupAuthForm() {
  const form = document.getElementById('adminLoginForm');
  const errEl = document.getElementById('adminLoginError');
  if (!form) return;

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    if (errEl) errEl.style.display = 'none';

    const username = document.getElementById('loginUsername').value.trim();
    const password = document.getElementById('loginPassword').value;
    const submitBtn = form.querySelector('button[type="submit"]');

    if (submitBtn) {
      submitBtn.disabled = true;
      submitBtn.textContent = 'Authenticating...';
    }

    try {
      const response = await fetch('/api/admin-login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username, password })
      });
      const result = await response.json();
      if (!response.ok) {
        showLoginError(result.error || 'Unable to sign in.');
        if (submitBtn) {
          submitBtn.disabled = false;
          submitBtn.textContent = 'Sign In to Dashboard →';
        }
      } else {
        if (errEl) errEl.style.display = 'none';
        showToast('Login successful!');
        await checkAuth();
      }
    } catch (err) {
      console.error('Admin sign-in failed:', err);
      showLoginError(err instanceof Error ? err.message : 'An error occurred during sign in.');
      if (submitBtn) {
        submitBtn.disabled = false;
        submitBtn.textContent = 'Sign In to Dashboard →';
      }
    }
  });
}

function setupLogout() {
  const logoutBtn = document.getElementById('adminLogoutBtn');
  logoutBtn?.addEventListener('click', async () => {
    try {
      const response = await fetch('/api/admin-logout', { method: 'POST' });
      if (!response.ok) throw new Error('Unable to sign out.');
      currentUser = null;
      showToast('Signed out successfully.');
      await checkAuth();
    } catch (err) {
      console.error('Admin sign-out failed:', err);
      showToast('Unable to sign out. Please try again.', 'error');
    }
  });
}

function setupTabs() {
  const tabs = document.querySelectorAll('.admin-tab');
  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      tabs.forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
      currentTab = tab.dataset.tab;
      renderCurrentTab();
    });
  });
}

function renderCurrentTab() {
  document.querySelectorAll('.admin-tab-content').forEach(c => c.classList.remove('active'));
  const content = document.getElementById(`tabContent-${currentTab}`);
  if (content) content.classList.add('active');

  if (currentTab === 'products') renderProductsTab();
  if (currentTab === 'reviews') renderReviewsTab();
  if (currentTab === 'bookings') renderBookingsTab();
}

function renderStats() {
  const products = getProducts();
  const reviews = getReviews();
  const bookings = getBookings();

  const pEl = document.getElementById('statProductsCount');
  const rEl = document.getElementById('statReviewsCount');
  const bEl = document.getElementById('statBookingsCount');

  if (pEl) pEl.textContent = products.length;
  if (rEl) rEl.textContent = reviews.length;
  if (bEl) bEl.textContent = bookings.length;
}

/* ──────────────── PRODUCTS CRUD ──────────────── */
function renderProductsTab() {
  const tbody = document.getElementById('productsTableBody');
  if (!tbody) return;

  const products = getProducts();
  if (products.length === 0) {
    tbody.innerHTML = `<tr><td colspan="6" style="text-align:center;padding:32px;color:var(--text-muted);">No products found. Click "Add Product" to create one.</td></tr>`;
    return;
  }

  tbody.innerHTML = products.map(p => `
    <tr>
      <td><img src="${p.image || 'https://via.placeholder.com/80'}" class="table-thumb" alt="${p.name}"></td>
      <td>
        <div style="font-weight:700;color:var(--text-primary);">${p.name}</div>
        <div style="font-size:0.75rem;color:var(--text-muted);">${p.category} · ${p.warranty || 'No warranty'}</div>
      </td>
      <td><span style="font-weight:700;color:var(--navy);">₹${Number(p.price).toLocaleString()}</span> <span style="font-size:0.72rem;color:var(--text-muted);">${p.priceUnit || ''}</span></td>
      <td><span class="badge-status ${p.inStock !== false ? 'completed' : 'pending'}">${p.inStock !== false ? 'In Stock' : 'Out of Stock'}</span></td>
      <td><span style="color:var(--gold);">★</span> ${p.rating || 5.0} (${p.reviewsCount || 0})</td>
      <td>
        <div style="display:flex;gap:8px;">
          <button class="btn btn-outline btn-sm edit-product-btn" data-id="${p.id}" style="padding:6px 12px;font-size:0.76rem;">Edit</button>
          <button class="btn btn-sm delete-product-btn" data-id="${p.id}" style="padding:6px 12px;font-size:0.76rem;background:var(--danger);color:#fff;">Delete</button>
        </div>
      </td>
    </tr>
  `).join('');

  // Edit buttons
  tbody.querySelectorAll('.edit-product-btn').forEach(btn => {
    btn.addEventListener('click', () => openEditProductModal(btn.dataset.id));
  });

  // Delete buttons
  tbody.querySelectorAll('.delete-product-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      if (confirm('Are you sure you want to delete this product?')) {
        deleteProduct(btn.dataset.id);
        showToast('Product deleted.');
        renderStats();
        renderProductsTab();
      }
    });
  });
}

function setupProductModals() {
  const modal = document.getElementById('productModal');
  const openBtn = document.getElementById('openAddProductModalBtn');
  const closeBtn = document.getElementById('closeProductModalBtn');
  const cancelBtn = document.getElementById('cancelProductModalBtn');
  const form = document.getElementById('productForm');

  const closeModal = () => {
    modal?.classList.remove('active');
    form?.reset();
    document.getElementById('editProductId').value = '';
    document.getElementById('productModalTitle').textContent = 'Add New Product';
  };

  openBtn?.addEventListener('click', () => {
    form?.reset();
    document.getElementById('editProductId').value = '';
    document.getElementById('productModalTitle').textContent = 'Add New Product';
    modal?.classList.add('active');
  });

  closeBtn?.addEventListener('click', closeModal);
  cancelBtn?.addEventListener('click', closeModal);
  modal?.addEventListener('click', (e) => { if (e.target === modal) closeModal(); });

  form?.addEventListener('submit', (e) => {
    e.preventDefault();
    const id = document.getElementById('editProductId').value;
    const name = document.getElementById('pName').value.trim();
    const category = document.getElementById('pCategory').value;
    const price = Number(document.getElementById('pPrice').value) || 0;
    const priceUnit = document.getElementById('pPriceUnit').value.trim();
    const badge = document.getElementById('pBadge').value.trim();
    const warranty = document.getElementById('pWarranty').value.trim();
    const rating = Number(document.getElementById('pRating').value) || 5;
    const image = document.getElementById('pImage').value.trim();
    const description = document.getElementById('pDescription').value.trim();
    const specs = document.getElementById('pSpecs').value.trim();

    if (id) {
      updateProduct(id, { name, category, price, priceUnit, badge, warranty, rating, image, description, specs });
      showToast('Product updated successfully.');
    } else {
      addProduct({ name, category, price, priceUnit, badge, warranty, rating, image, description, specs });
      showToast('Product added successfully.');
    }

    closeModal();
    renderStats();
    renderProductsTab();
  });
}

function openEditProductModal(id) {
  const products = getProducts();
  const p = products.find(item => item.id === id);
  if (!p) return;

  document.getElementById('editProductId').value = p.id;
  document.getElementById('productModalTitle').textContent = 'Edit Product';
  document.getElementById('pName').value = p.name || '';
  document.getElementById('pCategory').value = p.category || 'cloth-hangers';
  document.getElementById('pPrice').value = p.price || 0;
  document.getElementById('pPriceUnit').value = p.priceUnit || '';
  document.getElementById('pBadge').value = p.badge || '';
  document.getElementById('pWarranty').value = p.warranty || '';
  document.getElementById('pRating').value = p.rating || 5;
  document.getElementById('pImage').value = p.image || '';
  document.getElementById('pDescription').value = p.description || '';
  document.getElementById('pSpecs').value = Array.isArray(p.specs) ? p.specs.join('\n') : (p.specs || '');

  document.getElementById('productModal')?.classList.add('active');
}

/* ──────────────── REVIEWS & PICTURES CRUD ──────────────── */
function renderReviewsTab() {
  const tbody = document.getElementById('reviewsTableBody');
  if (!tbody) return;

  const reviews = getReviews();
  if (reviews.length === 0) {
    tbody.innerHTML = `<tr><td colspan="6" style="text-align:center;padding:32px;color:var(--text-muted);">No customer reviews found. Click "Add Review Photo" to upload one.</td></tr>`;
    return;
  }

  tbody.innerHTML = reviews.map(r => `
    <tr>
      <td><img src="${r.photoUrl}" class="table-thumb" alt="${r.customerName}"></td>
      <td>
        <div style="font-weight:700;color:var(--text-primary);">${r.customerName}</div>
        <div style="font-size:0.75rem;color:var(--text-muted);">${r.community}, ${r.area}</div>
      </td>
      <td><span style="font-size:0.8rem;background:var(--navy-soft);color:var(--navy);padding:2px 8px;border-radius:var(--r-full);">${r.serviceType}</span></td>
      <td><span style="color:var(--gold);">★</span> ${r.rating} / 5</td>
      <td style="max-width:240px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;font-size:0.82rem;">"${r.reviewText}"</td>
      <td>
        <div style="display:flex;gap:8px;">
          <button class="btn btn-sm delete-review-btn" data-id="${r.id}" style="padding:6px 12px;font-size:0.76rem;background:var(--danger);color:#fff;">Delete</button>
        </div>
      </td>
    </tr>
  `).join('');

  tbody.querySelectorAll('.delete-review-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      if (confirm('Delete this review and installation picture?')) {
        deleteReview(btn.dataset.id);
        showToast('Review removed.');
        renderStats();
        renderReviewsTab();
      }
    });
  });
}

function setupReviewModals() {
  const modal = document.getElementById('adminReviewModal');
  const openBtn = document.getElementById('openAddReviewModalBtn');
  const closeBtn = document.getElementById('closeAdminReviewModalBtn');
  const cancelBtn = document.getElementById('cancelAdminReviewModalBtn');
  const form = document.getElementById('adminReviewForm');
  const fileInput = document.getElementById('adminRevFile');
  const dropzone = document.getElementById('adminRevDropzone');
  const preview = document.getElementById('adminRevPreview');
  const previewImg = document.getElementById('adminRevPreviewImg');

  let chosenImgData = '';

  const closeModal = () => {
    modal?.classList.remove('active');
    form?.reset();
    chosenImgData = '';
    if (preview) preview.style.display = 'none';
  };

  openBtn?.addEventListener('click', () => modal?.classList.add('active'));
  closeBtn?.addEventListener('click', closeModal);
  cancelBtn?.addEventListener('click', closeModal);
  modal?.addEventListener('click', (e) => { if (e.target === modal) closeModal(); });

  dropzone?.addEventListener('click', () => fileInput?.click());
  fileInput?.addEventListener('change', (e) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (loadEvt) => {
        chosenImgData = loadEvt.target.result;
        if (previewImg && preview) {
          previewImg.src = chosenImgData;
          preview.style.display = 'block';
        }
      };
      reader.readAsDataURL(file);
    }
  });

  form?.addEventListener('submit', (e) => {
    e.preventDefault();
    const customerName = document.getElementById('admRevName').value.trim();
    const community = document.getElementById('admRevCommunity').value.trim();
    const area = document.getElementById('admRevArea').value.trim();
    const serviceType = document.getElementById('admRevService').value;
    const rating = Number(document.getElementById('admRevRating').value);
    const reviewText = document.getElementById('admRevText').value.trim();
    const urlInput = document.getElementById('admRevUrl').value.trim();

    const photoUrl = chosenImgData || urlInput || '/images/ceiling-cloth-hangers.jpg';

    addReview({ customerName, community, area, serviceType, rating, reviewText, photoUrl });
    showToast('Review & photo uploaded successfully.');

    closeModal();
    renderStats();
    renderReviewsTab();
  });
}

/* ──────────────── BOOKINGS / INQUIRIES TAB ──────────────── */
function renderBookingsTab() {
  const tbody = document.getElementById('bookingsTableBody');
  if (!tbody) return;

  const bookings = getBookings();
  if (bookings.length === 0) {
    tbody.innerHTML = `<tr><td colspan="6" style="text-align:center;padding:32px;color:var(--text-muted);">No inquiries yet. Submissions from the booking forms will appear here.</td></tr>`;
    return;
  }

  tbody.innerHTML = bookings.map(b => `
    <tr>
      <td>
        <div style="font-weight:700;color:var(--text-primary);">${b.name}</div>
        <div style="font-size:0.75rem;color:var(--text-muted);">${b.createdAt || b.date}</div>
      </td>
      <td>
        <div style="font-weight:600;">${b.phone}</div>
        <div style="display:flex;gap:6px;margin-top:4px;">
          <a href="tel:${b.phone}" class="btn btn-outline btn-sm" style="padding:2px 8px;font-size:0.7rem;">📞 Call</a>
          <a href="https://wa.me/91${b.phone.replace(/\D/g, '')}?text=${encodeURIComponent(`Hello ${b.name}, this is MM Enterprises regarding your inquiry.`)}" target="_blank" rel="noopener" class="btn btn-sm" style="padding:2px 8px;font-size:0.7rem;background:#25d366;color:#fff;">💬 WhatsApp</a>
        </div>
      </td>
      <td>${b.area || 'Hyderabad'}</td>
      <td><span style="font-weight:600;color:var(--navy);">${b.service}</span></td>
      <td>
        <select class="form-control booking-status-select" data-id="${b.id}" style="padding:4px 8px;font-size:0.78rem;">
          <option value="New Lead" ${b.status === 'New Lead' ? 'selected' : ''}>New Lead</option>
          <option value="Contacted" ${b.status === 'Contacted' ? 'selected' : ''}>Contacted</option>
          <option value="Visit Scheduled" ${b.status === 'Visit Scheduled' ? 'selected' : ''}>Visit Scheduled</option>
          <option value="Completed" ${b.status === 'Completed' ? 'selected' : ''}>Completed</option>
        </select>
      </td>
      <td>
        <button class="btn btn-sm delete-booking-btn" data-id="${b.id}" style="padding:6px 10px;font-size:0.76rem;background:var(--danger);color:#fff;">Delete</button>
      </td>
    </tr>
  `).join('');

  tbody.querySelectorAll('.booking-status-select').forEach(select => {
    select.addEventListener('change', () => {
      updateBookingStatus(select.dataset.id, select.value);
      showToast(`Booking marked as ${select.value}`);
    });
  });

  tbody.querySelectorAll('.delete-booking-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      if (confirm('Delete this booking record?')) {
        deleteBooking(btn.dataset.id);
        showToast('Booking deleted.');
        renderStats();
        renderBookingsTab();
      }
    });
  });
}

function setupBackupTools() {
  document.getElementById('exportBackupBtn')?.addEventListener('click', () => {
    exportBackupJSON();
    showToast('Data exported successfully.');
  });

  const importFile = document.getElementById('importBackupFile');
  document.getElementById('importBackupBtn')?.addEventListener('click', () => importFile?.click());
  importFile?.addEventListener('change', (e) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (loadEvt) => {
        const success = importBackupJSON(loadEvt.target.result);
        if (success) {
          showToast('Data restored successfully!');
          renderStats();
          renderCurrentTab();
        } else {
          showToast('Failed to import backup.', 'error');
        }
      };
      reader.readAsText(file);
    }
  });
}
