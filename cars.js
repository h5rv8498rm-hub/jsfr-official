pdfjsLib.GlobalWorkerOptions.workerSrc = "https://cloudflare.com/pdf.worker.min.js";

const rawVehicles = [
  "2026 Ahlren Fjader Ultimate | Ultra Banned | 2",
  "1998 Akimura Zeta MS | Banned | 3",
  "1992 Bayerlein 250 | Unrestricted | 4",
  "1992 Bayerlein 150 | Unrestricted | 5",
  "2023 Bayerlein 630W GTB | Banned | 6",
  "2024 Bayerlein 630XL GTB | Banned | 7",
  "2021 Bayerlein 630S GTB | Banned | 8",
  "2023 Bayerlein 430W Classic | Unrestricted | 9",
  "2004 Caldera Vallier-T | Banned | 10",
  "2024 Caldera Vallier-T Obsidian | Banned | 11",
  "2021 Carlton Regency Sport | Banned | 12",
  "2005 Daisen 300C | Banned | 14",
  "2017 Daisen Oni | Banned | 15",
  "2001 Daisen Oni | Banned | 16",
  "1972 Daisen Araski Oni | Unrestricted | 17",
  "2002 Daisen Serra | Banned | 18",
  "1997 Daisen 160JZ | Banned | 19",
  "2021 Dallinger S1 | Ultra Banned | 20",
  "2018 Dayton Striker Widebody | Banned | 21",
  "2012 Dayton Passenger Van | Unrestricted | 22",
  "2017 Dayton Manta | Ultra Banned | 23",
  "2010 Dayton Box Van | Banned | 24",
  "2022 Dayton Contender RXT | Banned | 25",
  "2017 Dayton Manta R | Ultra Banned | 26",
  "2012 Dayton Panel Van | Unrestricted | 27",
  "2021 Dayton Contender Widebody | Banned | 28",
  "2016 Dayton Striker | Banned | 29",
  "2020 Dayton Contender | Banned | 30",
  "2021 Endrratti 950F | Ultra Banned | 31",
  "2017 Hessen R2 | Banned | 32",
  "2026 Hessen R2 LWC | Banned | 33",
  "2025 Hessen R2 | Banned | 34",
  "1995 Hessen R3 Streichen | Ultra Banned | 35",
  "2017 Hessen R3 | Banned | 36",
  "2019 Hessen G5 R | Banned | 37",
  "2010 Hessen R3 | Banned | 38",
  "2020 Hessen R2 | Banned | 39",
  "2009 Italica Asturcon | Ultra Banned | 40",
  "2022 Italica Volpe | Banned | 41",
  "2025 Italica Velocita | Ultra Banned | 42",
  "2005 Italica Vespertilio | Ultra Banned | 43",
  "2009 Italica Asturcon Leggrezza | Ultra Banned | 44",
  "2009 Italica Vespertilio Corsa | Ultra Banned | 45",
  "1999 Kazuno Strata | Banned | 46",
  "2013 Lemille Lecour Lumiere | Ultra Banned | 47",
  "2011 Lemille Lecour | Ultra Banned | 48",
  "2016 Marina Goods Kart | Banned | 49",
  "2008 Masaki Hikari | Unrestricted | 50",
  "2023 Masaki Canuple | Unrestricted | 51",
  "2003 Masaki Momoka | Unrestricted | 52",
  "2019 Shinrai Calyx | Unrestricted | 53",
  "1995 Shinrai Veltor IV | Banned | 54",
  "2001 Shinrai Coupe | Banned | 55",
  "2012 Shinrai Bruiser XT | Unrestricted | 56",
  "1994 Spritzer Cavalo GTR | Banned | 57",
  "2023 Spritzer 900 Speed | Ultra Banned | 58",
  "2023 Spritzer GT9 ZA | Ultra Banned | 59",
  "2021 Spritzer GT9 | Ultra Banned | 60",
  "2021 Spritzer 900 Cavalo | Ultra Banned | 61",
  "2021 Spritzer GT9 Reisewagen | Ultra Banned | 62",
  "1994 Spritzer Cavalo GTR Aero | Ultra Banned | 63",
  "1992 Spritzer Cavalo | Banned | 64",
  "2025 Stratton Corsair Solare | Banned | 65",
  "1989 Stratton D120 Big Sur | Unrestricted | 66",
  "2024 Stratton Ridge | Unrestricted | 67",
  "2021 Stratton Summit | Unrestricted | 68",
  "1988 Stratton D120 Workline | Unrestricted | 69",
  "1991 Stratton D120 Clubsport | Unrestricted | 70",
  "2018 Stratton Stallion STX | Ultra Banned | 71",
  "1981 Stratton Sterling LX | Unrestricted | 72",
  "2025 Stratton Corsair | Banned | 73",
  "1969 Stratton Stallion | Unrestricted | 74",
  "1995 Stratton Transit | Unrestricted | 75",
  "2023 Stratton Summit LX | Unrestricted | 76",
  "2016 Stratton Stallion ST | Banned | 77",
  "2025 Stratton Corsair SR6 Track Pack | Ultra Banned | 78",
  "2025 Stratton Corsair SR6 Blackstar | Ultra Banned | 79",
  "2025 Stratton Corsair SR6 | Banned | 80",
  "1989 Stratton Outlander | Unrestricted | 81",
  "2011 Stratton Corsair Blackstar | Banned | 82",
  "2011 Stratton Corsair | Banned | 83",
  "1989 Stratton D120 | Unrestricted | 84",
  "1993 Ton Monsoon | Unrestricted | 85",
  "1992 Ton Whirlpool | Unrestricted | 86",
  "1999 Tatsuma Imperia Racetech | Banned | 87",
  "2001 Tatsuma Aero ST | Unrestricted | 88",
  "1999 Tatsuma Aero Racetech | Unrestricted | 89",
  "2009 Tatsuma Roadster | Banned | 90",
  "2011 Tatsuma Fish | Unrestricted | 91",
  "2022 Terra Appalachian Outlaw | Banned | 92",
  "2023 Terra Brawler 2Door | Unrestricted | 93",
  "2023 Terra Brawler 4Door | Unrestricted | 94",
  "2023 Terra Rancher | Unrestricted | 95",
  "2023 York Warden Crew | Unrestricted | 96",
  "2025 York Sentinel XL | Unrestricted | 97",
  "1992 York Magnus | Unrestricted | 98",
  "2024 York Allison-Magnus 420R | Banned | 99",
  "2018 York Y-70 | Ultra Banned | 100"
];

const vehicles = rawVehicles.map(row => {
  const [name, status, page] = row.split("|").map(s => s.trim());
  return { name, status, page: Number(page) };
});

let pdfDoc = null;
const grid = document.getElementById("vehicleGrid");
const searchInput = document.getElementById("searchInput");
const statusFilter = document.getElementById("statusFilter");

async function drawPage(pageNum, canvas) {
  if (!pdfDoc) return;
  const page = await pdfDoc.getPage(pageNum);
  const viewport = page.getViewport({ scale: 0.6 });
  canvas.width = viewport.width;
  canvas.height = viewport.height;
  await page.render({ canvasContext: canvas.getContext("2d"), viewport }).promise;
}

function render() {
  const q = searchInput.value.toLowerCase();
  const f = statusFilter.value;
  grid.innerHTML = "";
  vehicles
    .filter(v => v.name.toLowerCase().includes(q) && (f === "all" || v.status === f))
    .forEach(v => {
      const cls = v.status === "Ultra Banned" ? "ultra" : v.status === "Banned" ? "banned" : "free";
      const card = document.createElement("div");
      card.className = "card";
      card.innerHTML = `<canvas></canvas><div class="card-body"><div class="car-name">${v.name}</div><span class="badge ${cls}">${v.status}</span></div>`;
      grid.appendChild(card);
      drawPage(v.page, card.querySelector("canvas"));
    });
}

pdfjsLib.getDocument("cars.pdf").promise.then(doc => {
  pdfDoc = doc;
  render();
});

searchInput.addEventListener("input", render);
statusFilter.addEventListener("change", render);
