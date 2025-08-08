// User management functions
function saveUser(userData) {
  let users = JSON.parse(localStorage.getItem("users")) || [];
  
  // Initialize empty cart for new users
  if (!userData.cart) {
    userData.cart = [];
  }
  
  // Check if user already exists
  const existingUserIndex = users.findIndex(user => user.username === userData.username);
  
  if (existingUserIndex !== -1) {
    // Preserve existing cart when updating user
    userData.cart = users[existingUserIndex].cart || [];
    users[existingUserIndex] = userData;
  } else {
    // Add new user
    users.push(userData);
  }
  
  localStorage.setItem("users", JSON.stringify(users));
}

function getUser(username) {
  let users = JSON.parse(localStorage.getItem("users")) || [];
  return users.find(user => user.username === username);
}

// Cart management functions
function addToCart(product) {
  const currentUser = getCurrentUser();
  if (!currentUser) {
    alert("Please login to add items to cart");
    window.location.href = "auth/login.html?return=" + encodeURIComponent(window.location.pathname);
    return false;
  }

  let users = JSON.parse(localStorage.getItem("users")) || [];
  const userIndex = users.findIndex(user => user.username === currentUser);
  
  if (userIndex !== -1) {
    // Ensure cart exists
    if (!users[userIndex].cart) {
      users[userIndex].cart = [];
    }
    
    // Check if product already exists in cart
    const existingItemIndex = users[userIndex].cart.findIndex(
      item => item.id === product.id && (!product.size || item.size === product.size)
    );
    
    if (existingItemIndex !== -1) {
      // Update quantity if product exists
      users[userIndex].cart[existingItemIndex].quantity = (users[userIndex].cart[existingItemIndex].quantity || 1) + (product.quantity || 1);
    } else {
      // Add new product to cart
      users[userIndex].cart.push({
        ...product,
        quantity: product.quantity || 1
      });
    }
    
    localStorage.setItem("users", JSON.stringify(users));
    updateAuthLinks();
    return true;
  }
  
  return false;
}

function getCart() {
  const currentUser = getCurrentUser();
  if (!currentUser) return [];
  
  const user = getUser(currentUser);
  return user && user.cart ? user.cart : [];
}

function getCartCount() {
  const cart = getCart();
  return cart.reduce((total, item) => total + (item.quantity || 1), 0);
}

function clearCart() {
  const currentUser = getCurrentUser();
  if (!currentUser) return false;
  
  let users = JSON.parse(localStorage.getItem("users")) || [];
  const userIndex = users.findIndex(user => user.username === currentUser);
  
  if (userIndex !== -1) {
    users[userIndex].cart = [];
    localStorage.setItem("users", JSON.stringify(users));
    updateAuthLinks();
    return true;
  }
  
  return false;
}

// Login/Logout functions
function loginUser(username, password) {
  const user = getUser(username);
  if (!user) {
    alert("User not found.");
    return false;
  }

  if (user.password !== password) {
    alert("Incorrect password.");
    return false;
  }

  localStorage.setItem("currentUser", username);
  updateAuthLinks();
  alert("Login successful!");
  return true;
}

function logoutUser() {
  localStorage.removeItem("currentUser");
  updateAuthLinks();
  window.location.reload();
}

// Helper functions
function getCurrentUser() {
  return localStorage.getItem("currentUser");
}

function isLoggedIn() {
  return !!getCurrentUser();
}

function updateAuthLinks() {
  const authLinks = document.getElementById("auth-links");
  const user = getCurrentUser();

  if (authLinks) {
    if (user) {
      authLinks.innerHTML = `
        <span>Welcome, ${user}</span>
        <a href="#" onclick="logoutUser()">Logout</a>
        <a href="cart.html">Cart (${getCartCount()})</a>
      `;
    } else {
      authLinks.innerHTML = `
        <a href="auth/login.html">Login</a>
        <a href="auth/register.html">Register</a>
      `;
    }
  }
}

// Initialize auth links when page loads
document.addEventListener('DOMContentLoaded', updateAuthLinks);