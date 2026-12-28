/**
 * SchoolWatch AI - Client-Side Hash Router
 * Supports deep routing, query parameters, dynamic page switching, and history.
 */

const Router = {
  routes: ["home", "about", "report", "schools", "track", "dashboard"],
  currentRoute: "home",
  params: {},

  init() {
    window.addEventListener("hashchange", () => this.handleRouting());
    this.handleRouting();
    this.setupNavLinks();
  },

  setupNavLinks() {
    document.querySelectorAll("[data-route]").forEach((el) => {
      el.addEventListener("click", (e) => {
        const target = el.getAttribute("data-route");
        if (target) {
          e.preventDefault();
          this.navigate(target);
        }
      });
    });
  },

  parseHash() {
    const raw = window.location.hash.replace(/^#\/?/, "") || "home";
    const [path, queryString] = raw.split("?");
    const params = {};
    if (queryString) {
      queryString.split("&").forEach((pair) => {
        const [k, v] = pair.split("=");
        if (k) params[decodeURIComponent(k)] = decodeURIComponent(v || "");
      });
    }
    return {
      route: this.routes.includes(path) ? path : "home",
      params
    };
  },

  handleRouting() {
    const { route, params } = this.parseHash();
    this.currentRoute = route;
    this.params = params;

    // Show active page, hide others
    document.querySelectorAll(".page-view").forEach((view) => {
      const viewName = view.getAttribute("data-page");
      if (viewName === route) {
        view.classList.add("active");
        view.style.display = "block";
      } else {
        view.classList.remove("active");
        view.style.display = "none";
      }
    });

    // Update active nav states
    document.querySelectorAll(".nav-link").forEach((link) => {
      const href = link.getAttribute("href") || "";
      if (href === `#${route}` || href === `#/${route}`) {
        link.classList.add("active");
      } else {
        link.classList.remove("active");
      }
    });

    // Close mobile menu if open
    const mobileMenu = document.getElementById("mobile-menu");
    if (mobileMenu && mobileMenu.classList.contains("open")) {
      mobileMenu.classList.remove("open");
    }

    // Scroll to top
    window.scrollTo({ top: 0, behavior: "smooth" });

    // Dispatch event for page-specific component lifecycle
    document.dispatchEvent(
      new CustomEvent("routeChanged", {
        detail: { route, params }
      })
    );
  },

  navigate(route, params = {}) {
    let hash = `#${route}`;
    const keys = Object.keys(params);
    if (keys.length > 0) {
      const qs = keys.map((k) => `${encodeURIComponent(k)}=${encodeURIComponent(params[k])}`).join("&");
      hash += `?${qs}`;
    }
    window.location.hash = hash;
  }
};

if (typeof window !== "undefined") {
  window.Router = Router;
}
