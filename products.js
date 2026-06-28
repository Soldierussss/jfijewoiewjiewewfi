/* ============================================================
   MahsaShop — Product Catalog
   All product data lives here so every page (index + category
   pages) can share the exact same list and rendering logic.
   ============================================================ */

const CATEGORY_META = {
  fighters:  { label: "Fighters",  page: "fighters.html"  },
  cars:      { label: "Cars",      page: "cars.html"      },
  airplanes: { label: "Airplanes", page: "airplanes.html" },
  robots:    { label: "Robots",    page: "robots.html"    },
  tanks:     { label: "Tanks",     page: "tanks.html"     }
};

const PRODUCTS = [
  // ---------------- Fighters ----------------
  { id: "f1",  name: "F-35 Lightning II",     category: "fighters" },
  { id: "f2",  name: "Eurofighter Typhoon",   category: "fighters" },
  { id: "f3",  name: "Saab Gripen",           category: "fighters" },
  { id: "f4",  name: "Dassault Rafale",       category: "fighters" },
  { id: "f5",  name: "F-14 Tomcat",           category: "fighters" },

  // ---------------- Cars ----------------
  { id: "c1",  name: "BMW M4",                category: "cars" },
  { id: "c2",  name: "Ferrari 488",           category: "cars" },
  { id: "c3",  name: "Mercedes-Benz AMG GT",  category: "cars" },
  { id: "c4",  name: "Aston Martin DB11",     category: "cars" },
  { id: "c5",  name: "Lamborghini Huracan",   category: "cars" },
  { id: "c6",  name: "Porsche 911",           category: "cars" },
  { id: "c7",  name: "Audi R8",               category: "cars" },
  { id: "c8",  name: "Bentley Continental",   category: "cars" },
  { id: "c9",  name: "Rolls-Royce Phantom",   category: "cars" },
  { id: "c10", name: "McLaren 720S",          category: "cars" },

  // ---------------- Airplanes ----------------
  { id: "a1",  name: "Boeing 747",            category: "airplanes" },
  { id: "a2",  name: "Boeing 737",            category: "airplanes" },
  { id: "a3",  name: "Boeing 777",            category: "airplanes" },
  { id: "a4",  name: "Boeing 787 Dreamliner", category: "airplanes" },
  { id: "a5",  name: "Boeing 727",            category: "airplanes" },
  { id: "a6",  name: "Airbus A320",           category: "airplanes" },
  { id: "a7",  name: "Airbus A380",           category: "airplanes" },
  { id: "a8",  name: "Airbus A350",           category: "airplanes" },
  { id: "a9",  name: "Embraer E190",          category: "airplanes" },
  { id: "a10", name: "Concorde",              category: "airplanes" },

  // ---------------- Robots ----------------
  { id: "r1",  name: "Atlas Robot",           category: "robots" },
  { id: "r2",  name: "Spot Robot",            category: "robots" },
  { id: "r3",  name: "ASIMO",                 category: "robots" },
  { id: "r4",  name: "Pepper Robot",          category: "robots" },
  { id: "r5",  name: "Sophia Robot",          category: "robots" },
  { id: "r6",  name: "Optimus Robot",         category: "robots" },
  { id: "r7",  name: "NAO Robot",             category: "robots" },
  { id: "r8",  name: "Cobot Arm",             category: "robots" },
  { id: "r9",  name: "Curiosity Rover",       category: "robots" },
  { id: "r10", name: "Roomba Bot",            category: "robots" },

  // ---------------- Tanks ----------------
  { id: "t1",  name: "M1 Abrams",             category: "tanks" },
  { id: "t2",  name: "T-90",                  category: "tanks" },
  { id: "t3",  name: "Leopard 2",             category: "tanks" },
  { id: "t4",  name: "Challenger 2",          category: "tanks" },
  { id: "t5",  name: "Merkava",               category: "tanks" },
  { id: "t6",  name: "Leclerc",               category: "tanks" },
  { id: "t7",  name: "K2 Black Panther",      category: "tanks" },
  { id: "t8",  name: "Type 99",               category: "tanks" },
  { id: "t9",  name: "Arjun",                 category: "tanks" },
  { id: "t10", name: "Ariete",                category: "tanks" }
];
