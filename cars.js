const WORKER_URL = "pdf.worker.min.js";
if (window.pdfjsLib) {
  pdfjsLib.GlobalWorkerOptions.workerSrc = WORKER_URL;
}

const rawVehicles = [
  "2026 Ahlren Fjader Ultimate | UBVE | 2",
  "2013 Lemille Lecour Lumiere | UBVE | 47",
  "2011 Lemille Lecour | UBVE | 48",
  "1995 Hessen R3 Streichen | UBVE | 35",
  "2021 Dallinger S1 | UBVE | 20",
  "2021 Endrratti 950F | UBVE | 31",
  "2017 Dayton Manta R | UBVE | 26",
  "2009 Italica Asturcon Leggrezza | UBVE | 44",
  "2009 Italica Vespertilio Corsa | UBVE | 45",
  "2023 Spritzer GT9 ZA | UBVE | 59",
  "2023 Spritzer 900 Speed | UBVE | 58",
  "2021 Spritzer GT9 Reisewagen | UBVE | 62",
  "2021 Spritzer 900 Cavalo | UBVE | 61",
  "1994 Spritzer Cavalo GTR Aero | UBVE | 63",
  "2025 Stratton Corsair SR6 Track Pack | UBVE | 78",
  "2018 Stratton Stallion STX | UBVE | 71",
  "2018 York Y-70 | UBVE | 100",
  "2024 Caldera Vallier-T Obsidian | UBVE | 11",
  "2024 Bayerlein 630XL GTB | UBVE | 7",
  "2024 York Allison-Magnus 420R | UBVE | 99",
  "2025 Stratton Corsair Solare | UBVE | 65",
  "2026 Hessen R2 LWC | BVE | 33",
  "2025 Italica Velocita | BVE | 42",
  "2009 Italica Asturcon | BVE | 40",
  "2005 Italica Vespertilio | BVE | 43",
  "2021 Spritzer GT9 | BVE | 60",
  "2017 Dayton Manta | BVE | 23",
  "2025 Stratton Corsair SR6 Blackstar | BVE | 79",
  "2018 Dayton Striker Widebody | BVE | 21",
  "2022 Dayton Contender RXT | BVE | 25",
  "2021 Dayton Contender Widebody | BVE | 28",
  "2025 Hessen R2 | BVE | 34",
  "2020 Hessen R2 | BVE | 39",
  "2017 Hessen R2 | BVE | 32",
  "2019 Hessen G5 R | BVE | 37",
  "2017 Hessen R3 | BVE | 36",
  "2023 Bayerlein 630W GTB | BVE | 6",
  "2021 Bayerlein 630S GTB | BVE | 8",
  "2017 Daisen Oni | BVE | 15",
  "1997 Daisen 160JZ | BVE | 19",
  "2022 Terra Appalachian Outlaw | BVE | 92",
  "2010 Dayton Box Van | BVE | 24",
  "2016 Marina Goods Kart | BVE | 49",
  "2022 Italica Volpe | Unrestricted | 41",
  "1994 Spritzer Cavalo GTR | Unrestricted | 57",
  "1992 Spritzer Cavalo | Unrestricted | 64",
  "1999 Kazuno Strata | Unrestricted | 46",
  "1998 Akimura Zeta MS | Unrestricted | 3",
  "2002 Daisen Serra | Unrestricted | 18",
  "2001 Daisen Oni | Unrestricted | 16",
  "1972 Daisen Araski Oni | Unrestricted | 17",
  "2005 Daisen 300C | Unrestricted | 14",
  "1995 Shinrai Veltor IV | Unrestricted | 54",
  "2001 Shinrai Coupe | Unrestricted | 55",
  "2019 Shinrai Calyx | Unrestricted | 53",
  "2012 Shinrai Bruiser XT | Unrestricted | 56",
  "2010 Hessen R3 | Unrestricted | 38",
  "2004 Caldera Vallier-T | Unrestricted | 10",
  "2021 Carlton Regency Sport | Unrestricted | 12",
  "2016 Dayton Striker | Unrestricted | 29",
  "2020 Dayton Contender | Unrestricted | 30",
  "2025 Stratton Corsair SR6 | Unrestricted | 80",
  "2025 Stratton Corsair | Unrestricted | 73",
  "2016 Stratton Stallion ST | Unrestricted | 77",
  "2011 Stratton Corsair Blackstar | Unrestricted | 82",
  "2011 Stratton Corsair | Unrestricted | 83",
  "1969 Stratton Stallion | Unrestricted | 74",
  "2023 Bayerlein 430W Classic | Unrestricted | 9",
  "1992 Bayerlein 250 | Unrestricted | 4",
  "1992 Bayerlein 150 | Unrestricted | 5",
  "2008 Masaki Hikari | Unrestricted | 50",
  "2023 Masaki Canuple | Unrestricted | 51",
  "2003 Masaki Momoka | Unrestricted | 52",
  "1999 Tatsuma Imperia Racetech | Unrestricted | 87",
  "2001 Tatsuma Aero ST | Unrestricted | 88",
  "1999 Tatsuma Aero Racetech | Unrestricted | 89",
  "2009 Tatsuma Roadster | Unrestricted | 90",
  "2011 Tatsuma Fish | Unrestricted | 91",
  "2024 Stratton Ridge | Unrestricted | 67",
  "2023 Stratton Summit LX | Unrestricted | 76",
  "2021 Stratton Summit | Unrestricted | 68",
  "1995 Stratton Transit | Unrestricted | 75",
  "1991 Stratton D120 Clubsport | Unrestricted | 70",
  "1989 Stratton D120 Big Sur | Unrestricted | 66",
  "1989 Stratton D120 | Unrestricted | 84",
  "1988 Stratton D120 Workline | Unrestricted | 69",
  "1989 Stratton Outlander | Unrestricted | 81",
  "1981 Stratton Sterling LX | Unrestricted | 72",
  "2023 Terra Brawler 2Door | Unrestricted | 93",
  "2023 Terra Brawler 4Door | Unrestricted | 94",
  "2023 Terra Rancher | Unrestricted | 95",
  "2025 York Sentinel XL | Unrestricted | 97",
  "2023 York Warden Crew | Unrestricted | 96",
  "1992 York Magnus | Unrestricted | 98",
  "2012 Dayton Passenger Van | Unrestricted | 22",
  "2012 Dayton Panel Van | Unrestricted | 27",
  "1993 Ton Monsoon | Unrestricted | 85",
  "1992 Ton Whirlpool | Unrestricted | 86"
];

const vehicles = rawVehicles.map(row => {
  const [name, status, page] = row.split("|").map(s => s.trim());
  const yearMatch = name.match(/^(\d{4})/);
  const cleanName = name.replace(/^\d{4}\s+/, "");
  return { name, cleanName, status, page: Number(page), year: yearMatch ? Number(yearMatch[1]) : 0 };
});

let pdfDoc = null;
let currentFilter = "all";
let currentBrand = "all";
let currentSort = "tier";
let selectedCarName = "";
const grid = document.getElementById("vehicleGrid");
const searchInput = document.getElementById("searchInput");
const resultCount = document.getElementById("resultCount");
const statsBar = document.getElementById("statsBar");
const sortSelect = document.getElementById("sortSelect");

if (statsBar) {
  const ubveCount = vehicles.filter(v => v.status === "UBVE").length;
  const bveCount = vehicles.filter(v => v.status === "BVE").length;
  const freeCount = vehicles.filter(v => v.status === "Unrestricted").length;
  statsBar.innerHTML = `
    <div class="stat-box"><div class="stat-num">${vehicles.length}</div><div class="stat-label">Total Cataloged</div></div>
    <div class="stat-box"><div class="stat-num">${ubveCount}</div><div class="stat-label">UBVE Required</div></div>
    <div class="stat-box"><div class="stat-num">${bveCount}</div><div class="stat-label">BVE Required</div></div>
    <div class="stat-box"><div class="stat-num">${freeCount}</div><div class="stat-label">Unrestricted</div></div>
  `;
}

function switchTab(id, btn) {
  document.querySelectorAll(".tab-content").forEach(el => el.classList.remove("active"));
  document.querySelectorAll(".nav-btn").forEach(el => el.classList.remove("active"));
  document.getElementById(id).classList.add("active");
  btn.classList.add("active");
}

async function drawPage(pageNum, canvas, scale = 1.5, wrap = null) {
  if (!pdfDoc || !canvas) return;
  try {
    const page = await pdfDoc.getPage(pageNum);
    const viewport = page.getViewport({ scale });
    canvas.width = viewport.width;
    canvas.height = viewport.height;
    await page.render({ canvasContext: canvas.getContext("2d"), viewport }).promise;
    if (wrap) wrap.classList.add("loaded");
  } catch (e) {}
}

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting && pdfDoc) {
      const wrap = entry.target;
      const pageNum = Number(wrap.dataset.page);
      drawPage(pageNum, wrap.querySelector("canvas"), 1.5, wrap);
      observer.unobserve(wrap);
    }
  });
}, { rootMargin: "250px" });

function openModal(v) {
  selectedCarName = v.name;
  document.getElementById("modalTitle").textContent = v.name;
  const badge = document.getElementById("modalBadge");
  badge.className = "badge " + (v.status === "UBVE" ? "ubve" : v.status === "BVE" ? "bve" : "free");
  badge.textContent = v.status === "UBVE" ? "Ultra Banned Vehicle Exempt (UBVE)" : v.status === "BVE" ? "Banned Vehicle Exempt (BVE)" : "Unrestricted • Regular Insurance";
  document.getElementById("modalDesc").textContent = v.status === "UBVE"
    ? "Requires the Ultra Banned Vehicle Exempt (UBVE) role or a host-approved slot to drive in JoJe's Southwest Florida Roleplay sessions."
    : v.status === "BVE"
    ? "Requires the Banned Vehicle Exempt (BVE) role or higher to operate in civilian roleplay."
    : "Approved for standard civilian roleplay with Regular Insurance (no BVE or UBVE role needed).";
  document.getElementById("copyBtn").textContent = "Copy Vehicle Name";
  const linkBtn = document.getElementById("copyLinkBtn");
  if (linkBtn) linkBtn.textContent = "Copy Direct Link";
  document.getElementById("carModal").classList.add("open");
  drawPage(v.page, document.getElementById("modalCanvas"), 2.2);
}

function closeModal() {
  document.getElementById("carModal").classList.remove("open");
}

function copyCarName() {
  navigator.clipboard.writeText(selectedCarName);
  document.getElementById("copyBtn").textContent = "Copied!";
}

function copyCarLink() {
  const url = `${window.location.origin}${window.location.pathname}?car=${encodeURIComponent(selectedCarName)}`;
  navigator.clipboard.writeText(url);
  document.getElementById("copyLinkBtn").textContent = "Link Copied!";
}

function render() {
  const q = searchInput.value.toLowerCase();
  let filtered = vehicles.filter(v => v.name.toLowerCase().includes(q) && (currentFilter === "all" || v.status === currentFilter) && (currentBrand === "all" || v.cleanName.toLowerCase().startsWith(currentBrand.toLowerCase())));

  if (currentSort === "az") {
    filtered = [...filtered].sort((a, b) => a.cleanName.localeCompare(b.cleanName));
  } else if (currentSort === "newest") {
    filtered = [...filtered].sort((a, b) => b.year - a.year);
  }

  if (resultCount) resultCount.textContent = `Showing ${filtered.length} vehicle${filtered.length === 1 ? "" : "s"}`;
  grid.innerHTML = "";
  filtered.forEach(v => {
    const cls = v.status === "UBVE" ? "ubve" : v.status === "BVE" ? "bve" : "free";
    const label = v.status === "UBVE" ? "UBVE" : v.status === "BVE" ? "BVE" : "Unrestricted";
    const card = document.createElement("div");
    card.className = "card";
    card.innerHTML = `<div class="card-img-wrap" data-page="${v.page}"><canvas></canvas></div><div class="card-body"><div class="car-name">${v.name}${v.year === 2026 ? '<span class="new-tag">2026</span>' : ''}</div><div class="badge-row"><span class="badge ${cls}">${label}</span><span class="ins-label">Regular Insurance</span></div></div>`;
    card.addEventListener("click", () => openModal(v));
    grid.appendChild(card);
    if (pdfDoc) {
      observer.observe(card.querySelector(".card-img-wrap"));
    }
  });
}

document.querySelectorAll(".pill").forEach(btn => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".pill").forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    currentFilter = btn.dataset.filter;
    
// Auto-populate ALL brands from the 93-car roster
const brandBar = document.getElementById("brandBar");
if (brandBar) {
  const allBrands = [...new Set(vehicles.map(v => v.cleanName.split(" ")[0]))].sort();
  brandBar.innerHTML = `<button class="brand-chip active" data-brand="all">All Brands (${allBrands.length})</button>` +
    allBrands.map(b => `<button class="brand-chip" data-brand="${b}">${b}</button>`).join("");
  brandBar.querySelectorAll(".brand-chip").forEach(btn => {
    btn.addEventListener("click", () => {
      brandBar.querySelectorAll(".brand-chip").forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      currentBrand = btn.dataset.brand;
      render();
    });
  });
}

render();
  });
});

if (sortSelect) {
  sortSelect.addEventListener("change", () => {
    currentSort = sortSelect.value;
    
// Auto-populate ALL brands from the 93-car roster
const brandBar = document.getElementById("brandBar");
if (brandBar) {
  const allBrands = [...new Set(vehicles.map(v => v.cleanName.split(" ")[0]))].sort();
  brandBar.innerHTML = `<button class="brand-chip active" data-brand="all">All Brands (${allBrands.length})</button>` +
    allBrands.map(b => `<button class="brand-chip" data-brand="${b}">${b}</button>`).join("");
  brandBar.querySelectorAll(".brand-chip").forEach(btn => {
    btn.addEventListener("click", () => {
      brandBar.querySelectorAll(".brand-chip").forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      currentBrand = btn.dataset.brand;
      render();
    });
  });
}

render();
  });
}


// Auto-populate ALL brands from the 93-car roster
const brandBar = document.getElementById("brandBar");
if (brandBar) {
  const allBrands = [...new Set(vehicles.map(v => v.cleanName.split(" ")[0]))].sort();
  brandBar.innerHTML = `<button class="brand-chip active" data-brand="all">All Brands (${allBrands.length})</button>` +
    allBrands.map(b => `<button class="brand-chip" data-brand="${b}">${b}</button>`).join("");
  brandBar.querySelectorAll(".brand-chip").forEach(btn => {
    btn.addEventListener("click", () => {
      brandBar.querySelectorAll(".brand-chip").forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      currentBrand = btn.dataset.brand;
      render();
    });
  });
}

render();

if (window.pdfjsLib) {
  pdfjsLib.getDocument("cars.pdf").promise.then(doc => {
    pdfDoc = doc;
    document.querySelectorAll(".card-img-wrap").forEach(wrap => observer.observe(wrap));
    const params = new URLSearchParams(window.location.search);
    const carParam = params.get("car");
    if (carParam) {
      const match = vehicles.find(v => v.name.toLowerCase() === carParam.toLowerCase());
      if (match) openModal(match);
    }
  });
}

searchInput.addEventListener("input", render);

window.addEventListener("scroll", () => {
  const topBtn = document.getElementById("topBtn");
  if (topBtn) topBtn.style.display = window.scrollY > 400 ? "block" : "none";
});

document.addEventListener("keydown", (e) => {
  if (e.key === "/" && document.activeElement !== searchInput) {
    e.preventDefault();
    searchInput.focus();
  } else if (e.key === "Escape") {
    closeModal();
  }
});

// Lightweight Monochrome Snowfall
let snowEnabled = true;
const snowCanvas = document.getElementById("snowCanvas");
const sCtx = snowCanvas ? snowCanvas.getContext("2d") : null;
let flakes = [];

function initSnow() {
  if (!snowCanvas) return;
  snowCanvas.width = window.innerWidth;
  snowCanvas.height = window.innerHeight;
  flakes = Array.from({ length: 45 }, () => ({
    x: Math.random() * snowCanvas.width,
    y: Math.random() * snowCanvas.height,
    r: Math.random() * 2.2 + 0.8,
    d: Math.random() * 0.6 + 0.3
  }));
}

function animateSnow() {
  if (!sCtx) return;
  sCtx.clearRect(0, 0, snowCanvas.width, snowCanvas.height);
  if (snowEnabled) {
    sCtx.fillStyle = "rgba(255, 255, 255, 0.45)";
    sCtx.beginPath();
    flakes.forEach(f => {
      sCtx.moveTo(f.x, f.y);
      sCtx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
      f.y += f.d;
      f.x += Math.sin(f.y * 0.01) * 0.3;
      if (f.y > snowCanvas.height) { f.y = -5; f.x = Math.random() * snowCanvas.width; }
    });
    sCtx.fill();
  }
  requestAnimationFrame(animateSnow);
}

function toggleSnow() {
  snowEnabled = !snowEnabled;
  const btn = document.getElementById("snowToggle");
  if (btn) btn.innerHTML = snowEnabled ? "&#10052; Snowfall: ON" : "&#10052; Snowfall: OFF";
}

window.addEventListener("resize", initSnow);
initSnow();
animateSnow();
