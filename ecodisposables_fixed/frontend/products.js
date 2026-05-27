document.addEventListener("DOMContentLoaded", () => {
  const container = document.getElementById("productsContainer");

  fetch(`${window.API_BASE}/api/products`)
    .then(res => {
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      return res.json();
    })
    .then(products => {
      if (!products.length) {
        container.innerHTML = "<div class='loading-msg'>No products found. Please seed the database.</div>";
        return;
      }

      container.innerHTML = "";

      products.forEach(product => {
        const card = document.createElement("div");
        card.className = "card";
        card.innerHTML = `
          <img src="${window.API_BASE}/images/${product.image}" alt="${product.name}" onerror="this.src='logo.png'">
          <div class="card-body">
            <h3>${product.name}</h3>
            <p class="pack-size">${product.packSize || "Standard Pack"}</p>
            <p class="price">Rs ${product.price || "TBD"}</p>
            <button class="add-to-cart-btn" data-id="${product._id}">
              <i class="fa-solid fa-cart-plus"></i> &nbsp;Add to Cart
            </button>
          </div>
        `;
        container.appendChild(card);
      });
    })
    .catch(err => {
      console.error("Error loading products:", err);
      container.innerHTML = "<div class='loading-msg error-msg'><i class='fa-solid fa-triangle-exclamation'></i> Failed to load products. Please check your connection.</div>";
    });

  // Event delegation for Add to Cart buttons
  container.addEventListener("click", (e) => {
    const btn = e.target.closest(".add-to-cart-btn");
    if (!btn) return;
    const productId = btn.getAttribute("data-id");
    addToCartAPI(productId, btn);
  });
});

function addToCartAPI(productId, btn) {
  const userId = localStorage.getItem("userId");
  if (!userId) {
    alert("Please log in first to add items to your cart.");
    window.location.href = "Form.html";
    return;
  }

  btn.disabled = true;
  btn.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> Adding...';

  fetch(`${window.API_BASE}/api/cart`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ userId, productId, quantity: 1 })
  })
    .then(res => res.json())
    .then(() => {
      btn.innerHTML = '<i class="fa-solid fa-check"></i> Added!';
      btn.style.background = "var(--green-bright)";
      setTimeout(() => {
        btn.disabled = false;
        btn.innerHTML = '<i class="fa-solid fa-cart-plus"></i> &nbsp;Add to Cart';
        btn.style.background = "";
      }, 1800);
    })
    .catch(err => {
      console.error(err);
      btn.disabled = false;
      btn.innerHTML = "Error — Try Again";
    });
}
