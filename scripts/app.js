// Select elements
const productList = document.getElementById("product-list");
const loader = document.getElementById("loader");
const cartCount = document.getElementById("cart-count");

// Show loader initially
loader.style.display = "block";
productList.style.display = "none";

// Fetch Products from API
async function fetchProducts() {
  try {
    const res = await fetch("https://fakestoreapi.com/products");
    const data = await res.json();
    displayProducts(data);
  } catch (error) {
    console.error("Error fetching products:", error);
    loader.style.display = "none";
    productList.innerHTML = `<p>⚠️ Failed to load products. Please try again later.</p>`;
  }
}

// Display Product Cards
function displayProducts(products) {
  loader.style.display = "none";
  productList.style.display = "grid";

  productList.innerHTML = products
    .map(
      (product) => `
      <div class="product-card">
        <img src="${product.image}" alt="${product.title}" loading="lazy" />
        <h3>${product.title}</h3>
        <p>₹ ${(product.price * 83).toFixed(2)}</p>
        <div class="product-actions">
          <button class="view-btn" onclick="viewProduct(${product.id})">View Product</button>
          <button class="cart-btn" onclick="addToCart(${product.id}, '${product.title}', ${product.price}, '${product.image}')">Add to Cart</button>
        </div>
      </div>
    `
    )
    .join("");
}

// Redirect to Product Detail Page
function viewProduct(id) {
  window.location.href = `product.html?id=${id}`;
}

// Add to Cart Function
function addToCart(id, title, price, image) {
  let cart = JSON.parse(localStorage.getItem("cart")) || [];

  const existing = cart.find((item) => item.id === id);

  if (existing) {
    existing.quantity += 1;
  } else {
    cart.push({
      id,
      title,
      price,
      image,
      quantity: 1,
    });
  }

  localStorage.setItem("cart", JSON.stringify(cart));
  updateCartCount();
  showCartMessage(title);
}

// Show confirmation message
function showCartMessage(productName) {
  const msg = document.createElement("div");
  msg.className = "cart-msg";
  msg.textContent = `✅ ${productName} added to cart!`;
  document.body.appendChild(msg);

  setTimeout(() => msg.remove(), 2000);
}

// Update Cart Count
function updateCartCount() {
  const cart = JSON.parse(localStorage.getItem("cart")) || [];
  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
  cartCount.textContent = totalItems;
}

// Initialize
fetchProducts();
updateCartCount();
// Redirect to cart page when clicking cart icon
document.getElementById("view-cart").addEventListener("click", () => {
  window.location.href = "cart.html";
});
