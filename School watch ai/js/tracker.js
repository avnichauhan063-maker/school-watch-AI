/**
 * SchoolWatch AI - Complaint Tracking Engine
 * Visualizes 5-stage status timeline, officer remarks, evidence gallery,
 * and AI suggestion cards with quick sample lookup.
 */

const Tracker = {
  init() {
    this.setupEventListeners();
    this.setupSamplePills();

    // Listen for route changes to auto-track if ID is in params
    document.addEventListener("routeChanged", (e) => {
      if (e.detail.route === "track") {
        if (e.detail.params && e.detail.params.id) {
          const idInput = document.getElementById("track-search-input");
          if (idInput) idInput.value = e.detail.params.id;
          this.trackComplaint(e.detail.params.id);
        }
      }
    });
  },

  setupEventListeners() {
    const searchBtn = document.getElementById("btn-track-search");
    const searchInput = document.getElementById("track-search-input");

    if (searchBtn && searchInput) {
      searchBtn.addEventListener("click", () => {
        const id = searchInput.value.trim();
        if (id) {
          this.trackComplaint(id);
        } else {
          App.showToast("Please enter a valid Complaint ID.", "warning");
        }
      });

      searchInput.addEventListener("keydown", (e) => {
        if (e.key === "Enter") {
          e.preventDefault();
          const id = searchInput.value.trim();
          if (id) this.trackComplaint(id);
        }
      });
    }

    // Modal close button for photo lightbox
    const modalClose = document.getElementById("modal-lightbox-close");
    const modalLightbox = document.getElementById("modal-lightbox");
    if (modalClose && modalLightbox) {
      modalClose.addEventListener("click", () => {
        modalLightbox.style.display = "none";
      });
      modalLightbox.addEventListener("click", (e) => {
        if (e.target === modalLightbox) {
          modalLightbox.style.display = "none";
        }
      });
    }
  },

  setupSamplePills() {
    document.querySelectorAll(".sample-track-pill").forEach((pill) => {
      pill.addEventListener("click", () => {
        const id = pill.dataset.id;
        const searchInput = document.getElementById("track-search-input");
        if (searchInput) searchInput.value = id;
        this.trackComplaint(id);
      });
    });
  },

  trackComplaint(complaintId) {
    const container = document.getElementById("track-results-container");
    const emptyState = document.getElementById("track-empty-state");
    const notFoundState = document.getElementById("track-notfound-state");

    if (!container) return;

    const complaint = StorageManager.getComplaintById(complaintId);

    if (!complaint) {
      if (emptyState) emptyState.style.display = "none";
      if (container) container.style.display = "none";
      if (notFoundState) {
        notFoundState.style.display = "block";
        const searchedIdEl = document.getElementById("track-notfound-id");
        if (searchedIdEl) searchedIdEl.textContent = complaintId;
      }
      return;
    }

    if (emptyState) emptyState.style.display = "none";
    if (notFoundState) notFoundState.style.display = "none";
    container.style.display = "block";

    this.renderComplaintCard(complaint);
    this.renderTimeline(complaint);
    this.renderActionLogs(complaint);
    this.renderEvidence(complaint);

    // Scroll to results
    container.scrollIntoView({ behavior: "smooth", block: "start" });
  },

  renderComplaintCard(c) {
    const cardEl = document.getElementById("track-complaint-header-card");
    if (!cardEl) return;

    const isLangHi = I18N.currentLang === "hi";
    const statusText = this.formatStatus(c.status);
    const dateFormatted = new Date(c.createdAt).toLocaleDateString("en-IN", {
      day: "numeric",
      month: "short",
      year: "numeric"
    });

    cardEl.innerHTML = `
      <div class="track-header-top">
        <div>
          <span class="track-id-badge">ID: ${c.id}</span>
          <span class="badge-priority priority-${(c.priority || "med").toLowerCase()}">${c.priority} Urgency</span>
          <span class="badge-status status-${c.status}">${statusText}</span>
        </div>
        <div class="track-timestamp">
          <span>Submitted: <strong>${dateFormatted}</strong></span>
        </div>
      </div>

      <h2 class="track-school-title">${c.schoolName}</h2>
      <div class="track-meta-row">
        <span>📍 ${c.village ? c.village + ", " : ""}${c.block}, ${c.district}, UP</span>
        <span>• UDISE+: <strong>${c.udise}</strong></span>
        <span>• Category: <strong>${isLangHi && c.categoryTitleHi ? c.categoryTitleHi : c.categoryTitle}</strong></span>
        <span>• Reporter: <em>${c.isAnonymous ? "Anonymous Citizen" : c.reporterRole}</em></span>
      </div>

      <div class="track-desc-box">
        <strong>Problem Description:</strong>
        <p>${this.escapeHtml(c.description)}</p>
      </div>

      ${
        c.aiSuggestions
          ? `
        <div class="track-ai-box">
          <div class="track-ai-header">
            <span>🤖 AI Suggestion Assessment</span>
            <small class="text-muted">(Automated suggestion — human verification mandatory)</small>
          </div>
          <p class="track-ai-note">"${c.aiSuggestions.note || "Infrastructure classification confirmed."}"</p>
          <div class="track-ai-tags">
            <span>Confidence: ${(c.aiSuggestions.confidence * 100).toFixed(0)}%</span>
            <span>Assigned Dept: <strong>${c.departmentAssigned || "District Basic Education Office"}</strong></span>
          </div>
        </div>
      `
          : ""
      }
    `;
  },

  renderTimeline(c) {
    const timelineEl = document.getElementById("track-timeline-flow");
    if (!timelineEl) return;

    const stages = [
      { key: "submitted", label: "Submitted", desc: "Citizen report logged on portal" },
      { key: "under-verification", label: "Under Verification", desc: "Assigned to Block Education Officer (BEO)" },
      { key: "forwarded", label: "Forwarded", desc: "Sent to departmental execution wing" },
      { key: "action-in-progress", label: "Action In Progress", desc: "Repairs & procurement underway" },
      { key: "resolved", label: "Resolved", desc: "Physical inspection completed & signed" }
    ];

    if (c.status === "rejected") {
      timelineEl.innerHTML = `
        <div class="timeline-rejected-card">
          <div class="rejected-badge">❌ REJECTED / CONSOLIDATED</div>
          <p><strong>Official Reason:</strong> ${c.rejectionReason || "Report could not be verified on ground or is a duplicate of an active work order."}</p>
          <p><small class="text-muted">Decision logged by: ${c.verifiedBy || "District Education Office"}</small></p>
        </div>
      `;
      return;
    }

    const currentIdx = stages.findIndex((s) => s.key === c.status);
    const activeIndex = currentIdx >= 0 ? currentIdx : 0;

    let html = `<div class="timeline-steps-wrapper">`;

    stages.forEach((stage, idx) => {
      let stateClass = "pending";
      if (idx < activeIndex) stateClass = "completed";
      else if (idx === activeIndex) stateClass = "current";

      html += `
        <div class="timeline-step-node ${stateClass}">
          <div class="node-circle">
            ${idx < activeIndex ? "✓" : idx + 1}
          </div>
          <div class="node-content">
            <h5 class="node-title">${stage.label}</h5>
            <p class="node-desc">${stage.desc}</p>
          </div>
        </div>
      `;
    });

    html += `</div>`;
    timelineEl.innerHTML = html;
  },

  renderActionLogs(c) {
    const logContainer = document.getElementById("track-action-logs-list");
    if (!logContainer) return;

    const logs = c.actionLogs || [];
    if (logs.length === 0) {
      logContainer.innerHTML = `<p class="text-muted">No public action logs added yet.</p>`;
      return;
    }

    let html = `<div class="logs-table-wrapper"><table class="logs-table">
      <thead>
        <tr>
          <th>Date & Time</th>
          <th>Milestone Step</th>
          <th>Officer / Authority</th>
          <th>Official Remarks & Action Taken</th>
        </tr>
      </thead>
      <tbody>
    `;

    logs.forEach((log) => {
      html += `
        <tr>
          <td><span class="log-date">${log.date}</span></td>
          <td><span class="badge-step step-${(log.step || "").toLowerCase().replace(/\s+/g, "-")}">${log.step}</span></td>
          <td><strong>${log.officer || "District Admin"}</strong></td>
          <td>${this.escapeHtml(log.remarks)}</td>
        </tr>
      `;
    });

    html += `</tbody></table></div>`;
    logContainer.innerHTML = html;
  },

  renderEvidence(c) {
    const evidenceSection = document.getElementById("track-evidence-section");
    const grid = document.getElementById("track-evidence-grid");
    if (!evidenceSection || !grid) return;

    const images = c.evidenceImages || [];
    if (images.length === 0) {
      evidenceSection.style.display = "none";
      return;
    }

    evidenceSection.style.display = "block";
    grid.innerHTML = "";

    images.forEach((img, idx) => {
      const card = document.createElement("div");
      card.className = "evidence-photo-card";
      card.innerHTML = `
        <div class="evidence-img-wrap">
          <img src="${img.url}" alt="${img.caption || "School photo evidence"}" loading="lazy" />
          <span class="zoom-badge">🔍 Click to enlarge</span>
        </div>
        <p class="evidence-caption">${img.caption || `Uploaded Evidence #${idx + 1}`}</p>
      `;

      card.addEventListener("click", () => {
        this.openLightbox(img.url, img.caption || `Evidence #${idx + 1}`);
      });

      grid.appendChild(card);
    });
  },

  openLightbox(url, caption) {
    const modal = document.getElementById("modal-lightbox");
    const imgEl = document.getElementById("lightbox-img");
    const captionEl = document.getElementById("lightbox-caption");

    if (modal && imgEl) {
      imgEl.src = url;
      if (captionEl) captionEl.textContent = caption;
      modal.style.display = "flex";
    }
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
  window.Tracker = Tracker;
}
