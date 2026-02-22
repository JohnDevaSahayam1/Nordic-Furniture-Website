

// Single LocalStorage Key
const CART_KEY = "shopping_cart";

// Cart state
let cart = [];



// Initialize cart from LocalStorage
function initCart() {
  const savedCart = localStorage.getItem(CART_KEY);
  if (savedCart) {
    cart = JSON.parse(savedCart);
  }
  updateCartCount();
}



// Save cart to LocalStorage
function saveCart() {
  localStorage.setItem(CART_KEY, JSON.stringify(cart));
  updateCartCount();
}



// Update cart count in navbar
function updateCartCount() {
  const cartCountElements = document.querySelectorAll('.cart-count');
  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
  
  cartCountElements.forEach(element => {
    element.textContent = totalItems;
    if (totalItems > 0) {
      element.classList.add('active');
    } else {
      element.classList.remove('active');
    }
  });
}



// Add item to cart
function addToCart(productId, quantity = 1) {
  const products = window.products || [];
  const product = products.find(p => p.id === productId);
  
  if (!product) {
    showToast('error', 'Error', 'Product not found');
    return false;
  }
  
  const existingItem = cart.find(item => item.id === productId);
  
  if (existingItem) {
    existingItem.quantity += quantity;
  } else {
    cart.push({
      id: product.id,
      name: product.name,
      price: product.price,
      image: product.image,
      category: product.category,
      quantity: quantity
    });
  }
  
  saveCart();
  showToast('success', 'Added to Cart', `${product.name} has been added to your cart`);
  return true;
}



// Remove item from cart
function removeFromCart(productId) {
  const index = cart.findIndex(item => item.id === productId);
  
  if (index > -1) {
    const item = cart[index];
    cart.splice(index, 1);
    saveCart();
    renderCart(); 
    updateTotal();
    showToast('success', 'Removed', `${item.name} has been removed from your cart`);
    return true;
  }
  
  return false;
}



// Update item quantity
function updateQuantity(productId, change) {
  const item = cart.find(item => item.id === productId);
  
  if (item) {
    const newQuantity = item.quantity + change;
    
    if (newQuantity <= 0) {
      return removeFromCart(productId);
    }
    
    item.quantity = newQuantity;
    saveCart();
    renderCart(); 
    updateTotal(); 
    return true;
  }
  
  return false;
}



// Calculate cart total
function calculateTotal() {
  return cart.reduce((total, item) => total + (item.price * item.quantity), 0);
}

// Format price - Indian Rupees
function formatPrice(price) {
  return '₹' + price.toLocaleString('en-IN');
}



// Render cart items
function renderCart() {
  const cartContainer = document.getElementById("cart-items");
  const cartEmpty = document.getElementById("cart-empty");
  const cartContent = document.getElementById("cart-content");
  
  if (!cartContainer) return;
  
  // Get cart from LocalStorage
  const cart = JSON.parse(localStorage.getItem(CART_KEY)) || [];
  
  if (cart.length === 0) {
    if (cartEmpty) cartEmpty.style.display = "block";
    if (cartContent) cartContent.style.display = "none";
    cartContainer.innerHTML = "";
    return;
  }
  
  if (cartEmpty) cartEmpty.style.display = "none";
  if (cartContent) cartContent.style.display = "grid";
  
  cartContainer.innerHTML = cart.map(item => `
    <div class="cart-item" data-id="${item.id}">
      <div class="cart-item-image">
        <img src="${item.image}" alt="${item.name}">
      </div>
      <div class="cart-item-details">
        <span class="cart-item-category">${item.category}</span>
        <h3>${item.name}</h3>
        <span class="cart-item-price">${formatPrice(item.price)}</span>
      </div>
      <div class="cart-item-actions">
        <div class="quantity-control">
          <button class="quantity-btn" onclick="updateQuantity(${item.id}, -1)">−</button>
          <span class="quantity-value">${item.quantity}</span>
          <button class="quantity-btn" onclick="updateQuantity(${item.id}, 1)">+</button>
        </div>
        <button class="remove-btn" onclick="removeFromCart(${item.id})">Remove</button>
      </div>
    </div>
  `).join('');
  
  updateTotal();
}



// Update cart total
function updateTotal() {
  const cart = JSON.parse(localStorage.getItem(CART_KEY)) || [];
  const subtotalElement = document.getElementById("cart-subtotal");
  const totalElement = document.getElementById("cart-total");
  
  const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  
  if (subtotalElement) {
    subtotalElement.textContent = formatPrice(total);
  }
  
  if (totalElement) {
    totalElement.textContent = formatPrice(total);
  }
}



// Render featured products on homepage
function renderFeaturedProducts() {
  const featuredContainer = document.getElementById('featured-products');
  
  if (!featuredContainer) return;
  
  const featuredProducts = window.products ? window.products.slice(0, 8) : [];
  
  featuredContainer.innerHTML = featuredProducts.map(product => createProductCard(product)).join('');
}

// Create product card HTML
function createProductCard(product) {
  const badgeHTML = product.badge ? `<span class="product-badge badge-${product.badge.toLowerCase().replace(' ', '-')}">${product.badge}</span>` : '';
  const originalPriceHTML = product.originalPrice ? `<span class="original-price">${formatPrice(product.originalPrice)}</span>` : '';
  
  return `
    <div class="product-card" data-id="${product.id}">
      <div class="product-image">
        <img src="${product.image}" alt="${product.name}">
        ${badgeHTML}
        <div class="product-actions">
          <button class="product-action-btn" onclick="openQuickView(${product.id})" title="Quick View">
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path>
              <circle cx="12" cy="12" r="3"></circle>
            </svg>
          </button>
          <button class="product-action-btn wishlist-btn" onclick="addToWishlist(${product.id})" title="Add to Wishlist">
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
            </svg>
          </button>
          <button class="product-action-btn" onclick="addToCart(${product.id})" title="Add to Cart">
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <circle cx="9" cy="21" r="1"></circle>
              <circle cx="20" cy="21" r="1"></circle>
              <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"></path>
            </svg>
          </button>
        </div>
      </div>
      <div class="product-info">
        <span class="product-category">${product.category}</span>
        <h3>${product.name}</h3>
        <div class="product-rating">
          <span class="stars">${'★'.repeat(Math.floor(product.rating))}${'☆'.repeat(5 - Math.floor(product.rating))}</span>
          <span class="rating-count">(${product.reviews})</span>
        </div>
        <div class="product-price">
          <span class="price">${formatPrice(product.price)}</span>
          ${originalPriceHTML}
        </div>
      </div>
    </div>
  `;
}

// Render all products with filters
function renderProducts(productsToRender) {
  const productsContainer = document.getElementById('products-results');
  
  if (!productsContainer) return;
  
  if (productsToRender.length === 0) {
    productsContainer.innerHTML = `
      <div class="no-products">
        <p>No products found matching your criteria.</p>
      </div>
    `;
    return;
  }
  
  productsContainer.innerHTML = productsToRender.map(product => createProductCard(product)).join('');
}

// Filter products by category
function filterProducts(category) {
  const allProducts = window.products || [];
  
  if (category === 'all') {
    return allProducts;
  }
  
  return allProducts.filter(product => product.category === category);
}

// Search products
function searchProducts(query) {
  const allProducts = window.products || [];
  const searchTerm = query.toLowerCase().trim();
  
  if (!searchTerm) {
    return allProducts;
  }
  
  return allProducts.filter(product => 
    product.name.toLowerCase().includes(searchTerm) ||
    product.category.toLowerCase().includes(searchTerm) ||
    product.description.toLowerCase().includes(searchTerm)
  );
}



document.addEventListener("DOMContentLoaded", function() {
  // Initialize cart from LocalStorage
  initCart();
  
  // Render cart if on cart page
  if (document.getElementById("cart-items")) {
    renderCart();
  }
  
  // Render featured products if on homepage
  if (document.getElementById('featured-products')) {
    renderFeaturedProducts();
  }
});



window.addToCart = addToCart;
window.removeFromCart = removeFromCart;
window.updateQuantity = updateQuantity;
window.renderCart = renderCart;
window.updateTotal = updateTotal;
window.renderProducts = renderProducts;
window.filterProducts = filterProducts;
window.searchProducts = searchProducts;
window.formatPrice = formatPrice;
