document.addEventListener("DOMContentLoaded", () => {
  const signupForm = document.getElementById("signupForm");
  if (!signupForm) return;

  signupForm.addEventListener("submit", async function (e) {
    e.preventDefault();

    // Clear old errors
    document.querySelectorAll(".error").forEach(el => el.textContent = "");

    const username = document.getElementById("username").value.trim();
    const email    = document.getElementById("email").value.trim();
    const password = document.getElementById("password").value.trim();

    let valid = true;

    if (!username) {
      document.getElementById("username-error").textContent = "Username is required.";
      valid = false;
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!email) {
      document.getElementById("email-error").textContent = "Email is required.";
      valid = false;
    } else if (!emailPattern.test(email)) {
      document.getElementById("email-error").textContent = "Enter a valid email address.";
      valid = false;
    }

    if (password.length < 6) {
      document.getElementById("password-error").textContent = "Password must be at least 6 characters.";
      valid = false;
    }

    if (!valid) return;

    try {
      const res = await fetch(`${window.API_BASE}/api/auth/signup`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, email, password })
      });

      const data = await res.json();

      if (res.ok) {
        alert("Account created! Please sign in.");
        window.location.href = "Login.html";
      } else {
        document.getElementById("email-error").textContent = data.message || "Signup failed.";
      }
    } catch (err) {
      console.error(err);
      alert("Cannot reach server. Is the backend running?");
    }
  });
});
