// Storage Service for MM Enterprises (CRUD Engine with LocalStorage)
import { INITIAL_PRODUCTS, INITIAL_REVIEWS } from './data.js';

const STORAGE_KEYS = {
  PRODUCTS: 'mmenterprises_products_v1',
  REVIEWS: 'mmenterprises_reviews_v1',
  BOOKINGS: 'mmenterprises_bookings_v1',
  INITIALIZED: 'mmenterprises_initialized_v1'
};

// Initialize default data if not present
export function initializeStorage() {
  if (!localStorage.getItem(STORAGE_KEYS.INITIALIZED)) {
    localStorage.setItem(STORAGE_KEYS.PRODUCTS, JSON.stringify(INITIAL_PRODUCTS));
    localStorage.setItem(STORAGE_KEYS.REVIEWS, JSON.stringify(INITIAL_REVIEWS));
    localStorage.setItem(STORAGE_KEYS.BOOKINGS, JSON.stringify([]));
    localStorage.setItem(STORAGE_KEYS.INITIALIZED, 'true');
  }
}

// ================= PRODUCT CRUD =================
export function getProducts() {
  initializeStorage();
  try {
    const data = localStorage.getItem(STORAGE_KEYS.PRODUCTS);
    return data ? JSON.parse(data) : INITIAL_PRODUCTS;
  } catch (e) {
    console.error('Failed to parse products from localStorage:', e);
    return INITIAL_PRODUCTS;
  }
}

export function getProductById(id) {
  const products = getProducts();
  return products.find(p => p.id === id) || null;
}

export function addProduct(productData) {
  const products = getProducts();
  const newProduct = {
    id: 'prod-' + Date.now(),
    name: productData.name.trim(),
    category: productData.category || 'cloth-hangers',
    price: Number(productData.price) || 0,
    priceUnit: productData.priceUnit || 'Complete Installation',
    rating: Number(productData.rating) || 5.0,
    reviewsCount: Number(productData.reviewsCount) || 1,
    badge: productData.badge || 'New',
    warranty: productData.warranty || '3 Years Warranty',
    description: productData.description || '',
    specs: Array.isArray(productData.specs) ? productData.specs : (productData.specs ? productData.specs.split('\n').filter(s => s.trim()) : []),
    features: Array.isArray(productData.features) ? productData.features : (productData.features ? productData.features.split(',').map(f => f.trim()).filter(Boolean) : []),
    image: productData.image || '/images/ceiling-cloth-hangers.jpg',
    inStock: productData.inStock !== false,
    createdAt: new Date().toISOString()
  };

  products.unshift(newProduct);
  localStorage.setItem(STORAGE_KEYS.PRODUCTS, JSON.stringify(products));
  return newProduct;
}

export function updateProduct(id, updatedData) {
  const products = getProducts();
  const index = products.findIndex(p => p.id === id);
  if (index === -1) return null;

  products[index] = {
    ...products[index],
    ...updatedData,
    price: updatedData.price !== undefined ? Number(updatedData.price) : products[index].price,
    specs: Array.isArray(updatedData.specs) ? updatedData.specs : (typeof updatedData.specs === 'string' ? updatedData.specs.split('\n').filter(s => s.trim()) : products[index].specs),
    features: Array.isArray(updatedData.features) ? updatedData.features : (typeof updatedData.features === 'string' ? updatedData.features.split(',').map(f => f.trim()).filter(Boolean) : products[index].features),
    updatedAt: new Date().toISOString()
  };

  localStorage.setItem(STORAGE_KEYS.PRODUCTS, JSON.stringify(products));
  return products[index];
}

export function deleteProduct(id) {
  const products = getProducts();
  const filtered = products.filter(p => p.id !== id);
  localStorage.setItem(STORAGE_KEYS.PRODUCTS, JSON.stringify(filtered));
  return true;
}

// ================= REVIEWS & PICTURES CRUD =================
export function getReviews() {
  initializeStorage();
  try {
    const data = localStorage.getItem(STORAGE_KEYS.REVIEWS);
    return data ? JSON.parse(data) : INITIAL_REVIEWS;
  } catch (e) {
    console.error('Failed to parse reviews from localStorage:', e);
    return INITIAL_REVIEWS;
  }
}

export function getReviewById(id) {
  const reviews = getReviews();
  return reviews.find(r => r.id === id) || null;
}

export function addReview(reviewData) {
  const reviews = getReviews();
  const newReview = {
    id: 'rev-' + Date.now(),
    customerName: reviewData.customerName?.trim() || 'Verified Customer',
    community: reviewData.community?.trim() || 'Gated Community',
    area: reviewData.area?.trim() || 'Hyderabad',
    rating: Math.max(1, Math.min(5, Number(reviewData.rating) || 5)),
    date: reviewData.date || new Date().toISOString().split('T')[0],
    serviceType: reviewData.serviceType || 'cloth-hangers',
    productName: reviewData.productName || 'Ceiling Cloth Hanger',
    reviewText: reviewData.reviewText?.trim() || 'Excellent service and neat installation by MM Enterprises.',
    photoUrl: reviewData.photoUrl || '/images/ceiling-cloth-hangers.jpg',
    verified: true,
    likes: 0,
    createdAt: new Date().toISOString()
  };

  reviews.unshift(newReview);
  localStorage.setItem(STORAGE_KEYS.REVIEWS, JSON.stringify(reviews));
  return newReview;
}

export function updateReview(id, updatedData) {
  const reviews = getReviews();
  const index = reviews.findIndex(r => r.id === id);
  if (index === -1) return null;

  reviews[index] = {
    ...reviews[index],
    ...updatedData,
    rating: updatedData.rating !== undefined ? Number(updatedData.rating) : reviews[index].rating,
    updatedAt: new Date().toISOString()
  };

  localStorage.setItem(STORAGE_KEYS.REVIEWS, JSON.stringify(reviews));
  return reviews[index];
}

export function deleteReview(id) {
  const reviews = getReviews();
  const filtered = reviews.filter(r => r.id !== id);
  localStorage.setItem(STORAGE_KEYS.REVIEWS, JSON.stringify(filtered));
  return true;
}

export function likeReview(id) {
  const reviews = getReviews();
  const review = reviews.find(r => r.id === id);
  if (review) {
    review.likes = (review.likes || 0) + 1;
    localStorage.setItem(STORAGE_KEYS.REVIEWS, JSON.stringify(reviews));
    return review.likes;
  }
  return 0;
}

// ================= BOOKINGS / INQUIRIES =================
export function getBookings() {
  initializeStorage();
  try {
    const data = localStorage.getItem(STORAGE_KEYS.BOOKINGS);
    return data ? JSON.parse(data) : [];
  } catch (e) {
    return [];
  }
}

export function addBooking(bookingData) {
  const bookings = getBookings();
  const newBooking = {
    id: 'book-' + Date.now(),
    name: bookingData.name?.trim(),
    phone: bookingData.phone?.trim(),
    area: bookingData.area?.trim(),
    service: bookingData.service,
    date: bookingData.date || new Date().toISOString().split('T')[0],
    notes: bookingData.notes?.trim() || '',
    status: 'New Lead',
    createdAt: new Date().toLocaleString()
  };
  bookings.unshift(newBooking);
  localStorage.setItem(STORAGE_KEYS.BOOKINGS, JSON.stringify(bookings));
  return newBooking;
}

export function updateBookingStatus(id, status) {
  const bookings = getBookings();
  const b = bookings.find(item => item.id === id);
  if (b) {
    b.status = status;
    localStorage.setItem(STORAGE_KEYS.BOOKINGS, JSON.stringify(bookings));
  }
  return bookings;
}

export function deleteBooking(id) {
  const bookings = getBookings();
  const filtered = bookings.filter(b => b.id !== id);
  localStorage.setItem(STORAGE_KEYS.BOOKINGS, JSON.stringify(filtered));
  return true;
}

// ================= RESET & BACKUP TOOLS =================
export function resetAllData() {
  localStorage.setItem(STORAGE_KEYS.PRODUCTS, JSON.stringify(INITIAL_PRODUCTS));
  localStorage.setItem(STORAGE_KEYS.REVIEWS, JSON.stringify(INITIAL_REVIEWS));
  localStorage.setItem(STORAGE_KEYS.BOOKINGS, JSON.stringify([]));
  localStorage.setItem(STORAGE_KEYS.INITIALIZED, 'true');
  return { products: INITIAL_PRODUCTS, reviews: INITIAL_REVIEWS };
}

export function exportBackupJSON() {
  const backup = {
    products: getProducts(),
    reviews: getReviews(),
    bookings: getBookings(),
    exportedAt: new Date().toISOString()
  };
  const blob = new Blob([JSON.stringify(backup, null, 2)], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `mm_enterprises_backup_${new Date().toISOString().slice(0, 10)}.json`;
  a.click();
  URL.revokeObjectURL(url);
}

export function importBackupJSON(jsonString) {
  try {
    const data = JSON.parse(jsonString);
    if (data.products && Array.isArray(data.products)) {
      localStorage.setItem(STORAGE_KEYS.PRODUCTS, JSON.stringify(data.products));
    }
    if (data.reviews && Array.isArray(data.reviews)) {
      localStorage.setItem(STORAGE_KEYS.REVIEWS, JSON.stringify(data.reviews));
    }
    if (data.bookings && Array.isArray(data.bookings)) {
      localStorage.setItem(STORAGE_KEYS.BOOKINGS, JSON.stringify(data.bookings));
    }
    return true;
  } catch (err) {
    console.error('Import failed:', err);
    return false;
  }
}
