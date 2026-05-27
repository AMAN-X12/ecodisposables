document.getElementById("loginForm").addEventListener("submit", async (e) => {
  e.preventDefault();

  const email = document.getElementById("login-email").value.trim();
  const password = document.getElementById("login-password").value.trim();
  const errorEl = document.getElementById("login-error");
  errorEl.textContent = "";

  try {
    const res = await fetch(`${window.API_BASE}/api/auth/login`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, password })
    });

    const data = await res.json();

    if (res.ok) {
      localStorage.setItem("userId", data.userId);
      localStorage.setItem("username", data.username);
      window.location.href = "Product.html";
    } else {
      errorEl.textContent = data.message || "Login failed. Please try again.";
    }
  } catch (err) {
    console.error(err);
    errorEl.textContent = "Cannot reach server. Please try again later.";
  }
});
