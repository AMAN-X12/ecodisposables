// FIX: Removed stray word 'total' that was a syntax error on line 2
const cartTableBody = document.getElementById("cartTableBody");

function loadCart() {
  const userId = localStorage.getItem("userId");

  if (!userId) {
    cartTableBody.innerHTML = "<tr class='msg-row'><td colspan='4'><i class='fa-solid fa-user'></i> Please <a href='Login.html' style='color:var(--green-bright); font-weight:700;'>log in</a> to view your cart.</td></tr>";
    document.getElementById("grandTotal").textContent = "0";
    return;
  }

  fetch(`${window.API_BASE}/api/cart?userId=${userId}`)
    .then(res => {
      if (!res.ok) throw new Error("Failed to fetch cart");
      return res.json();
    })
    .then(cart => {
      if (!cart || !cart.products || cart.products.length === 0) {
        cartTableBody.innerHTML = "<tr class='msg-row'><td colspan='4'><i class='fa-solid fa-cart-shopping'></i> Your cart is empty. <a href='Product.html' style='color:var(--green-bright); font-weight:700;'>Shop now!</a></td></tr>";
        document.getElementById("grandTotal").textContent = "0";
        return;
      }

      cartTableBody.innerHTML = "";
      let total = 0;

      cart.products.forEach(item => {
        const product = item.productId;
        if (!product) return;

        const quantity  = item.quantity;
        const lineTotal = product.price * quantity;
        total += lineTotal;

        const row = document.createElement("tr");
        row.innerHTML = `
          <td>
            <div class="product-cell">
              <img src="${window.API_BASE}/images/${product.image}" alt="${product.name}" onerror="this.src='logo.png'">
              <strong>${product.name}</strong>
            </div>
          </td>
          <td>Rs ${product.price}</td>
          <td>${quantity}</td>
          <td><strong>Rs ${lineTotal}</strong></td>
        `;
        cartTableBody.appendChild(row);
      });

      document.getElementById("grandTotal").textContent = total;
    })
    .catch(err => {
      console.error(err);
      cartTableBody.innerHTML = "<tr class='msg-row'><td colspan='4' style='color:#c0392b;'><i class='fa-solid fa-triangle-exclamation'></i> Error loading cart. Please try again.</td></tr>";
    });
}

document.addEventListener("DOMContentLoaded", loadCart);
