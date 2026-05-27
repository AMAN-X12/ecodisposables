document.addEventListener("DOMContentLoaded", () => {
  // Highlight active nav link
  const currentFile = window.location.pathname.split("/").pop();
  document.querySelectorAll("nav a").forEach(link => {
    if (link.getAttribute("href") === currentFile) {
      link.classList.add("active");
    }
  });

  // Search bar click
  const searchBar = document.querySelector(".searchBar");
  if (searchBar) {
    searchBar.style.cursor = "pointer";
    searchBar.addEventListener("click", () => {
      const query = prompt("What are you looking for?");
      if (query) {
        window.location.href = `Product.html`;
      }
    });
  }
});
