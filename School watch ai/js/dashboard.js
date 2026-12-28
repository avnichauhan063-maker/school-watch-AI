/**
 * SchoolWatch AI - Public Transparency & Analytics Dashboard
 * Aggregates live civic metrics, renders pure SVG charts,
 * provides filterable public records table, and exports CSV datasets.
 */

const Dashboard = {
  currentFilters: {
    district: "",
    category: "",
    status: ""
  },

  init() {
    this.setupEventListeners();
    this.refreshDashboard();

    document.addEventListener("routeChanged", (e) => {
      if (e.detail.route === "dashboard") {
        this.refreshDashboard();
      }
    });

    // Also refresh when new complaints are saved
    window.addEventListener("storage", () => this.refreshDashboard());
  },

  setupEventListeners() {
    const distSelect = document.getElementById("dash-filter-district");
    const catSelect = document.getElementById("dash-filter-category");
    const statusSelect = document.getElementById("dash-filter-status");
    const btnExport = document.getElementById("btn-dash-export-csv");

    if (distSelect) {
      distSelect.addEventListener("change", (e) => {
        this.currentFilters.district = e.target.value;
        this.renderComplaintsTable();
      });
    }

    if (catSelect) {
      catSelect.addEventListener("change", (e) => {
        this.currentFilters.category = e.target.value;
        this.renderComplaintsTable();
      });
    }

    if (statusSelect) {
      statusSelect.addEventListener("change", (e) => {
        this.currentFilters.status = e.target.value;
        this.renderComplaintsTable();
      });
    }

    if (btnExport) {
      btnExport.addEventListener("click", () => this.exportCsv());
    }
  },

  refreshDashboard() {
    const stats = StorageManager.getStatistics();
    this.renderMetricCards(stats);
    this.renderCategoryChart(stats);
    this.renderDistrictChart(stats);
    this.renderComplaintsTable();
  },

  renderMetricCards(stats) {
    const elTotal = document.getElementById("dash-stat-total");
    const elVerified = document.getElementById("dash-stat-verified");
    const elResolved = document.getElementById("dash-stat-resolved");
    const elPending = document.getElementById("dash-stat-pending");
    const elRate = document.getElementById("dash-stat-rate");

    if (elTotal) elTotal.textContent = stats.total;
    if (elVerified) elVerified.textContent = stats.verified;
    if (elResolved) elResolved.textContent = stats.resolved;
    if (elPending) elPending.textContent = stats.pending;
    if (elRate) elRate.textContent = `${stats.resolutionRate}%`;
  },

  renderCategoryChart(stats) {
    const container = document.getElementById("dash-chart-category-container");
    if (!container) return;

    const categories = window.COMPLAINT_CATEGORIES || [];
    const counts = stats.categoryCounts || {};
    const total = stats.total || 1;

    let chartHtml = `<div class="chart-bars-list">`;

    categories.forEach((cat) => {
      const count = counts[cat.id] || 0;
      const pct = Math.round((count / total) * 100);

      chartHtml += `
        <div class="chart-bar-row">
          <div class="chart-bar-label">
            <span class="chart-cat-name">${cat.title}</span>
            <span class="chart-cat-count"><strong>${count}</strong> (${pct}%)</span>
          </div>
          <div class="chart-bar-track">
            <div class="chart-bar-fill" style="width: ${Math.max(pct, 2)}%;"></div>
          </div>
        </div>
      `;
    });

    chartHtml += `</div>`;
    container.innerHTML = chartHtml;
  },

  renderDistrictChart(stats) {
    const container = document.getElementById("dash-chart-district-container");
    if (!container) return;

    const districtData = stats.districtCounts || {};
    const distNames = Object.keys(districtData);

    if (distNames.length === 0) {
      container.innerHTML = `<p class="text-muted">No district data logged yet.</p>`;
      return;
    }

    let chartHtml = `<div class="chart-district-grid">`;

    distNames.forEach((dName) => {
      const d = districtData[dName];
      const rate = d.total ? Math.round((d.resolved / d.total) * 100) : 0;

      chartHtml += `
        <div class="district-stat-card">
          <div class="dist-card-header">
            <h4>${dName}</h4>
            <span class="dist-rate-badge">${rate}% Resolved</span>
          </div>
          <div class="dist-counts-row">
            <span>Total: <strong>${d.total}</strong></span>
            <span>Resolved: <strong class="text-success">${d.resolved}</strong></span>
            <span>Pending: <strong class="text-warning">${d.pending}</strong></span>
          </div>
          <div class="chart-bar-track">
            <div class="chart-bar-fill-green" style="width: ${rate}%;"></div>
          </div>
        </div>
      `;
    });

    chartHtml += `</div>`;
    container.innerHTML = chartHtml;
  },

  renderComplaintsTable() {
    const tbody = document.getElementById("dash-complaints-tbody");
    const countEl = document.getElementById("dash-table-count");
    if (!tbody) return;

    let list = StorageManager.getComplaints();
    const { district, category, status } = this.currentFilters;

    if (district) {
      list = list.filter((c) => (c.district || "").toLowerCase() === district.toLowerCase());
    }
    if (category) {
      list = list.filter((c) => (c.category || "").toLowerCase() === category.toLowerCase());
    }
    if (status) {
      list = list.filter((c) => (c.status || "").toLowerCase() === status.toLowerCase());
    }

    if (countEl) countEl.textContent = `${list.length} Records`;

    if (list.length === 0) {
      tbody.innerHTML = `
        <tr>
          <td colspan="7" class="table-empty-cell">
            No complaints found matching the selected filter criteria.
          </td>
        </tr>
      `;
      return;
    }

    tbody.innerHTML = "";
    list.forEach((c) => {
      const tr = document.createElement("tr");

      const dateStr = new Date(c.createdAt).toLocaleDateString("en-IN", {
        day: "2-digit",
        month: "short",
        year: "numeric"
      });

      const isVerified = (c.verificationStatus || "").toLowerCase().includes("verified");

      tr.innerHTML = `
        <td><code class="table-id-code">${c.id}</code></td>
        <td>
          <strong>${this.escapeHtml(c.schoolName)}</strong>
          <div class="table-subtext">UDISE+: ${c.udise}</div>
        </td>
        <td>${c.district}, UP</td>
        <td><span class="badge-cat">${c.categoryTitle || c.category}</span></td>
        <td>
          <span class="badge-status status-${c.status}">${this.formatStatus(c.status)}</span>
          <div class="table-subtext">${isVerified ? "✓ Verified" : "⏳ Pending Visit"}</div>
        </td>
        <td>${dateStr}</td>
        <td>
          <button type="button" class="btn-table-track" data-id="${c.id}">
            Track Status
          </button>
        </td>
      `;

      tr.querySelector(".btn-table-track").addEventListener("click", () => {
        Router.navigate("track", { id: c.id });
      });

      tbody.appendChild(tr);
    });
  },

  exportCsv() {
    const complaints = StorageManager.getComplaints();
    if (!complaints || complaints.length === 0) {
      App.showToast("No complaints to export.", "warning");
      return;
    }

    // Prepare safe public columns only (protecting privacy)
    const headers = [
      "Complaint ID",
      "School Name",
      "UDISE Code",
      "State",
      "District",
      "Block",
      "Category",
      "Priority",
      "Status",
      "Verification Status",
      "Department Assigned",
      "Created At"
    ];

    const rows = complaints.map((c) => [
      `"${c.id}"`,
      `"${(c.schoolName || "").replace(/"/g, '""')}"`,
      `"${c.udise || ""}"`,
      `"${c.state || "Uttar Pradesh"}"`,
      `"${c.district || ""}"`,
      `"${c.block || ""}"`,
      `"${c.categoryTitle || c.category}"`,
      `"${c.priority || "Medium"}"`,
      `"${c.status || "submitted"}"`,
      `"${(c.verificationStatus || "").replace(/"/g, '""')}"`,
      `"${(c.departmentAssigned || "").replace(/"/g, '""')}"`,
      `"${c.createdAt || ""}"`
    ]);

    const csvContent = "\uFEFF" + [headers.join(","), ...rows.map((r) => r.join(","))].join("\r\n");
    const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.setAttribute("href", url);
    link.setAttribute("download", `schoolwatch_public_complaints_${new Date().toISOString().split("T")[0]}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    App.showToast("CSV dataset downloaded successfully.", "success");
  },

  formatStatus(status) {
    if (!status) return "SUBMITTED";
    return status.replace(/-/g, " ").toUpperCase();
  },

  escapeHtml(str) {
    if (!str) return "";
    return str.replace(/[&<>'"]/g, (tag) => ({
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      "'": "&#39;",
      '"': "&quot;"
    }[tag] || tag));
  }
};

if (typeof window !== "undefined") {
  window.Dashboard = Dashboard;
}
