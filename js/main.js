// ========================================
// Nordic Luxury - Main JavaScript
// ========================================

// Make products available globally
window.products = products;

// ========================================
// HEADER & NAVIGATION
// ========================================

// Header scroll effect
function initHeader() {
  const header = document.querySelector('.header');
  
  if (!header) return;
  
  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  });
}

// Mobile menu toggle
function initMobileMenu() {
  const hamburger = document.querySelector('.hamburger');
  const navMenu = document.querySelector('.nav-menu');
  
  if (!hamburger || !navMenu) return;
  
  hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navMenu.classList.toggle('active');
  });
  
  // Close menu when clicking a link
  const navLinks = document.querySelectorAll('.nav-link');
  navLinks.forEach(link => {
    link.addEventListener('click', () => {
      hamburger.classList.remove('active');
      navMenu.classList.remove('active');
    });
  });
}

// ========================================
// SCROLL TO TOP
// ========================================

function initScrollToTop() {
  const scrollBtn = document.createElement('div');
  scrollBtn.className = 'scroll-to-top';
  scrollBtn.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
      <polyline points="18 15 12 9 6 15"></polyline>
    </svg>
  `;
  document.body.appendChild(scrollBtn);
  
  window.addEventListener('scroll', () => {
    if (window.scrollY > 300) {
      scrollBtn.classList.add('visible');
    } else {
      scrollBtn.classList.remove('visible');
    }
  });
  
  scrollBtn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}

// ========================================
// TOAST NOTIFICATIONS
// ========================================

function showToast(type, title, message) {
  // Remove existing toast container if not present
  let container = document.querySelector('.toast-container');
  
  if (!container) {
    container = document.createElement('div');
    container.className = 'toast-container';
    document.body.appendChild(container);
  }
  
  const toast = document.createElement('div');
  toast.className = `toast ${type}`;
  
  const iconSVG = type === 'success' 
    ? '<path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path><polyline points="22 4 12 14.01 9 11.01"></polyline>'
    : type === 'error'
    ? '<circle cx="12" cy="12" r="10"></circle><line x1="15" y1="9" x2="9" y2="15"></line><line x1="9" y1="9" x2="15" y2="15"></line>'
    : '<circle cx="12" cy="12" r="10"></circle><line x1="12" y1="16" x2="12" y2="12"></line><line x1="12" y1="8" x2="12.01" y2="8"></line>';
  
  toast.innerHTML = `
    <svg class="toast-icon" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
      ${iconSVG}
    </svg>
    <div class="toast-content">
      <div class="toast-title">${title}</div>
      <div class="toast-message">${message}</div>
    </div>
    <button class="toast-close" onclick="this.parentElement.remove()">
      <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
        <line x1="18" y1="6" x2="6" y2="18"></line>
        <line x1="6" y1="6" x2="18" y2="18"></line>
      </svg>
    </button>
  `;
  
  container.appendChild(toast);
  
  // Auto remove after 4 seconds
  setTimeout(() => {
    if (toast.parentElement) {
      toast.style.animation = 'slideOut 0.3s ease forwards';
      setTimeout(() => toast.remove(), 300);
    }
  }, 4000);
}

// Make showToast available globally
window.showToast = showToast;

// ========================================
// WISHLIST FUNCTIONALITY
// ========================================

let wishlist = [];

function initWishlist() {
  const savedWishlist = localStorage.getItem('nordicWishlist');
  if (savedWishlist) {
    wishlist = JSON.parse(savedWishlist);
  }
  updateWishlistCount();
}

function saveWishlist() {
  localStorage.setItem('nordicWishlist', JSON.stringify(wishlist));
  updateWishlistCount();
}

function updateWishlistCount() {
  const wishlistCountElements = document.querySelectorAll('.wishlist-count');
  
  wishlistCountElements.forEach(element => {
    element.textContent = wishlist.length;
    if (wishlist.length > 0) {
      element.classList.add('active');
    } else {
      element.classList.remove('active');
    }
  });
}

function addToWishlist(productId) {
  const product = products.find(p => p.id === productId);
  
  if (!product) {
    showToast('error', 'Error', 'Product not found');
    return false;
  }
  
  if (wishlist.some(item => item.id === productId)) {
    showToast('info', 'Already Added', `${product.name} is already in your wishlist`);
    return false;
  }
  
  wishlist.push({
    id: product.id,
    name: product.name,
    price: product.price,
    image: product.image,
    category: product.category
  });
  
  saveWishlist();
  showToast('success', 'Added to Wishlist', `${product.name} has been added to your wishlist`);
  return true;
}

function removeFromWishlist(productId) {
  const index = wishlist.findIndex(item => item.id === productId);
  
  if (index > -1) {
    const item = wishlist[index];
    wishlist.splice(index, 1);
    saveWishlist();
    showToast('success', 'Removed', `${item.name} has been removed from your wishlist`);
    
    // Re-render wishlist if on wishlist page
    if (document.getElementById('wishlist-grid')) {
      renderWishlist();
    }
    return true;
  }
  
  return false;
}

function isInWishlist(productId) {
  return wishlist.some(item => item.id === productId);
}

// ========================================
// QUICK VIEW MODAL
// ========================================

function initQuickView() {
  // Create modal element
  const modal = document.createElement('div');
  modal.className = 'modal-overlay';
  modal.id = 'quick-view-modal';
  modal.innerHTML = `
    <div class="quick-view-modal">
      <button class="quick-view-close" onclick="closeQuickView()">
        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
          <line x1="18" y1="6" x2="6" y2="18"></line>
          <line x1="6" y1="6" x2="18" y2="18"></line>
        </svg>
      </button>
      <div class="quick-view-image">
        <img id="quick-view-img" src="" alt="">
      </div>
      <div class="quick-view-content">
        <span class="quick-view-category" id="quick-view-category"></span>
        <h2 id="quick-view-name"></h2>
        <div class="quick-view-rating">
          <span class="stars" id="quick-view-rating"></span>
          <span class="rating-count" id="quick-view-reviews"></span>
        </div>
        <div class="quick-view-price" id="quick-view-price"></div>
        <p class="quick-view-description" id="quick-view-description"></p>
        <div class="quick-view-actions">
          <button class="btn btn-primary" id="quick-view-add-cart">Add to Cart</button>
        </div>
      </div>
    </div>
  `;
  document.body.appendChild(modal);
  
  // Close modal on overlay click
  modal.addEventListener('click', (e) => {
    if (e.target === modal) {
      closeQuickView();
    }
  });
  
  // Close on escape key
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeQuickView();
    }
  });
}

function openQuickView(productId) {
  const product = products.find(p => p.id === productId);
  
  if (!product) return;
  
  const modal = document.getElementById('quick-view-modal');
  if (!modal) return;
  
  document.getElementById('quick-view-img').src = product.image;
  document.getElementById('quick-view-img').alt = product.name;
  document.getElementById('quick-view-category').textContent = product.category;
  document.getElementById('quick-view-name').textContent = product.name;
  document.getElementById('quick-view-rating').innerHTML = '★'.repeat(Math.floor(product.rating)) + '☆'.repeat(5 - Math.floor(product.rating));
  document.getElementById('quick-view-reviews').textContent = `(${product.reviews} reviews)`;
  document.getElementById('quick-view-price').textContent = formatPrice(product.price);
  document.getElementById('quick-view-description').textContent = product.description;
  
  // Set up add to cart button
  const addCartBtn = document.getElementById('quick-view-add-cart');
  addCartBtn.onclick = () => {
    addToCart(product.id);
    closeQuickView();
  };
  
  modal.classList.add('active');
  document.body.style.overflow = 'hidden';
}

function closeQuickView() {
  const modal = document.getElementById('quick-view-modal');
  if (modal) {
    modal.classList.remove('active');
    document.body.style.overflow = '';
  }
}

// ========================================
// PRODUCTS PAGE FUNCTIONALITY
// ========================================

function initProductsPage() {
  const productsResults = document.getElementById('products-results');
  const filterButtons = document.querySelectorAll('.filter-btn');
  const searchInput = document.querySelector('.search-box input');
  const searchButton = document.querySelector('.search-box button');
  
  if (!productsResults) return;
  
  let currentCategory = 'all';
  let currentSearch = '';
  
  // Initial render
  renderProducts(products);
  
  // Filter button clicks
  filterButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      // Update active state
      filterButtons.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      
      // Filter products
      currentCategory = btn.dataset.category;
      filterAndRender();
    });
  });
  
  // Search functionality
  const performSearch = () => {
    currentSearch = searchInput.value;
    filterAndRender();
  };
  
  if (searchInput) {
    searchInput.addEventListener('input', debounce(performSearch, 300));
  }
  
  if (searchButton) {
    searchButton.addEventListener('click', performSearch);
  }
  
  function filterAndRender() {
    let filtered = products;
    
    // Apply category filter
    if (currentCategory !== 'all') {
      filtered = filtered.filter(p => p.category === currentCategory);
    }
    
    // Apply search filter
    if (currentSearch) {
      const search = currentSearch.toLowerCase();
      filtered = filtered.filter(p => 
        p.name.toLowerCase().includes(search) ||
        p.category.toLowerCase().includes(search) ||
        p.description.toLowerCase().includes(search)
      );
    }
    
    renderProducts(filtered);
  }
}

// Debounce helper function
function debounce(func, wait) {
  let timeout;
  return function executedFunction(...args) {
    const later = () => {
      clearTimeout(timeout);
      func(...args);
    };
    clearTimeout(timeout);
    timeout = setTimeout(later, wait);
  };
}

// ========================================
// CONTACT FORM VALIDATION
// ========================================

function initContactForm() {
  const form = document.getElementById('contact-form');
  
  if (!form) return;
  
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    
    // Clear previous errors
    clearErrors();
    
    // Get form values
    const name = document.getElementById('name');
    const email = document.getElementById('email');
    const phone = document.getElementById('phone');
    const message = document.getElementById('message');
    
    let isValid = true;
    
    // Validate name
    if (!name.value.trim()) {
      showError(name, 'Please enter your name');
      isValid = false;
    }
    
    // Validate email
    if (!email.value.trim()) {
      showError(email, 'Please enter your email');
      isValid = false;
    } else if (!isValidEmail(email.value)) {
      showError(email, 'Please enter a valid email');
      isValid = false;
    }
    
    // Validate phone (optional but validate if provided)
    if (phone.value.trim() && !isValidPhone(phone.value)) {
      showError(phone, 'Please enter a valid phone number');
      isValid = false;
    }
    
    // Validate message
    if (!message.value.trim()) {
      showError(message, 'Please enter your message');
      isValid = false;
    } else if (message.value.trim().length < 10) {
      showError(message, 'Message must be at least 10 characters');
      isValid = false;
    }
    
    if (isValid) {
      // Show success toast
      showToast('success', 'Message Sent!', 'Thank you for contacting us. We will get back to you soon.');
      
      // Reset form
      form.reset();
    }
  });
}

function showError(input, message) {
  const formGroup = input.closest('.form-group');
  formGroup.classList.add('has-error');
  input.classList.add('error');
  
  let errorElement = formGroup.querySelector('.error-message');
  if (!errorElement) {
    errorElement = document.createElement('div');
    errorElement.className = 'error-message';
    formGroup.appendChild(errorElement);
  }
  errorElement.textContent = message;
}

function clearErrors() {
  const formGroups = document.querySelectorAll('.form-group');
  formGroups.forEach(group => {
    group.classList.remove('has-error');
    const input = group.querySelector('input, textarea');
    if (input) input.classList.remove('error');
  });
}

function isValidEmail(email) {
  const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return re.test(email);
}

function isValidPhone(phone) {
  const re = /^[\d\s\-+()]{10,}$/;
  return re.test(phone);
}

// ========================================
// NEWSLETTER FORM
// ========================================

function initNewsletterForm() {
  const form = document.querySelector('.newsletter-form');
  
  if (!form) return;
  
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    
    const input = form.querySelector('input');
    const email = input.value.trim();
    
    if (email && isValidEmail(email)) {
      showToast('success', 'Subscribed!', 'Thank you for subscribing to our newsletter.');
      input.value = '';
    } else {
      showToast('error', 'Error', 'Please enter a valid email address.');
    }
  });
}

// ========================================
// CART PAGE FUNCTIONALITY
// ========================================

function initCartPage() {
  // Cart is already initialized in cart.js
  // This function can add additional cart page features if needed
}

// ========================================
// WISHLIST PAGE
// ========================================

function initWishlistPage() {
  const wishlistGrid = document.getElementById('wishlist-grid');
  
  if (!wishlistGrid) return;
  
  renderWishlist();
}

function renderWishlist() {
  const wishlistGrid = document.getElementById('wishlist-grid');
  const wishlistEmpty = document.getElementById('wishlist-empty');
  
  if (!wishlistGrid) return;
  
  if (wishlist.length === 0) {
    if (wishlistEmpty) wishlistEmpty.style.display = 'block';
    wishlistGrid.innerHTML = '';
    return;
  }
  
  if (wishlistEmpty) wishlistEmpty.style.display = 'none';
  
  wishlistGrid.innerHTML = wishlist.map(item => `
    <div class="product-card" data-id="${item.id}">
      <div class="product-image">
        <img src="${item.image}" alt="${item.name}">
        <div class="product-actions">
          <button class="product-action-btn" onclick="addToCart(${item.id})" title="Add to Cart">
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <circle cx="9" cy="21" r="1"></circle>
              <circle cx="20" cy="21" r="1"></circle>
              <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"></path>
            </svg>
          </button>
          <button class="product-action-btn wishlist-btn" onclick="removeFromWishlist(${item.id})" title="Remove from Wishlist">
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
            </svg>
          </button>
        </div>
      </div>
      <div class="product-info">
        <span class="product-category">${item.category}</span>
        <h3>${item.name}</h3>
        <div class="product-price">
          <span class="price">${formatPrice(item.price)}</span>
        </div>
      </div>
    </div>
  `).join('');
}

// ========================================
// SMOOTH SCROLL FOR ANCHOR LINKS
// ========================================

function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
      const href = this.getAttribute('href');
      if (href !== '#') {
        e.preventDefault();
        const target = document.querySelector(href);
        if (target) {
          target.scrollIntoView({
            behavior: 'smooth',
            block: 'start'
          });
        }
      }
    });
  });
}

// ========================================
// CATEGORY FILTER ON HOMEPAGE
// ========================================

function initCategoryLinks() {
  // Handle category cards on homepage
  const categoryCards = document.querySelectorAll('.category-card');
  
  categoryCards.forEach(card => {
    card.addEventListener('click', () => {
      const category = card.dataset.category;
      if (category) {
        window.location.href = `products.html?category=${category}`;
      }
    });
  });
}

// ========================================
// URL PARAMETER HANDLING
// ========================================

function handleURLParams() {
  const params = new URLSearchParams(window.location.search);
  const category = params.get('category');
  
  if (category && document.getElementById('products-results')) {
    // If we're on products page and have a category param
    setTimeout(() => {
      const filterBtn = document.querySelector(`[data-category="${category}"]`);
      if (filterBtn) {
        filterBtn.click();
      }
    }, 100);
  }
}

// ========================================
// UPDATE PRODUCT CARDS WITH WISHLIST & QUICK VIEW
// ========================================

// Make functions available globally
window.openQuickView = openQuickView;
window.closeQuickView = closeQuickView;
window.addToWishlist = addToWishlist;
window.removeFromWishlist = removeFromWishlist;
window.isInWishlist = isInWishlist;

// ========================================
// INITIALIZE ALL
// ========================================

document.addEventListener('DOMContentLoaded', function() {
  // Initialize all components
  initHeader();
  initMobileMenu();
  initScrollToTop();
  initWishlist();
  initQuickView();
  initProductsPage();
  initContactForm();
  initNewsletterForm();
  initWishlistPage();
  initSmoothScroll();
  initCategoryLinks();
  handleURLParams();
  
  // Initialize cart (from cart.js)
  if (typeof initCart === 'function') {
    initCart();
  }
  
  // Render featured products if on homepage
  if (document.getElementById('featured-products')) {
    if (typeof renderFeaturedProducts === 'function') {
      renderFeaturedProducts();
    }
  }
  
  // Render cart if on cart page
  if (document.getElementById('cart-items')) {
    if (typeof renderCartItems === 'function') {
      renderCartItems();
    }
  }
});

// Make functions available globally
window.isValidEmail = isValidEmail;
window.isValidPhone = isValidPhone;
window.showError = showError;
window.clearErrors = clearErrors;
