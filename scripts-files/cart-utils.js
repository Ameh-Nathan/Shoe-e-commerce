function updateCartCounter() {
  let cart = JSON.parse(localStorage.getItem("cart")) || [];
  let totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);

  let counter = document.getElementById("cart-count");
  if (counter) {
    counter.textContent = totalItems;
  }
}

// Run automatically on page load
document.addEventListener("DOMContentLoaded", updateCartCounter);
