/**
 * SchoolWatch AI - School Search & Directory Engine
 * Search schools across UP by Name or UDISE+ code, filter by district/block,
 * and seamlessly pre-fill the complaint form.
 */

const SchoolSearch = {
  currentFilters: {
    query: "",
    district: "",
    block: ""
  },

  init() {
    this.populateDistrictFilter();
    this.setupEventListeners();
    this.renderSchools();

    document.addEventListener("routeChanged", (e) => {
      if (e.detail.route === "schools") {
        this.renderSchools();
      }
    });
  },

  populateDistrictFilter() {
    const distSelect = document.getElementById("schools-filter-district");
    if (!distSelect || !window.UP_DISTRICTS) return;

    distSelect.innerHTML = `<option value="">All Districts (सभी जिले)</option>`;
    window.UP_DISTRICTS.forEach((d) => {
      const opt = document.createElement("option");
      opt.value = d.name;
      opt.textContent = `${d.name} (${d.nameHi})`;
      distSelect.appendChild(opt);
    });

    distSelect.addEventListener("change", (e) => {
      this.currentFilters.district = e.target.value;
      this.populateBlockFilter(e.target.value);
      this.renderSchools();
    });
  },

  populateBlockFilter(districtName) {
    const blockSelect = document.getElementById("schools-filter-block");
    if (!blockSelect) return;

    blockSelect.innerHTML = `<option value="">All Blocks (सभी ब्लॉक)</option>`;
    if (!districtName) {
      blockSelect.disabled = true;
      return;
    }

    blockSelect.disabled = false;
    const district = (window.UP_DISTRICTS || []).find(
      (d) => d.name.toLowerCase() === districtName.toLowerCase()
    );

    if (district && district.blocks) {
      district.blocks.forEach((b) => {
        const opt = document.createElement("option");
        opt.value = b.name;
        opt.textContent = `${b.name} (${b.nameHi})`;
        blockSelect.appendChild(opt);
      });
    }

    blockSelect.addEventListener("change", (e) => {
      this.currentFilters.block = e.target.value;
      this.renderSchools();
    });
  },

  setupEventListeners() {
    const searchInput = document.getElementById("schools-search-input");
    if (searchInput) {
      searchInput.addEventListener("input", (e) => {
        this.currentFilters.query = e.target.value.trim().toLowerCase();
        this.renderSchools();
      });
    }

    const resetBtn = document.getElementById("btn-reset-school-filters");
    if (resetBtn) {
      resetBtn.addEventListener("click", () => {
        this.currentFilters = { query: "", district: "", block: "" };
        if (searchInput) searchInput.value = "";
        const distSelect = document.getElementById("schools-filter-district");
        if (distSelect) distSelect.value = "";
        const blockSelect = document.getElementById("schools-filter-block");
        if (blockSelect) {
          blockSelect.value = "";
          blockSelect.disabled = true;
        }
        this.renderSchools();
      });
    }
  },

  filterSchools() {
    const schools = StorageManager.getSchools();
    const { query, district, block } = this.currentFilters;

    return schools.filter((s) => {
      if (district && s.district.toLowerCase() !== district.toLowerCase()) {
        return false;
      }
      if (block && s.block.toLowerCase() !== block.toLowerCase()) {
        return false;
      }
      if (query) {
        const matchName = (s.name || "").toLowerCase().includes(query);
        const matchNameHi = (s.nameHi || "").toLowerCase().includes(query);
        const matchUdise = (s.udise || "").includes(query);
        const matchVillage = (s.village || "").toLowerCase().includes(query);
        if (!matchName && !matchNameHi && !matchUdise && !matchVillage) {
          return false;
        }
      }
      return true;
    });
  },

  renderSchools() {
    const grid = document.getElementById("schools-grid-container");
    const countEl = document.getElementById("schools-count-badge");
    if (!grid) return;

    const filtered = this.filterSchools();
    if (countEl) countEl.textContent = `${filtered.length} Schools Found`;

    if (filtered.length === 0) {
      grid.innerHTML = `
        <div class="empty-results-box">
          <div class="empty-icon">🔍</div>
          <h3>No matching schools found</h3>
          <p>Try searching with another name or 11-digit UDISE+ code. You can also report an unlisted school directly from the complaint page.</p>
          <button type="button" class="btn-primary" onclick="Router.navigate('report')">Report Unlisted School</button>
        </div>
      `;
      return;
    }

    grid.innerHTML = "";
    filtered.forEach((school) => {
      const card = document.createElement("div");
      card.className = "school-card";

      const statusMap = school.facilityStatus || {
        water: "Functional",
        toilet: "Needs Attention",
        electricity: "Functional",
        building: "Functional"
      };

      card.innerHTML = `
        <div class="school-card-header">
          <div>
            <span class="badge-udise">UDISE+: ${school.udise}</span>
            <span class="badge-sample">Sample Record</span>
          </div>
          <span class="school-category-tag">${school.category}</span>
        </div>

        <h3 class="school-card-name">${school.name}</h3>
        <p class="school-card-name-hi">${school.nameHi || ""}</p>
        <p class="school-card-loc">📍 ${school.village ? school.village + ", " : ""}${school.block}, ${school.district}, UP</p>

        <div class="school-card-metrics">
          <div class="metric-pill">
            <span class="metric-num">${school.totalComplaints || 0}</span>
            <span class="metric-label">Reported</span>
          </div>
          <div class="metric-pill metric-pill-green">
            <span class="metric-num">${school.resolvedComplaints || 0}</span>
            <span class="metric-label">Resolved</span>
          </div>
        </div>

        <div class="school-facility-pills">
          <span class="facility-tag ${this.getFacilityClass(statusMap.water)}">💧 Water: ${statusMap.water}</span>
          <span class="facility-tag ${this.getFacilityClass(statusMap.toilet)}">🚻 Toilet: ${statusMap.toilet}</span>
          <span class="facility-tag ${this.getFacilityClass(statusMap.building)}">🏫 Building: ${statusMap.building}</span>
        </div>

        <div class="school-card-actions">
          <button type="button" class="btn-school-report" data-udise="${school.udise}">
            ⚠️ Report Issue
          </button>
          <button type="button" class="btn-school-view" data-udise="${school.udise}">
            🔍 View Complaints
          </button>
        </div>
      `;

      card.querySelector(".btn-school-report").addEventListener("click", () => {
        Router.navigate("report", { udise: school.udise });
      });

      card.querySelector(".btn-school-view").addEventListener("click", () => {
        // Find if this school has complaints in storage
        const complaints = StorageManager.getComplaints().filter((c) => c.udise === school.udise);
        if (complaints.length > 0) {
          Router.navigate("track", { id: complaints[0].id });
        } else {
          App.showToast(`No past complaints logged for ${school.name}. Be the first to report!`, "info");
        }
      });

      grid.appendChild(card);
    });
  },

  getFacilityClass(statusStr) {
    if (!statusStr) return "facility-ok";
    const s = statusStr.toLowerCase();
    if (s.includes("damage") || s.includes("leak") || s.includes("risk") || s.includes("crack")) {
      return "facility-danger";
    }
    if (s.includes("need") || s.includes("wiring") || s.includes("flt")) {
      return "facility-warning";
    }
    return "facility-ok";
  }
};

if (typeof window !== "undefined") {
  window.SchoolSearch = SchoolSearch;
}
