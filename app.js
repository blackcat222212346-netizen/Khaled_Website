// app.js
document.addEventListener("DOMContentLoaded", () => {
  // ✅ Show logged in user
  const username = sessionStorage.getItem("username");
  const userDisplay = document.getElementById("userDisplay");
  if (username && userDisplay) {
    userDisplay.textContent = "Welcome, " + username;
  }

  // ✅ Load products
  const featured = document.getElementById("all-products");
  if (featured) {
    // Get products or seed defaults
    let products = JSON.parse(localStorage.getItem("products"));

    if (!products) {
    // Example product array
const products = [
  { name: "Intel Core i9-14900HX", price: "$549.99", description: "High-performance CPU for gaming and multitasking" },
  { name: "Red Dragon Mechanical Keyboard", price: "$79.99", description: "RGB backlit keyboard with tactile switches" },
  { name: "NVIDIA RTX 5090 GPU", price: "$900.00", description: "Top-tier graphics card for extreme gaming" }
];

// Grab container
const allProductsDiv = document.getElementById("allProducts");

// Create wrapper container for grid
const productsContainer = document.createElement("div");
productsContainer.classList.add("products");

// Generate cards dynamically
products.forEach(product => {
  const card = document.createElement("div");
  card.classList.add("product-card");

  card.innerHTML =`
    <h3>${product.name}</h3>
    <p><strong>Price:</strong> ${product.price}</p>
    <p>${product.description}</p>`
  ;

  productsContainer.appendChild(card);
});

// Insert into DOM
allProductsDiv.appendChild(productsContainer);
      localStorage.setItem("products", JSON.stringify(products));
    }

    // Display products
    products.forEach(p => {
      const div = document.createElement("div");
      div.textContent = `${p.name} - $${p.price}`;
      featured.appendChild(div);
    });
  }
});

