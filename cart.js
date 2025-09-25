
// Get cart from localStorage
function getCart() {
  return JSON.parse(localStorage.getItem("cart")) || [];
}

// Save cart to localStorage
function saveCart(cart) {
  localStorage.setItem("cart", JSON.stringify(cart));
}

// Add product to cart
function addToCart(product) {
  let cart = getCart();
  let exist = cart.find(item => item.id === product.id);

  if (exist) {
    exist.quantity += product.quantity || 1;
  } else {
    product.quantity = product.quantity || 1;
    cart.push(product);
  }

  saveCart(cart);
  alert(product.name + " added to cart");
}

function renderCart() {
  let cart = getCart();
  let cartContainer = document.getElementById("cart-items");
  let total = 0;

  if (!cartContainer) return;

  cartContainer.innerHTML = "";

  cart.forEach(item => {
    let div = document.createElement("div");
    div.textContent = `${item.name} - $${item.price} x ${item.quantity}`;
    cartContainer.appendChild(div);

    total += item.price * item.quantity;
  });

  const totalEl = document.getElementById("cart-total");
  if (totalEl) {
    totalEl.textContent = "Total: $" + total.toFixed(2);
  }
}


function clearCart() {
  localStorage.removeItem("cart");
  renderCart();
}