const tokohData = [ /* SEMUA DATA KAMU TETAP DI SINI (tidak aku hapus) */ ];
const quotes = [ /* QUOTES KAMU TETAP */ ];

let searchQuery = "";
let activeFilter = "all";
let qIdx = 0;

const grid = document.getElementById("grid");
const countLabel = document.getElementById("countLabel");
const searchInput = document.getElementById("searchInput");

function getFilteredData() {
  let data = tokohData;

  if (activeFilter !== "all") {
    data = data.filter(t => t.field === activeFilter);
  }

  if (searchQuery.trim() !== "") {
    data = data.filter(t =>
      t.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      t.bio.toLowerCase().includes(searchQuery.toLowerCase())
    );
  }

  return data;
}

function renderCards() {
  const data = getFilteredData();
  countLabel.textContent = `${data.length} tokoh`;
  grid.innerHTML = "";

  data.forEach(t => {
    const card = document.createElement("div");
    card.className = "card";
    card.innerHTML = `<h3>${t.name}</h3><p>${t.years}</p>`;
    card.onclick = () => openModal(t.name);
    grid.appendChild(card);
  });
}

/* FILTER */
document.querySelectorAll(".filter-btn").forEach(btn => {
  btn.onclick = () => {
    document.querySelectorAll(".filter-btn").forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    activeFilter = btn.dataset.filter;
    renderCards();
  };
});

/* SEARCH */
searchInput.oninput = (e) => {
  searchQuery = e.target.value;
  renderCards();
};

/* MODAL */
function openModal(name) {
  const t = tokohData.find(x => x.name === name);
  alert(t.name); // nanti bisa kamu upgrade
}

/* MENU */
function toggleMenu() {
  document.querySelector(".header-nav").classList.toggle("show");
}

/* INIT */
document.addEventListener("DOMContentLoaded", () => {
  renderCards();
});