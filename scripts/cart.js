// Elements
const cartContainer = document.getElementById("cart-container");
const cartTotal = document.getElementById("cart-total");
const cartCount = document.getElementById("cart-count");
const checkoutBtn = document.getElementById("checkout-btn");

// Load cart from localStorage
let cart = JSON.parse(localStorage.getItem("cart")) || [];

// Display cart items
function displayCart() {
  if (cart.length === 0) {
    cartContainer.innerHTML = `<p class="empty">🛒 Your cart is empty!</p>`;
    cartTotal.textContent = "0.00";
    checkoutBtn.disabled = true;
    updateCartCount();
    return;
  }

  cartContainer.innerHTML = cart
    .map(
      (item) => `
      <div class="cart-item">
        <img src="${item.image}" alt="${item.title}" />
        <div class="item-details">
          <h4>${item.title}</h4>
          <p>Price: ₹ ${(item.price * 83).toFixed(2)}</p>
          <div class="quantity-control">
            <button onclick="updateQuantity(${item.id}, -1)">−</button>
            <span>${item.quantity}</span>
            <button onclick="updateQuantity(${item.id}, 1)">+</button>
          </div>
          <p>Subtotal: ₹ ${(item.price * 83 * item.quantity).toFixed(2)}</p>
          <button class="remove-btn" onclick="removeItem(${item.id})">Remove</button>
        </div>
      </div>
    `
    )
    .join("");

  updateTotal();
  updateCartCount();
  checkoutBtn.disabled = false;
}

// Update quantity
function updateQuantity(id, change) {
  cart = cart.map((item) => {
    if (item.id === id) {
      item.quantity = Math.max(1, item.quantity + change);
    }
    return item;
  });
  localStorage.setItem("cart", JSON.stringify(cart));
  displayCart();
}

// Remove item
function removeItem(id) {
  cart = cart.filter((item) => item.id !== id);
  localStorage.setItem("cart", JSON.stringify(cart));
  displayCart();
}

// Update total price
function updateTotal() {
  const total = cart.reduce(
    (sum, item) => sum + item.price * 83 * item.quantity,
    0
  );
  cartTotal.textContent = total.toFixed(2);
}

// Update cart count
function updateCartCount() {
  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
  cartCount.textContent = totalItems;
}

// Continue shopping
function continueShopping() {
  window.location.href = "index.html";
}

// Initialize
displayCart();
