// ========= GLOBAL =========
let cart = [];

// ========= MODAL =========
function openModal(id) {
  const modal = document.getElementById(id);
  if (modal) modal.style.display = "flex";
}
function closeModal(id) {
  const modal = document.getElementById(id);
  if (modal) modal.style.display = "none";
}
window.onclick = function(event) {
  if (event.target.classList.contains("modal")) {
    event.target.style.display = "none";
  }
};

// ========= FILTERS =========
function filterProducts() {
  let term = document.getElementById("searchInput").value.toLowerCase();
  document.querySelectorAll(".product-card").forEach(card => {
    let text = card.querySelector("h3").innerText.toLowerCase();
    card.style.display = text.includes(term) ? "" : "none";
  });
}

function filterCategory(category) {
  document.querySelectorAll(".product-card").forEach(card => {
    card.style.display = (category === "all" || card.dataset.category === category)
                        ? "" : "none";
  });
}