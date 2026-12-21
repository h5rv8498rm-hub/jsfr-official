const WORKER_URL = "https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js";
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
  "2017 Dayton Manta | UBVE | 23",
  "2025 Italica Velocita | UBVE | 42",
  "2009 Italica Asturcon Leggrezza | UBVE | 44",
  "2009 Italica Asturcon | UBVE | 40",
  "2009 Italica Vespertilio Corsa | UBVE | 45",
  "2005 Italica Vespertilio | UBVE | 43",
  "2023 Spritzer GT9 ZA | UBVE | 59",
  "2023 Spritzer 900 Speed | UBVE | 58",
  "2021 Spritzer GT9 Reisewagen | UBVE | 62",
  "2021 Spritzer GT9 | UBVE | 60",
  "2021 Spritzer 900 Cavalo | UBVE | 61",
  "1994 Spritzer Cavalo GTR Aero | UBVE | 63",
  "2025 Stratton Corsair SR6 Track Pack | UBVE | 78",
  "2025 Stratton Corsair SR6 Blackstar | UBVE | 79",
  "2018 Stratton Stallion STX | UBVE | 71",
  "2018 York Y-70 | UBVE | 100",
  "2026 Hessen R2 LWC | BVE | 33",
  "2024 York Allison-Magnus 420R | BVE | 99",
  "2018 Dayton Striker Widebody | BVE | 21",
  "2022 Dayton Contender RXT | BVE | 25",
  "2021 Dayton Contender Widebody | BVE | 28",
  "2016 Dayton Striker | BVE | 29",
  "2024 Caldera Vallier-T Obsidian | BVE | 11",
  "2004 Caldera Vallier-T | BVE | 10",
  "2025 Hessen R2 | BVE | 34",
  "2020 Hessen R2 | BVE | 39",
  "2017 Hessen R2 | BVE | 32",
  "2019 Hessen G5 R | BVE | 37",
  "2017 Hessen R3 | BVE | 36",
  "2010 Hessen R3 | BVE | 38",
  "2024 Bayerlein 630XL GTB | BVE | 7",
  "2023 Bayerlein 630W GTB | BVE | 6",
  "2021 Bayerlein 630S GTB | BVE | 8",
  "2017 Daisen Oni | BVE | 15",
  "2001 Daisen Oni | BVE | 16",
  "2002 Daisen Serra | BVE | 18",
  "1997 Daisen 160JZ | BVE | 19",
  "1998 Akimura Zeta MS | BVE | 3",
  "2022 Italica Volpe | BVE | 41",
  "1999 Kazuno Strata | BVE | 46",
  "1995 Shinrai Veltor IV | BVE | 54",
  "1994 Spritzer Cavalo GTR | BVE | 57",
  "2025 Stratton Corsair SR6 | BVE | 80",
  "2016 Stratton Stallion ST | BVE | 77",
  "2011 Stratton Corsair Blackstar | BVE | 82",
  "2022 Terra Appalachian Outlaw | BVE | 92",
  "2010 Dayton Box Van | BVE | 24",
  "2016 Marina Goods Kart | BVE | 49",
  "2025 Stratton Corsair Solare | BVE | 65",
  "2025 Stratton Corsair | BVE | 73",
  "2011 Stratton Corsair | BVE | 83",
  "1969 Stratton Stallion | Unrestricted | 74",
  "2020 Dayton Contender | Unrestricted | 30",
  "2021 Carlton Regency Sport | Unrestricted | 12",
  "2005 Daisen 300C | Unrestricted | 14",
  "1972 Daisen Araski Oni | Unrestricted | 17",
  "2023 Bayerlein 430W Classic | Unrestricted | 9",
  "1992 Bayerlein 250 | Unrestricted | 4",
  "1992 Bayerlein 150 | Unrestricted | 5",
  "2008 Masaki Hikari | Unrestricted | 50",
  "2023 Masaki Canuple | Unrestricted | 51",
  "2003 Masaki Momoka | Unrestricted | 52",
  "2019 Shinrai Calyx | Unrestricted | 53",
  "2001 Shinrai Coupe | Unrestricted | 55",
  "2012 Shinrai Bruiser XT | Unrestricted | 56",
  "1992 Spritzer Cavalo | Unrestricted | 64",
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
  return { name, status, page: Number(page) };
});

let pdfDoc = null;
let currentFilter = "all";
let selectedCarName = "";
const grid = document.getElementById("vehicleGrid");
const searchInput = document.getElementById("searchInput");
const resultCount = document.getElementById("resultCount");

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
  } catch (e) {
    console.error("Page render error:", e);
  }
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
  badge.textContent = v.status === "UBVE" ? "Ultra Banned Vehicle Exempt (UBVE)" : v.status === "BVE" ? "Banned Vehicle Exempt (BVE)" : "Unrestricted";
  document.getElementById("modalDesc").textContent = v.status === "UBVE"
    ? "Requires the Ultra Banned Vehicle Exempt (UBVE) role or a host-approved slot to drive in JoJe's Southwest Florida Roleplay sessions."
    : v.status === "BVE"
    ? "Requires the Banned Vehicle Exempt (BVE) role or higher to operate in civilian roleplay."
    : "Approved for standard civilian roleplay without an exemption role.";
  document.getElementById("copyBtn").textContent = "Copy Vehicle Name";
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

function render() {
  const q = searchInput.value.toLowerCase();
  const filtered = vehicles.filter(v => v.name.toLowerCase().includes(q) && (currentFilter === "all" || v.status === currentFilter));
  if (resultCount) resultCount.textContent = `Showing ${filtered.length} vehicle${filtered.length === 1 ? "" : "s"}`;
  grid.innerHTML = "";
  filtered.forEach(v => {
    const cls = v.status === "UBVE" ? "ubve" : v.status === "BVE" ? "bve" : "free";
    const label = v.status === "UBVE" ? "Ultra Banned Vehicle Exempt (UBVE)" : v.status === "BVE" ? "Banned Vehicle Exempt (BVE)" : "Unrestricted";
    const card = document.createElement("div");
    card.className = "card";
    card.innerHTML = `<div class="card-img-wrap" data-page="${v.page}"><canvas></canvas></div><div class="card-body"><div class="car-name">${v.name}</div><span class="badge ${cls}">${label}</span></div>`;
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
    render();
  });
});

render();

if (window.pdfjsLib) {
  pdfjsLib.getDocument("cars.pdf").promise.then(doc => {
    pdfDoc = doc;
    document.querySelectorAll(".card-img-wrap").forEach(wrap => observer.observe(wrap));
  }).catch(err => console.error("PDF load error:", err));
}

searchInput.addEventListener("input", render);
