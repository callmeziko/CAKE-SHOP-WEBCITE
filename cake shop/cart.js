function getCart() {
  const user = localStorage.getItem('currentUser');
  if (!user) return [];
  
  const users = JSON.parse(localStorage.getItem('users')) || [];
  const userObj = users.find(u => u.username === user);
  return userObj?.cart || [];
}

function clearCart() {
  const user = localStorage.getItem('currentUser');
  if (!user) return;
  
  let users = JSON.parse(localStorage.getItem('users')) || [];
  const userIndex = users.findIndex(u => u.username === user);
  
  if (userIndex !== -1) {
    users[userIndex].cart = [];
    localStorage.setItem('users', JSON.stringify(users));
  }
}
// cart.js - Complete Cart Management System

// ======================
//  CART DISPLAY FUNCTIONS
// ======================

/**
 * Loads and displays cart items on page load
 */
function loadCart() {
    const cartItems = getCart();
    const cartContainer = document.getElementById('cart-items');
    const subtotalElement = document.getElementById('cart-subtotal');
    const totalElement = document.getElementById('cart-total');
    
    // Clear previous items
    cartContainer.innerHTML = '';
    
    if (cartItems.length === 0) {
        showEmptyCart();
        subtotalElement.textContent = '$0.00';
        totalElement.textContent = '$5.99'; // Default shipping
        return;
    }
    
    let subtotal = 0;
    
    // Create HTML for each cart item
    cartItems.forEach(item => {
        const itemTotal = item.price * (item.quantity || 1);
        subtotal += itemTotal;
        
        const itemElement = document.createElement('div');
        itemElement.className = 'cart-item';
        itemElement.dataset.id = item.id;
        itemElement.dataset.size = item.size || '';
        
        itemElement.innerHTML = `
            <img src="${item.image}" alt="${item.title}">
            <div class="item-details">
                <h3>${item.title}</h3>
                <p>Size: ${item.size || 'One Size'}</p>
                <p class="price">$${item.price.toFixed(2)}</p>
                <div class="quantity-controls">
                    <button class="quantity-btn minus" data-id="${item.id}" data-size="${item.size || ''}">-</button>
                    <span class="quantity">${item.quantity || 1}</span>
                    <button class="quantity-btn plus" data-id="${item.id}" data-size="${item.size || ''}">+</button>
                </div>
            </div>
            <button class="remove-btn" data-id="${item.id}" data-size="${item.size || ''}">Remove</button>
        `;
        
        cartContainer.appendChild(itemElement);
    });
    
    // Calculate totals
    const shipping = 5.99;
    const total = subtotal + shipping;
    
    subtotalElement.textContent = `$${subtotal.toFixed(2)}`;
    totalElement.textContent = `$${total.toFixed(2)}`;
    
    // Add event listeners
    setupCartEventListeners();
}

/**
 * Shows empty cart message
 */
function showEmptyCart() {
    const cartContainer = document.getElementById('cart-items');
    cartContainer.innerHTML = `
        <div class="empty-cart">
            <img src="img/empty-cart.png" alt="Empty cart">
            <h3>Your cart is empty</h3>
            <p>Looks like you haven't added anything to your cart yet</p>
            <a href="index.html" class="btn primary">Continue Shopping</a>
        </div>
    `;
}

// ======================
//  CART EVENT HANDLERS
// ======================

/**
 * Sets up all cart event listeners
 */
function setupCartEventListeners() {
    // Quantity decrease buttons
    document.querySelectorAll('.quantity-btn.minus').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const id = e.target.dataset.id;
            const size = e.target.dataset.size;
            const currentQty = parseInt(e.target.nextElementSibling.textContent);
            updateCartItem(id, size, currentQty - 1);
        });
    });
    
    // Quantity increase buttons
    document.querySelectorAll('.quantity-btn.plus').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const id = e.target.dataset.id;
            const size = e.target.dataset.size;
            const currentQty = parseInt(e.target.previousElementSibling.textContent);
            updateCartItem(id, size, currentQty + 1);
        });
    });
    
    // Remove buttons
    document.querySelectorAll('.remove-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const id = e.target.dataset.id;
            const size = e.target.dataset.size;
            removeCartItem(id, size);
        });
    });
    
    // Checkout button
    const checkoutBtn = document.getElementById('checkout-btn');
    if (checkoutBtn) {
        checkoutBtn.addEventListener('click', proceedToCheckout);
    }
}

// ======================
//  CART OPERATIONS
// ======================

/**
 * Updates cart item quantity
 */
function updateCartItem(productId, size, newQuantity) {
    if (newQuantity < 1) {
        removeCartItem(productId, size);
        return;
    }
    
    const users = JSON.parse(localStorage.getItem("users")) || [];
    const userIndex = users.findIndex(user => user.username === getCurrentUser());
    
    if (userIndex !== -1) {
        const itemIndex = users[userIndex].cart.findIndex(
            item => item.id === productId && item.size === size
        );
        
        if (itemIndex !== -1) {
            users[userIndex].cart[itemIndex].quantity = newQuantity;
            localStorage.setItem("users", JSON.stringify(users));
            loadCart();
            updateCartCounter();
        }
    }
}

/**
 * Removes item from cart
 */
function removeCartItem(productId, size) {
    const users = JSON.parse(localStorage.getItem("users")) || [];
    const userIndex = users.findIndex(user => user.username === getCurrentUser());
    
    if (userIndex !== -1) {
        users[userIndex].cart = users[userIndex].cart.filter(
            item => !(item.id === productId && item.size === size)
        );
        localStorage.setItem("users", JSON.stringify(users));
        loadCart();
        updateCartCounter();
    }
}

/**
 * Updates cart counter in navigation
 */
function updateCartCounter() {
    const cart = getCart();
    const cartCount = cart.reduce((total, item) => total + (item.quantity || 1), 0);
    
    const cartLink = document.querySelector('a[href="cart.html"]');
    if (cartLink) {
        const countSpan = cartLink.querySelector('.cart-count') || document.createElement('span');
        countSpan.className = 'cart-count';
        countSpan.textContent = cartCount;
        
        if (!cartLink.querySelector('.cart-count')) {
            cartLink.appendChild(countSpan);
        }
    }
}

/**
 * Handles checkout process
 */
function proceedToCheckout() {
    if (!isLoggedIn()) {
        alert('Please login to proceed to checkout');
        window.location.href = 'auth/login.html?return=cart.html';
        return;
    }
    
    if (getCart().length === 0) {
        alert('Your cart is empty');
        return;
    }
    
    window.location.href = 'checkout.html';
}

// ======================
//  INITIALIZATION
// ======================

// Initialize cart when page loads
document.addEventListener('DOMContentLoaded', () => {
    if (document.getElementById('cart-items')) {
        loadCart();
    }
    
    // Update cart counter on all pages
    updateCartCounter();
});