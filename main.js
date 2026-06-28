/* ============================================================
   MahsaShop — Main Script
   Handles: category icons, card rendering, sidebar drawer,
   search (homepage + category pages), and the "Buy" emoji gag.
   ============================================================ */

/* ---------- Stencil-style silhouette icons (one per category) ---------- */
const ICONS = {
  fighters: `
    <svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
      <polygon points="50,2 58,40 95,58 95,64 60,52 64,80 78,90 78,95 50,86 22,95 22,90 36,80 40,52 5,64 5,58 42,40" fill="currentColor"/>
      <circle cx="50" cy="34" r="4" fill="#fff"/>
    </svg>`,
  cars: `
    <svg viewBox="0 0 100 60" xmlns="http://www.w3.org/2000/svg">
      <path d="M5 42 Q5 32 15 30 L30 16 Q35 12 45 12 L65 12 Q75 12 80 16 L93 28 Q97 30 97 36 L97 42 Z" fill="currentColor"/>
      <rect x="40" y="16" width="24" height="14" rx="2" fill="#fff"/>
      <circle cx="25" cy="44" r="9" fill="currentColor"/><circle cx="25" cy="44" r="3.5" fill="#fff"/>
      <circle cx="78" cy="44" r="9" fill="currentColor"/><circle cx="78" cy="44" r="3.5" fill="#fff"/>
    </svg>`,
  airplanes: `
    <svg viewBox="0 0 104 56" xmlns="http://www.w3.org/2000/svg">
      <path d="M2 30 L72 26 L96 14 L102 16 L88 28 L102 30 L102 32 L88 32 L72 34 L38 42 L28 50 L18 50 L26 34 L2 34 Z" fill="currentColor"/>
      <circle cx="46" cy="28" r="1.6" fill="#fff"/><circle cx="53" cy="28" r="1.6" fill="#fff"/>
      <circle cx="60" cy="28" r="1.6" fill="#fff"/><circle cx="67" cy="28" r="1.6" fill="#fff"/>
    </svg>`,
  robots: `
    <svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
      <rect x="34" y="6" width="32" height="26" rx="6" fill="currentColor"/>
      <circle cx="44" cy="18" r="3" fill="#fff"/><circle cx="56" cy="18" r="3" fill="#fff"/>
      <rect x="22" y="34" width="56" height="40" rx="8" fill="currentColor"/>
      <rect x="10" y="38" width="12" height="32" rx="5" fill="currentColor"/>
      <rect x="78" y="38" width="12" height="32" rx="5" fill="currentColor"/>
      <rect x="28" y="76" width="16" height="20" rx="4" fill="currentColor"/>
      <rect x="56" y="76" width="16" height="20" rx="4" fill="currentColor"/>
    </svg>`,
  tanks: `
    <svg viewBox="0 0 100 90" xmlns="http://www.w3.org/2000/svg">
      <rect x="10" y="46" width="80" height="20" rx="4" fill="currentColor"/>
      <rect x="34" y="28" width="38" height="20" rx="4" fill="currentColor"/>
      <rect x="58" y="34" width="34" height="6" fill="currentColor"/>
      <rect x="6" y="66" width="88" height="10" rx="5" fill="currentColor"/>
      <circle cx="22" cy="78" r="6" fill="currentColor"/><circle cx="22" cy="78" r="2" fill="#fff"/>
      <circle cx="40" cy="78" r="6" fill="currentColor"/><circle cx="40" cy="78" r="2" fill="#fff"/>
      <circle cx="58" cy="78" r="6" fill="currentColor"/><circle cx="58" cy="78" r="2" fill="#fff"/>
      <circle cx="76" cy="78" r="6" fill="currentColor"/><circle cx="76" cy="78" r="2" fill="#fff"/>
    </svg>`
};

/* ---------- Build one product card ---------- */
function cardHTML(p) {
  return `
    <div class="card">
      <span class="price-stamp">$1</span>
      <div class="icon-badge">${ICONS[p.category]}</div>
      <h3 class="card-title">${p.name}</h3>
      <button class="buy-btn" data-name="${p.name}">Buy</button>
    </div>`;
}

function gridHTML(list) {
  return list.length
    ? list.map(cardHTML).join("")
    : `<p class="no-results">No products found.</p>`;
}

/* ---------- Sidebar drawer ---------- */
function setupSidebar() {
  const sidebar = document.getElementById("sidebar");
  const overlay = document.getElementById("overlay");
  const menuBtn = document.getElementById("menuBtn");
  const closeBtn = document.getElementById("closeSidebar");

  function openSidebar() {
    sidebar.classList.add("open");
    overlay.classList.add("show");
  }
  function closeSidebar() {
    sidebar.classList.remove("open");
    overlay.classList.remove("show");
  }

  menuBtn.addEventListener("click", openSidebar);
  closeBtn.addEventListener("click", closeSidebar);
  overlay.addEventListener("click", closeSidebar);

  // Highlight the link matching the current page
  const current = location.pathname.split("/").pop() || "index.html";
  sidebar.querySelectorAll("a").forEach((a) => {
    if (a.getAttribute("href") === current) a.classList.add("active");
  });
}

/* ---------- Buy button -> big laugh emoji ---------- */
function setupBuyGag() {
  const overlay = document.getElementById("buyOverlay");
  const caption = document.getElementById("buyCaption");

  document.addEventListener("click", (e) => {
    const btn = e.target.closest(".buy-btn");
    if (!btn) return;
    caption.textContent = `You just "bought" the ${btn.dataset.name}! 😂`;
    overlay.classList.add("active");
  });

  overlay.addEventListener("click", () => overlay.classList.remove("active"));
  setTimeout(() => {}, 0); // no-op, keeps structure consistent
}

/* ---------- Homepage logic ---------- */
function setupHomepage() {
  const featuredGrid = document.getElementById("featuredGrid");
  if (!featuredGrid) return false;

  // One representative item per category for the featured strip
  const featured = Object.keys(CATEGORY_META)
    .map((cat) => PRODUCTS.find((p) => p.category === cat));
  featuredGrid.innerHTML = gridHTML(featured);

  const searchInput = document.getElementById("searchInput");
  const resultsSection = document.getElementById("searchResultsSection");
  const resultsGrid = document.getElementById("searchResultsGrid");
  const featuredSection = document.getElementById("featuredSection");

  searchInput.addEventListener("input", () => {
    const q = searchInput.value.trim().toLowerCase();
    if (q === "") {
      resultsSection.classList.add("hidden");
      featuredSection.classList.remove("hidden");
      return;
    }
    const matches = PRODUCTS.filter((p) => p.name.toLowerCase().includes(q));
    resultsGrid.innerHTML = gridHTML(matches);
    resultsSection.classList.remove("hidden");
    featuredSection.classList.add("hidden");
  });

  return true;
}

/* ---------- Category page logic ---------- */
function setupCategoryPage() {
  const productsGrid = document.getElementById("productsGrid");
  if (!productsGrid) return false;

  const cat = document.body.dataset.category;

  function refresh(query) {
    const q = (query || "").trim().toLowerCase();
    const list = PRODUCTS.filter(
      (p) => p.category === cat && p.name.toLowerCase().includes(q)
    );
    productsGrid.innerHTML = gridHTML(list);
  }

  refresh("");

  const searchInput = document.getElementById("searchInput");
  searchInput.addEventListener("input", () => refresh(searchInput.value));

  return true;
}

/* ---------- Init ---------- */
document.addEventListener("DOMContentLoaded", () => {
  setupSidebar();
  setupBuyGag();
  setupHomepage();
  setupCategoryPage();
});
