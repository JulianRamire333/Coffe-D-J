console.log("JS cargado");

// Esperar a que cargue todo el HTML
document.addEventListener("DOMContentLoaded", () => {

  let cart = [];
  let total = 0;

  const buttons = document.querySelectorAll(".add-cart");
  const cartItems = document.getElementById("cart-items");
  const totalEl = document.getElementById("total");
  const countEl = document.getElementById("cart-count");

  // Agregar al carrito
  buttons.forEach(btn => {
    btn.addEventListener("click", (e) => {

      const card = e.target.closest(".card");

      if (!card) return; // seguridad

      const name = card.dataset.name;
      const price = parseFloat(card.dataset.price);

      cart.push({ name, price });
      total += price;

      updateCart();
    });
  });

  function updateCart() {
    cartItems.innerHTML = "";

    cart.forEach(item => {
      const li = document.createElement("li");
      li.textContent = `${item.name} - $${item.price}`;
      cartItems.appendChild(li);
    });

    totalEl.textContent = total;
    countEl.textContent = cart.length;
  }

  // Botón explorar
  const exploreBtn = document.getElementById("explore-btn");
  const products = document.getElementById("products");

  if (exploreBtn && products) {
    exploreBtn.addEventListener("click", () => {
      products.scrollIntoView({ behavior: "smooth" });
    });
  }

});




