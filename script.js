/* ==========================================================================
   THNK.CO — Interactive Core Engine (v3.0 Handover Implementation)
   Features: Hero Network Canvas, Problem Bank Engine, Saved & Compare Engine,
   Evidence Renderer, Dynamic Views, Modal System & Custom Cursor.
   ========================================================================== */

// --- 1. Problem Bank Dataset ---
const PROBLEM_BANK_DATA = [
  {
    id: "PB-0001",
    title: "Limited access to reliable irrigation for smallholder farmers",
    summary: "Over 82% of smallholder farmers rely strictly on unpredictable rainfed agriculture, resulting in crop failure during mid-season drought spikes.",
    description: "In rural Zimbabwe and East Africa, rainfed farming exposes smallholders to catastrophic yield drops. Current solar irrigation solutions require upfront capital ($800+) that typical smallholders cannot access without structured micro-financing or pay-as-you-go asset backing.",
    problemStatement: "Smallholder farmers in Zimbabwe experience a 45-60% harvest drop during dry spells because traditional irrigation systems are cost-prohibitive and diesel pumps are unsustainable.",
    whoExperiencesIt: "Smallholder grain and horticulture farmers cultivating 1–5 hectares in semi-arid districts.",
    context: "Mid-season dry spells (January-February) in Sub-Saharan Africa.",
    category: "Agriculture",
    subcategory: "Irrigation & Climate Resilience",
    tags: ["Irrigation", "AgTech", "Solar", "Smallholder", "Financing"],
    country: "Zimbabwe",
    region: "Mashonaland West",
    city: "Chinhoyi",
    scope: "Regional",
    validationStatus: "Validated",
    validationDate: "August 2026",
    validatedBy: "THNK Research Team & Agri-Lab Harare",
    confidenceLevel: "High Confidence (94%)",
    evidenceCount: 14,
    lastReviewed: "August 2026",
    affectedPopulation: "3.4 Million Farmers",
    severity: "Critical",
    frequency: "Seasonal (2x yearly)",
    economicImpact: "$420M Annual Crop Loss",
    socialImpact: "Food insecurity for 1.8M households",
    opportunitySignal: "High — Asset-backed solar leasing & communal pump sharing",
    evidence: [
      {
        id: "EV-0101",
        type: "Interview",
        title: "Field Interviews with 45 Maize Growers in Chinhoyi",
        source: "THNK Field Study #AG-88",
        date: "July 2026",
        finding: "78% of farmers lost >50% of harvest due to a 3-week dry spell; existing diesel pumps were idle due to high fuel costs."
      },
      {
        id: "EV-0102",
        type: "Dataset",
        title: "Sub-Saharan Rainfall Variability & Crop Yield Index 2021-2025",
        source: "African Agricultural Research Bureau",
        date: "May 2026",
        finding: "Irrigated plots produced 3.2x higher crop yield per hectare compared to adjacent rain-fed plots in identical soil."
      }
    ],
    existingSolutions: [
      { solution: "Diesel Pump Rental", gap: "High ongoing fuel expenses ($12/day) and frequent mechanical breakdowns." },
      { solution: "Upfront Solar Systems", gap: "Prohibitive initial cost ($950) with no credit scoring model available for farmers." }
    ],
    rootCause: "Lack of affordable micro-asset financing models tailored to seasonal agricultural cashflows.",
    contributingFactor: "Volatile fuel pricing and fragmented supply chains in rural hardware retail."
  },
  {
    id: "PB-0042",
    title: "Farmers struggle to access reliable real-time market price data",
    summary: "Middlemen exploit information asymmetry in fresh produce markets, reducing farmer profit margins by up to 40%.",
    description: "Horticulture growers transporting produce to urban markets like Mbare Musika in Harare arrive without knowing current wholesale price fluctuations, forcing panic sales to informal brokers at depressed prices.",
    problemStatement: "Horticulture farmers in Harare outer districts suffer 35% margin erosion because market price data is controlled by unverified informal broker cartels.",
    whoExperiencesIt: "Peri-urban tomato, onion, and leaf vegetable growers delivering to main city hubs.",
    context: "Daily harvest sales at major municipal produce distribution markets.",
    category: "Agriculture",
    subcategory: "Market Intelligence",
    tags: ["Marketplace", "Pricing", "Informal Economy", "Horticulture"],
    country: "Zimbabwe",
    region: "Harare Province",
    city: "Harare",
    scope: "Urban & Peri-Urban",
    validationStatus: "Validated",
    validationDate: "August 2026",
    validatedBy: "THNK Product Lab",
    confidenceLevel: "High Confidence",
    evidenceCount: 12,
    lastReviewed: "August 2026",
    affectedPopulation: "1.2 Million Growers",
    severity: "High",
    frequency: "Daily",
    economicImpact: "$180M Lost Profit Margin",
    socialImpact: "Suppressed rural income reinvestment",
    opportunitySignal: "High — USSD real-time auction transparency & digital marketplace",
    evidence: [
      {
        id: "EV-0421",
        type: "Observation",
        title: "Mbare Musika 5-Day Market Price Tracking Study",
        source: "THNK Urban Tech Desk",
        date: "June 2026",
        finding: "Tomato crate prices swung from $18 to $6 in under 4 hours without direct consumer demand shifts."
      }
    ],
    existingSolutions: [
      { solution: "Radio Market Bulletins", gap: "Broadcasted price updates are 24-48 hours out of date." }
    ],
    rootCause: "Opaque manual price discovery at physical wholesale stalls.",
    contributingFactor: "Lack of decentralized SMS/USSD digital price feeds."
  },
  {
    id: "PB-0018",
    title: "Cold-chain spoilage in vaccine and perishable food logistics",
    summary: "Grid power instability causes 30% temperature excursions in last-mile vaccine and dairy storage units in Northern Nigeria.",
    description: "Primary health clinics in rural Kano state experience frequent grid outages lasting 14+ hours. Solar battery backups often lack thermal monitoring sensors, risking vaccine potency loss without health workers noticing.",
    problemStatement: "Health facilities in Kano experience critical vaccine degradation due to unmonitored cold chain storage temperature fluctuations.",
    whoExperiencesIt: "Rural healthcare workers, clinic managers, and maternal care patients.",
    context: "Last-mile healthcare delivery in off-grid or weak-grid regions.",
    category: "Health",
    subcategory: "Cold Chain & Diagnostics",
    tags: ["HealthTech", "ColdChain", "IoT", "Vaccines", "Solar"],
    country: "Nigeria",
    region: "Kano State",
    city: "Kano",
    scope: "National",
    validationStatus: "High Impact",
    validationDate: "July 2026",
    validatedBy: "West Africa Health Initiative & THNK",
    confidenceLevel: "High Confidence (96%)",
    evidenceCount: 19,
    lastReviewed: "August 2026",
    affectedPopulation: "8.5 Million Clinic Patients",
    severity: "Critical",
    frequency: "Continuous",
    economicImpact: "$65M Wasted Medical Supplies",
    socialImpact: "Preventable child immunization failures",
    opportunitySignal: "Very High — Remote IoT thermal monitoring & phase-change cooling storage",
    evidence: [
      {
        id: "EV-0181",
        type: "Dataset",
        title: "Kano State Health Clinic Power Reliability Log",
        source: "Ministry of Health Nigeria",
        date: "April 2026",
        finding: "Average weekly blackout duration across 120 audited clinics reached 38 hours."
      }
    ],
    existingSolutions: [
      { solution: "Kerosene Refrigerators", gap: "High fire risk, frequent toxic fumes, and erratic thermal regulation." }
    ],
    rootCause: "Unreliable grid infrastructure paired with non-smart storage hardware.",
    contributingFactor: "Lack of real-time remote telemetry for rural health equipment."
  },
  {
    id: "PB-0029",
    title: "High transaction friction for cross-border informal trade settlement",
    summary: "Informal cross-border traders pay up to 14% in conversion FX fees and face physical cash theft risks along trade corridors.",
    description: "Women entrepreneurs trading textiles and food staples between East African borders rely on informal currency changers who charge predatory spreads, while bank transfers take 3-5 days to clear.",
    problemStatement: "Small-scale cross-border traders lose 12-15% of total transaction value to informal FX fees and settlement delays.",
    whoExperiencesIt: "Informal traders, micro-exporters, and cross-border logistics operators.",
    context: "Regional border checkpoints (e.g. Busia, Beitbridge).",
    category: "Fintech",
    subcategory: "Cross-Border Payments",
    tags: ["FinTech", "CrossBorder", "Remittances", "FX", "Trade"],
    country: "Kenya",
    region: "Busia Border",
    city: "Busia",
    scope: "Regional",
    validationStatus: "Validated",
    validationDate: "June 2026",
    validatedBy: "African Trade Lab & THNK",
    confidenceLevel: "High Confidence",
    evidenceCount: 16,
    lastReviewed: "August 2026",
    affectedPopulation: "5.8 Million Traders",
    severity: "High",
    frequency: "Daily",
    economicImpact: "$310M Lost Trade Margin",
    socialImpact: "Economic vulnerability for female micro-entrepreneurs",
    opportunitySignal: "High — Instant mobile money cross-border liquidity rails",
    evidence: [
      {
        id: "EV-0291",
        type: "Survey",
        title: "Busia Border Micro-Trader Payment Method Survey (n=200)",
        source: "East Africa Trade Policy Center",
        date: "March 2026",
        finding: "91% of micro-traders carry physical cash across borders despite documented robbery risks."
      }
    ],
    existingSolutions: [
      { solution: "Commercial Bank Wire Transfers", gap: "Requires formal USD accounts, high minimum fees ($25), and 72-hour settlement delays." }
    ],
    rootCause: "Fragmented mobile money inter-operability across East African currencies.",
    contributingFactor: "Strict currency capital controls and lack of micro-FX liquidity pools."
  },
  {
    id: "PB-0035",
    title: "Lack of affordable off-grid clean energy for rural micro-enterprises",
    summary: "Micro-businesses spend 30% of operating revenue on expensive diesel generators due to delayed grid expansion.",
    description: "Welders, grain millers, and tailors in semi-urban townships in Ghana operate at fractional capacity because solar micro-grids lack productive-use machinery power output capabilities.",
    problemStatement: "Township micro-enterprises spend 30% of revenue on diesel fuel due to low-capacity solar systems incapable of running heavy machinery.",
    whoExperiencesIt: "Welders, grain millers, carpenters, and cold-drink vendors.",
    context: "Rural economic clusters and off-grid trading posts.",
    category: "Energy",
    subcategory: "Productive Use Solar",
    tags: ["Energy", "CleanTech", "Solar", "MicroGrid", "ProductiveUse"],
    country: "Ghana",
    region: "Ashanti Region",
    city: "Kumasi Outer",
    scope: "Regional",
    validationStatus: "Under Research",
    validationDate: "August 2026",
    validatedBy: "THNK Energy Desk",
    confidenceLevel: "Medium Confidence",
    evidenceCount: 8,
    lastReviewed: "August 2026",
    affectedPopulation: "2.1 Million Businesses",
    severity: "High",
    frequency: "Daily",
    economicImpact: "$140M Generator Expenditure",
    socialImpact: "Severe carbon emissions and localized noise pollution",
    opportunitySignal: "Medium-High — High-capacity battery swapping & productive solar hubs",
    evidence: [
      {
        id: "EV-0351",
        type: "Interview",
        title: "Kumasi Artisan Cluster Energy Expense Logs",
        source: "THNK Field Survey",
        date: "July 2026",
        finding: "Small grain millers spend $18/day on fuel, consuming 40% of net margin."
      }
    ],
    existingSolutions: [
      { solution: "Home Solar Kits", gap: "Designed strictly for lighting and phone charging; cannot power 3-phase electric motors." }
    ],
    rootCause: "Lack of localized high-output inverter and battery storage tech built for heavy productive loads.",
    contributingFactor: "High import tariffs on commercial-grade lithium storage."
  }
];

// --- 2. Application State ---
let state = {
  activeCategory: "ALL",
  searchQuery: "",
  locationFilter: "ALL",
  statusFilter: "ALL",
  sortBy: "NEWEST",
  savedProblems: JSON.parse(localStorage.getItem("THNK_SAVED_PROBLEMS") || "[]"),
  chosenProblem: null,
  activeView: "home"
};

// --- 3. DOM Elements Initialization ---
document.addEventListener("DOMContentLoaded", () => {
  initHeroCanvas();
  initCustomCursor();
  initNavigation();
  renderProblemGrid();
  updateSavedCounter();
  initSearchAndFilters();
  initModals();
  initContactForm();
  initScrollAnimations();
});

// --- 4. Hero HTML5 Interactive Canvas Network ---
function initHeroCanvas() {
  const canvas = document.getElementById("heroCanvas");
  if (!canvas) return;

  const ctx = canvas.getContext("2d");
  let width, height;
  let nodes = [];
  let mouse = { x: null, y: null, radius: 140 };

  function resize() {
    width = canvas.width = canvas.parentElement.clientWidth;
    height = canvas.height = canvas.parentElement.clientHeight;
    createNodes();
  }

  function createNodes() {
    nodes = [];
    const numNodes = Math.floor((width * height) / 9000);
    const nodeTypes = ["problem", "evidence", "location", "opportunity"];

    for (let i = 0; i < numNodes; i++) {
      nodes.push({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.6,
        vy: (Math.random() - 0.5) * 0.6,
        radius: Math.random() * 3 + 2,
        type: nodeTypes[Math.floor(Math.random() * nodeTypes.length)],
        label: i % 4 === 0 ? `PB-00${i + 1}` : ""
      });
    }
  }

  canvas.addEventListener("mousemove", (e) => {
    const rect = canvas.getBoundingClientRect();
    mouse.x = e.clientX - rect.left;
    mouse.y = e.clientY - rect.top;
  });

  canvas.addEventListener("mouseleave", () => {
    mouse.x = null;
    mouse.y = null;
  });

  function draw() {
    ctx.clearRect(0, 0, width, height);

    // Subtle background grid
    ctx.strokeStyle = "rgba(255, 255, 255, 0.03)";
    ctx.lineWidth = 1;
    const gridSize = 40;
    for (let x = 0; x < width; x += gridSize) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, height);
      ctx.stroke();
    }
    for (let y = 0; y < height; y += gridSize) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(width, y);
      ctx.stroke();
    }

    // Connect nodes
    for (let i = 0; i < nodes.length; i++) {
      for (let j = i + 1; j < nodes.length; j++) {
        const dx = nodes[i].x - nodes[j].x;
        const dy = nodes[i].y - nodes[j].y;
        const dist = Math.sqrt(dx * dx + dy * dy);

        if (dist < 110) {
          ctx.beginPath();
          ctx.moveTo(nodes[i].x, nodes[i].y);
          ctx.lineTo(nodes[j].x, nodes[j].y);
          ctx.strokeStyle = `rgba(255, 255, 255, ${0.25 * (1 - dist / 110)})`;
          ctx.lineWidth = 0.8;
          ctx.stroke();
        }
      }
    }

    // Draw & update nodes
    nodes.forEach((node) => {
      node.x += node.vx;
      node.y += node.vy;

      if (node.x < 0 || node.x > width) node.vx *= -1;
      if (node.y < 0 || node.y > height) node.vy *= -1;

      // Mouse proximity interaction
      if (mouse.x !== null) {
        const dx = node.x - mouse.x;
        const dy = node.y - mouse.y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < mouse.radius) {
          const force = (mouse.radius - dist) / mouse.radius;
          node.x += (dx / dist) * force * 1.5;
          node.y += (dy / dist) * force * 1.5;
        }
      }

      ctx.beginPath();
      ctx.arc(node.x, node.y, node.radius, 0, Math.PI * 2);
      ctx.fillStyle = node.type === "problem" ? "#ffffff" : "rgba(255, 255, 255, 0.4)";
      ctx.fill();

      if (node.label && (mouse.x !== null && Math.hypot(node.x - mouse.x, node.y - mouse.y) < 100)) {
        ctx.fillStyle = "#ffffff";
        ctx.font = "10px 'Space Grotesk'";
        ctx.fillText(node.label, node.x + 8, node.y - 8);
      }
    });

    requestAnimationFrame(draw);
  }

  window.addEventListener("resize", resize);
  resize();
  draw();
}

// --- 5. Custom Cursor Handler ---
function initCustomCursor() {
  const cursor = document.createElement("div");
  cursor.className = "custom-cursor";
  document.body.appendChild(cursor);

  document.addEventListener("mousemove", (e) => {
    cursor.style.left = `${e.clientX}px`;
    cursor.style.top = `${e.clientY}px`;
  });

  const interactiveElements = document.querySelectorAll("a, button, .problem-card, .filter-chip, input, select");
  interactiveElements.forEach((el) => {
    el.addEventListener("mouseenter", () => cursor.classList.add("cursor-expand"));
    el.addEventListener("mouseleave", () => cursor.classList.remove("cursor-expand"));
  });

  const canvas = document.getElementById("heroCanvas");
  if (canvas) {
    canvas.addEventListener("mouseenter", () => cursor.classList.add("cursor-explore"));
    canvas.addEventListener("mouseleave", () => cursor.classList.remove("cursor-explore"));
  }
}

// --- 6. Navigation & View Switching ---
function initNavigation() {
  const header = document.querySelector(".site-header");
  window.addEventListener("scroll", () => {
    if (window.scrollY > 40) {
      header.classList.add("scrolled");
    } else {
      header.classList.remove("scrolled");
    }
  });

  // Navigation Links
  const navLinks = document.querySelectorAll(".nav-link");
  navLinks.forEach((link) => {
    link.addEventListener("click", (e) => {
      e.preventDefault();
      const targetSection = link.getAttribute("data-target");
      if (targetSection) {
        navLinks.forEach((l) => l.classList.remove("active"));
        link.classList.add("active");
        scrollToSection(targetSection);
      }
    });
  });

  // Mobile Menu Toggle
  const mobileBtn = document.getElementById("mobileMenuBtn");
  const mobileDrawer = document.getElementById("mobileNavDrawer");
  const mobileClose = document.getElementById("mobileNavClose");

  if (mobileBtn && mobileDrawer) {
    mobileBtn.addEventListener("click", () => mobileDrawer.classList.add("active"));
    if (mobileClose) {
      mobileClose.addEventListener("click", () => mobileDrawer.classList.remove("active"));
    }
  }
}

function scrollToSection(id) {
  const target = document.getElementById(id);
  if (target) {
    target.scrollIntoView({ behavior: "smooth" });
  }
}

// --- 7. Problem Bank Rendering Engine ---
function renderProblemGrid() {
  const grid = document.getElementById("problemGrid");
  if (!grid) return;

  let filtered = PROBLEM_BANK_DATA.filter((item) => {
    const matchesSearch =
      state.searchQuery === "" ||
      item.title.toLowerCase().includes(state.searchQuery.toLowerCase()) ||
      item.summary.toLowerCase().includes(state.searchQuery.toLowerCase()) ||
      item.id.toLowerCase().includes(state.searchQuery.toLowerCase()) ||
      item.tags.some((t) => t.toLowerCase().includes(state.searchQuery.toLowerCase()));

    const matchesCategory = state.activeCategory === "ALL" || item.category.toUpperCase() === state.activeCategory.toUpperCase();
    const matchesLocation = state.locationFilter === "ALL" || item.country.toUpperCase() === state.locationFilter.toUpperCase();
    const matchesStatus = state.statusFilter === "ALL" || item.validationStatus.toUpperCase().replace(/\s+/g, "_") === state.statusFilter;

    return matchesSearch && matchesCategory && matchesLocation && matchesStatus;
  });

  // Sorting
  if (state.sortBy === "MOST_EVIDENCE") {
    filtered.sort((a, b) => b.evidenceCount - a.evidenceCount);
  } else if (state.sortBy === "A_Z") {
    filtered.sort((a, b) => a.title.localeCompare(b.title));
  }

  if (filtered.length === 0) {
    grid.innerHTML = `
      <div style="grid-column: 1 / -1; padding: 4rem; text-align: center; border: 1px solid var(--border-dark); background-color: var(--bg-dark-card);">
        <h3 class="h3-title" style="margin-bottom: 1rem;">NO PROBLEMS FOUND</h3>
        <p style="color: var(--text-secondary-dark); margin-bottom: 1.5rem;">Try adjusting your search terms or resetting your filter criteria.</p>
        <button class="btn btn-secondary" onclick="resetFilters()">RESET FILTERS</button>
      </div>
    `;
    return;
  }

  grid.innerHTML = filtered
    .map((item) => {
      const isSaved = state.savedProblems.includes(item.id);
      return `
      <div class="problem-card">
        <div>
          <div class="card-top-meta">
            <span class="pb-id">${item.id}</span>
            <span class="status-badge ${item.validationStatus === 'Validated' ? 'status-validated' : 'status-research'}">
              ${item.validationStatus === 'Validated' ? '✓ VALIDATED' : item.validationStatus.toUpperCase()}
            </span>
          </div>
          <h3 class="card-title">${item.title}</h3>
          <p class="card-summary">${item.summary}</p>
        </div>

        <div>
          <div class="card-details-grid">
            <div class="card-detail-item">
              <span class="card-detail-label">CATEGORY</span>
              <span class="card-detail-val">${item.category}</span>
            </div>
            <div class="card-detail-item">
              <span class="card-detail-label">LOCATION</span>
              <span class="card-detail-val">${item.country}</span>
            </div>
            <div class="card-detail-item">
              <span class="card-detail-label">EVIDENCE</span>
              <span class="card-detail-val">${item.evidenceCount} Records</span>
            </div>
            <div class="card-detail-item">
              <span class="card-detail-label">REVIEWED</span>
              <span class="card-detail-val">${item.lastReviewed}</span>
            </div>
          </div>

          <div class="card-actions">
            <button class="btn btn-secondary btn-sm" onclick="openProblemModal('${item.id}')">
              VIEW PROBLEM <span class="btn-icon-arrow">→</span>
            </button>
            <button class="btn-icon-only ${isSaved ? 'saved' : ''}" onclick="toggleSaveProblem('${item.id}')" title="Save Problem">
              ${isSaved ? '★' : '☆'}
            </button>
          </div>
        </div>
      </div>
    `;
    })
    .join("");
}

// --- 8. Search & Filter Handling ---
function initSearchAndFilters() {
  const searchInput = document.getElementById("searchInput");
  if (searchInput) {
    searchInput.addEventListener("input", (e) => {
      state.searchQuery = e.target.value;
      renderProblemGrid();
    });
  }

  const chips = document.querySelectorAll(".filter-chip");
  chips.forEach((chip) => {
    chip.addEventListener("click", () => {
      chips.forEach((c) => c.classList.remove("active"));
      chip.classList.add("active");
      state.activeCategory = chip.getAttribute("data-category");
      renderProblemGrid();
    });
  });

  const locationSelect = document.getElementById("locationFilterSelect");
  if (locationSelect) {
    locationSelect.addEventListener("change", (e) => {
      state.locationFilter = e.target.value;
      renderProblemGrid();
    });
  }

  const sortSelect = document.getElementById("sortSelect");
  if (sortSelect) {
    sortSelect.addEventListener("change", (e) => {
      state.sortBy = e.target.value;
      renderProblemGrid();
    });
  }
}

function resetFilters() {
  state.searchQuery = "";
  state.activeCategory = "ALL";
  state.locationFilter = "ALL";
  state.statusFilter = "ALL";

  const searchInput = document.getElementById("searchInput");
  if (searchInput) searchInput.value = "";

  document.querySelectorAll(".filter-chip").forEach((chip) => {
    if (chip.getAttribute("data-category") === "ALL") {
      chip.classList.add("active");
    } else {
      chip.classList.remove("active");
    }
  });

  renderProblemGrid();
}

// --- 9. Saved Problems & Comparison Engine ---
function toggleSaveProblem(id) {
  const index = state.savedProblems.indexOf(id);
  if (index > -1) {
    state.savedProblems.splice(index, 1);
    showToast("Problem removed from Saved list.");
  } else {
    state.savedProblems.push(id);
    showToast("Problem saved to dashboard.");
  }
  localStorage.setItem("THNK_SAVED_PROBLEMS", JSON.stringify(state.savedProblems));
  updateSavedCounter();
  renderProblemGrid();
}

function updateSavedCounter() {
  const counter = document.getElementById("savedCounter");
  if (counter) {
    counter.textContent = state.savedProblems.length;
  }
}

function openSavedModal() {
  const modal = document.getElementById("savedModal");
  const body = document.getElementById("savedModalBody");
  if (!modal || !body) return;

  const savedItems = PROBLEM_BANK_DATA.filter((p) => state.savedProblems.includes(p.id));

  if (savedItems.length === 0) {
    body.innerHTML = `
      <div style="text-align: center; padding: 3rem 0;">
        <h3 class="h2-title" style="margin-bottom: 1rem;">NO SAVED PROBLEMS</h3>
        <p class="text-muted" style="margin-bottom: 2rem;">Explore the Problem Bank and click the bookmark star to save problems for comparison.</p>
        <button class="btn btn-primary" onclick="closeModal('savedModal'); scrollToSection('problemBank')">EXPLORE PROBLEMS</button>
      </div>
    `;
  } else {
    body.innerHTML = `
      <h2 class="h2-title" style="margin-bottom: 1rem;">YOUR SAVED PROBLEMS (${savedItems.length})</h2>
      <p class="text-muted" style="margin-bottom: 2rem;">Side-by-side evidence and impact matrix comparison.</p>
      
      <table class="comparison-table">
        <thead>
          <tr>
            <th>PROPERTY</th>
            ${savedItems.map((item) => `<th>${item.id}<br><small>${item.title.substring(0, 35)}...</small></th>`).join("")}
          </tr>
        </thead>
        <tbody>
          <tr>
            <td><strong>Category</strong></td>
            ${savedItems.map((item) => `<td>${item.category}</td>`).join("")}
          </tr>
          <tr>
            <td><strong>Location</strong></td>
            ${savedItems.map((item) => `<td>${item.country}</td>`).join("")}
          </tr>
          <tr>
            <td><strong>Validation Status</strong></td>
            ${savedItems.map((item) => `<td>${item.validationStatus}</td>`).join("")}
          </tr>
          <tr>
            <td><strong>Evidence Count</strong></td>
            ${savedItems.map((item) => `<td>${item.evidenceCount} Records</td>`).join("")}
          </tr>
          <tr>
            <td><strong>Affected Population</strong></td>
            ${savedItems.map((item) => `<td>${item.affectedPopulation}</td>`).join("")}
          </tr>
          <tr>
            <td><strong>Economic Impact</strong></td>
            ${savedItems.map((item) => `<td>${item.economicImpact}</td>`).join("")}
          </tr>
          <tr>
            <td><strong>Opportunity Signal</strong></td>
            ${savedItems.map((item) => `<td>${item.opportunitySignal}</td>`).join("")}
          </tr>
          <tr>
            <td><strong>Action</strong></td>
            ${savedItems.map((item) => `<td><button class="btn btn-primary btn-sm" onclick="chooseProblem('${item.id}')">CHOOSE THIS</button></td>`).join("")}
          </tr>
        </tbody>
      </table>
    `;
  }

  modal.classList.add("active");
}

// --- 10. Problem Detail Modal ---
function openProblemModal(id) {
  const item = PROBLEM_BANK_DATA.find((p) => p.id === id);
  if (!item) return;

  const modal = document.getElementById("problemDetailModal");
  const content = document.getElementById("problemDetailContent");
  if (!modal || !content) return;

  content.innerHTML = `
    <div style="margin-bottom: 2rem;">
      <div style="display: flex; gap: 1rem; align-items: center; margin-bottom: 1rem;">
        <span style="font-size: 0.9rem; font-weight: 700; color: #888888;">${item.id}</span>
        <span class="status-badge status-validated">${item.validationStatus}</span>
        <span style="font-size: 0.85rem; color: #aaaaaa;">Last Reviewed: ${item.lastReviewed}</span>
      </div>
      <h2 class="h1-title" style="font-size: 2.2rem; margin-bottom: 1rem;">${item.title}</h2>
      <p style="font-size: 1.15rem; color: #cccccc; line-height: 1.6;">${item.description}</p>
    </div>

    <!-- Details Grid -->
    <div class="grid-2" style="margin-bottom: 2.5rem; background-color: #0d0d0d; border: 1px solid var(--border-dark); padding: 2rem;">
      <div>
        <span class="card-detail-label">PROBLEM STATEMENT</span>
        <p style="color: #ffffff; margin-top: 0.4rem; font-size: 0.95rem;">${item.problemStatement}</p>
      </div>
      <div>
        <span class="card-detail-label">WHO EXPERIENCES IT</span>
        <p style="color: #ffffff; margin-top: 0.4rem; font-size: 0.95rem;">${item.whoExperiencesIt}</p>
      </div>
    </div>

    <!-- Evidence Section -->
    <div style="margin-bottom: 2.5rem;">
      <h3 class="h2-title" style="margin-bottom: 1.5rem;">EVIDENCE TRAIL (${item.evidenceCount} RECORDS)</h3>
      <div style="display: flex; flex-direction: column; gap: 1rem;">
        ${item.evidence
          .map(
            (ev) => `
          <div class="evidence-card">
            <div class="evidence-header">
              <span class="evidence-type-tag">${ev.type}</span>
              <span style="font-size: 0.8rem; color: #888888;">${ev.date} — ${ev.source}</span>
            </div>
            <p class="evidence-finding">"${ev.finding}"</p>
          </div>
        `
          )
          .join("")}
      </div>
    </div>

    <!-- Relationship Chain -->
    <div style="margin-bottom: 2.5rem; background-color: #0c0c0c; border: 1px solid var(--border-dark); padding: 2rem;">
      <h4 style="font-size: 0.85rem; letter-spacing: 0.1em; text-transform: uppercase; margin-bottom: 1rem; color: #888888;">PROBLEM CONNECTIONS</h4>
      <div style="display: flex; flex-direction: column; gap: 0.75rem;">
        <div><strong style="color: #777777;">ROOT CAUSE:</strong> <span style="color: #ffffff;">${item.rootCause}</span></div>
        <div><strong style="color: #777777;">CONTRIBUTING FACTOR:</strong> <span style="color: #ffffff;">${item.contributingFactor}</span></div>
      </div>
    </div>

    <!-- Actions Panel -->
    <div style="display: flex; gap: 1.25rem; flex-wrap: wrap;">
      <button class="btn btn-primary" onclick="chooseProblem('${item.id}')">CHOOSE THIS PROBLEM</button>
      <button class="btn btn-secondary" onclick="toggleSaveProblem('${item.id}')">SAVE TO DASHBOARD</button>
    </div>
  `;

  modal.classList.add("active");
}

function chooseProblem(id) {
  state.chosenProblem = id;
  closeModal("problemDetailModal");
  closeModal("savedModal");
  showToast("Problem selected! Moving to Validation Workspace...");

  setTimeout(() => {
    const valModal = document.getElementById("validationWorkspaceModal");
    const valContent = document.getElementById("validationWorkspaceContent");
    const item = PROBLEM_BANK_DATA.find((p) => p.id === id);

    if (valModal && valContent && item) {
      valContent.innerHTML = `
        <span class="eyebrow">VALIDATION WORKSPACE</span>
        <h2 class="h1-title" style="margin-bottom: 1rem;">READY TO VALIDATE PROBLEM ${item.id}?</h2>
        <p style="color: #aaaaaa; margin-bottom: 2rem;">"${item.title}"</p>

        <div style="background-color: #0e0e0e; border: 1px solid var(--border-dark); padding: 2rem; margin-bottom: 2rem;">
          <h3 class="h3-title" style="margin-bottom: 1rem;">ESTABLISHED EVIDENCE CONFIDENCE</h3>
          <p style="color: #ffffff; margin-bottom: 1rem;">✓ <strong>${item.confidenceLevel}</strong> based on ${item.evidenceCount} verified records.</p>
          
          <h4 style="font-size: 0.85rem; text-transform: uppercase; color: #888888; margin-top: 1.5rem; margin-bottom: 0.5rem;">KEY UNCERTAINTIES TO TEST:</h4>
          <ul style="color: #cccccc; margin-left: 1.5rem; display: flex; flex-direction: column; gap: 0.5rem;">
            <li>Willingness-to-pay threshold for asset micro-leasing.</li>
            <li>Local supply chain distribution bandwidth for hardware replacement.</li>
          </ul>
        </div>

        <button class="btn btn-primary" onclick="closeModal('validationWorkspaceModal'); showToast('Validation project initialized!')">BEGIN FIELD VALIDATION PROTOCOL</button>
      `;
      valModal.classList.add("active");
    }
  }, 500);
}

// --- 11. Modal System ---
function initModals() {
  const overlays = document.querySelectorAll(".modal-overlay");
  overlays.forEach((overlay) => {
    overlay.addEventListener("click", (e) => {
      if (e.target === overlay) {
        overlay.classList.remove("active");
      }
    });
  });
}

function closeModal(id) {
  const modal = document.getElementById(id);
  if (modal) modal.classList.remove("active");
}

function openSuggestModal() {
  const modal = document.getElementById("suggestModal");
  if (modal) modal.classList.add("active");
}

// --- 12. Toast Feedback System ---
function showToast(message) {
  let toast = document.getElementById("toast");
  if (!toast) {
    toast = document.createElement("div");
    toast.id = "toast";
    toast.className = "toast-notification";
    document.body.appendChild(toast);
  }

  toast.textContent = message;
  toast.classList.add("active");

  setTimeout(() => {
    toast.classList.remove("active");
  }, 3500);
}

// --- 13. Contact & Submission Forms ---
function initContactForm() {
  const contactForm = document.getElementById("contactForm");
  if (contactForm) {
    contactForm.addEventListener("submit", (e) => {
      e.preventDefault();
      showToast("✓ MESSAGE SENT. We will be in touch shortly.");
      contactForm.reset();
    });
  }

  const suggestForm = document.getElementById("suggestForm");
  if (suggestForm) {
    suggestForm.addEventListener("submit", (e) => {
      e.preventDefault();
      closeModal("suggestModal");
      showToast("✓ PROBLEM SUBMITTED. Under review by THNK Research Lab.");
      suggestForm.reset();
    });
  }
}

// --- 14. Scroll Animations & Reveal Observer ---
function initScrollAnimations() {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("revealed");
        }
      });
    },
    { threshold: 0.15 }
  );

  const targets = document.querySelectorAll(
    ".problem-card, .process-step-card, .editorial-card, .impact-metric-item, .statement-section, .reveal-on-scroll"
  );
  
  targets.forEach((el, idx) => {
    el.classList.add("reveal-on-scroll");
    el.style.transitionDelay = `${(idx % 4) * 0.1}s`;
    observer.observe(el);
  });
}
