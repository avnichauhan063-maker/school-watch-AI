/**
 * SchoolWatch AI - Main Application Controller
 * Initializes core modules, homepage dynamic widgets, quick search,
 * mobile drawer, and toast alerts.
 */

const App = {
  init() {
    console.log("[SchoolWatch AI] Initializing civic platform...");

    // 1. Initialize data & storage
    if (window.StorageManager) StorageManager.init();

    // 2. Initialize i18n
    if (window.I18N) I18N.init();

    // 3. Initialize feature controllers
    if (window.ComplaintForm) ComplaintForm.init();
    if (window.Tracker) Tracker.init();
    if (window.SchoolSearch) SchoolSearch.init();
    if (window.Dashboard) Dashboard.init();

    // 4. Initialize Router
    if (window.Router) Router.init();

    // 5. Initialize Homepage elements & listeners
    this.setupHomepage();
    this.setupNavigation();
    this.setupLanguageToggle();
    this.setupHeroQuickSearch();
    this.setupDemoBanner();

    // Update homepage counters & recent complaints
    this.refreshHomepageData();

    // Listen for storage changes
    window.addEventListener("storage", () => this.refreshHomepageData());
    document.addEventListener("routeChanged", (e) => {
      if (e.detail.route === "home") {
        this.refreshHomepageData();
      }
    });

    console.log("[SchoolWatch AI] Application ready.");
  },

  setupHomepage() {
    // Populate categories grid on Homepage
    const catGrid = document.getElementById("home-categories-grid");
    if (catGrid && window.COMPLAINT_CATEGORIES) {
      catGrid.innerHTML = "";
      window.COMPLAINT_CATEGORIES.forEach((cat) => {
        const item = document.createElement("div");
        item.className = "home-cat-card";
        item.innerHTML = `
          <div class="home-cat-icon">${this.getCategoryIcon(cat.id)}</div>
          <h4 class="home-cat-title">${cat.title}</h4>
          <p class="home-cat-title-hi">${cat.titleHi}</p>
          <p class="home-cat-desc">${cat.description}</p>
          <button type="button" class="btn-home-cat-report" data-cat-id="${cat.id}">
            Report Issue <span>&rarr;</span>
          </button>
        `;

        item.querySelector(".btn-home-cat-report").addEventListener("click", () => {
          Router.navigate("report", { category: cat.id });
        });

        catGrid.appendChild(item);
      });
    }
  },

  refreshHomepageData() {
    const stats = StorageManager.getStatistics();

    // Update live statistic badges
    const statTotal = document.getElementById("stat-total-val");
    const statVerified = document.getElementById("stat-verified-val");
    const statResolved = document.getElementById("stat-resolved-val");
    const statPending = document.getElementById("stat-pending-val");
    const statSchools = document.getElementById("stat-schools-val");
    const statDistricts = document.getElementById("stat-districts-val");

    if (statTotal) statTotal.textContent = stats.total;
    if (statVerified) statVerified.textContent = stats.verified;
    if (statResolved) statResolved.textContent = stats.resolved;
    if (statPending) statPending.textContent = stats.pending;
    if (statSchools) statSchools.textContent = stats.schoolsCount;
    if (statDistricts) statDistricts.textContent = stats.districtsCount;

    // Update recent complaints feed
    const recentFeed = document.getElementById("home-recent-complaints-grid");
    if (recentFeed) {
      const complaints = StorageManager.getComplaints().slice(0, 4);
      if (complaints.length === 0) {
        recentFeed.innerHTML = `<p class="text-muted">No complaints logged yet.</p>`;
        return;
      }

      recentFeed.innerHTML = "";
      complaints.forEach((c) => {
        const card = document.createElement("div");
        card.className = "recent-complaint-card";

        const dateStr = new Date(c.createdAt).toLocaleDateString("en-IN", {
          day: "numeric",
          month: "short"
        });

        card.innerHTML = `
          <div class="recent-card-top">
            <span class="badge-cat">${c.categoryTitle}</span>
            <span class="badge-status status-${c.status}">${(c.status || "submitted").toUpperCase().replace(/-/g, " ")}</span>
          </div>
          <h4 class="recent-card-school">${c.schoolName}</h4>
          <p class="recent-card-loc">📍 ${c.block}, ${c.district}, UP • ${dateStr}</p>
          <p class="recent-card-desc">${this.truncate(c.description, 90)}</p>
          <div class="recent-card-bottom">
            <span class="recent-card-id">${c.id}</span>
            <button type="button" class="btn-recent-track" data-id="${c.id}">
              Track Status &rarr;
            </button>
          </div>
        `;

        card.querySelector(".btn-recent-track").addEventListener("click", () => {
          Router.navigate("track", { id: c.id });
        });

        recentFeed.appendChild(card);
      });
    }
  },

  setupHeroQuickSearch() {
    const input = document.getElementById("hero-quick-track-input");
    const btn = document.getElementById("btn-hero-quick-track");

    if (btn && input) {
      const handleSearch = () => {
        const id = input.value.trim();
        if (id) {
          Router.navigate("track", { id });
        } else {
          this.showToast("Please enter a Complaint ID to track.", "warning");
        }
      };

      btn.addEventListener("click", handleSearch);
      input.addEventListener("keydown", (e) => {
        if (e.key === "Enter") {
          e.preventDefault();
          handleSearch();
        }
      });
    }
  },

  setupNavigation() {
    const toggleBtn = document.getElementById("mobile-menu-toggle");
    const mobileMenu = document.getElementById("mobile-menu");

    if (toggleBtn && mobileMenu) {
      toggleBtn.addEventListener("click", () => {
        mobileMenu.classList.toggle("open");
      });
    }
  },

  setupLanguageToggle() {
    document.querySelectorAll(".lang-toggle-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        I18N.toggleLanguage();
        this.refreshHomepageData();
        this.showToast(
          I18N.currentLang === "hi"
            ? "भाषा हिन्दी में बदली गई।"
            : "Language switched to English.",
          "info"
        );
      });
    });
  },

  setupDemoBanner() {
    const banner = document.getElementById("demo-mode-top-banner");
    const dismissBtn = document.getElementById("btn-dismiss-demo-banner");

    if (dismissBtn && banner) {
      dismissBtn.addEventListener("click", () => {
        banner.style.display = "none";
      });
    }
  },

  showToast(message, type = "info") {
    let container = document.getElementById("toast-container");
    if (!container) {
      container = document.createElement("div");
      container.id = "toast-container";
      container.className = "toast-container";
      document.body.appendChild(container);
    }

    const toast = document.createElement("div");
    toast.className = `toast-item toast-${type}`;

    let icon = "ℹ️";
    if (type === "success") icon = "✓";
    if (type === "error") icon = "⚠️";
    if (type === "warning") icon = "🔔";

    toast.innerHTML = `
      <span class="toast-icon">${icon}</span>
      <span class="toast-msg">${message}</span>
      <button type="button" class="toast-close">&times;</button>
    `;

    toast.querySelector(".toast-close").addEventListener("click", () => {
      toast.remove();
    });

    container.appendChild(toast);

    setTimeout(() => {
      toast.classList.add("fade-out");
      setTimeout(() => toast.remove(), 400);
    }, 4500);
  },

  getCategoryIcon(catId) {
    switch (catId) {
      case "drinking-water":
        return "💧";
      case "toilet-sanitation":
        return "🚻";
      case "damaged-building":
        return "🏫";
      case "electricity-problems":
        return "⚡";
      case "furniture-benches":
        return "🪑";
      case "classroom-facilities":
        return "📚";
      case "playground":
        return "⚽";
      case "library-books":
        return "📖";
      case "mid-day-meal":
        return "🍲";
      default:
        return "⚠️";
    }
  },

  truncate(str, max = 80) {
    if (!str) return "";
    return str.length > max ? str.substring(0, max) + "..." : str;
  }
};

// Bootstrap when DOM ready
document.addEventListener("DOMContentLoaded", () => {
  App.init();
});

if (typeof window !== "undefined") {
  window.App = App;
}
