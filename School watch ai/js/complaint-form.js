/**
 * SchoolWatch AI - Multi-Step Complaint Submission Engine
 * Manages 4-step intake wizard, field validations, AI assist previews,
 * image uploads with preview & base64 storage, and submission confirmation.
 */

const ComplaintForm = {
  currentStep: 1,
  totalSteps: 4,
  formData: {
    state: "Uttar Pradesh",
    district: "",
    block: "",
    village: "",
    schoolId: "",
    schoolName: "",
    udise: "",
    category: "",
    categoryTitle: "",
    categoryTitleHi: "",
    description: "",
    dateObserved: "",
    priority: "Medium",
    evidenceImages: [],
    videoNote: "",
    lat: null,
    lng: null,
    isAnonymous: false,
    reporterName: "",
    reporterRole: "Citizen",
    reporterPhone: "",
    consent: false
  },

  init() {
    this.populateDistricts();
    this.setupEventListeners();
    this.setupCategoryCards();
    this.setupImageUpload();
    this.setupAIAssistant();
    this.setupGeolocation();

    // Listen for pre-fill requests (e.g. from School Search page)
    document.addEventListener("routeChanged", (e) => {
      if (e.detail.route === "report") {
        if (e.detail.params && e.detail.params.udise) {
          this.prefillSchoolByUdise(e.detail.params.udise);
        }
        if (e.detail.params && e.detail.params.category) {
          this.prefillCategory(e.detail.params.category);
        }
      }
    });
  },

  populateDistricts() {
    const districtSelect = document.getElementById("form-district");
    if (!districtSelect || !window.UP_DISTRICTS) return;

    districtSelect.innerHTML = `<option value="" data-i18n="form_district_placeholder">Select District...</option>`;
    window.UP_DISTRICTS.forEach((d) => {
      const opt = document.createElement("option");
      opt.value = d.name;
      opt.textContent = `${d.name} (${d.nameHi})`;
      opt.dataset.districtId = d.id;
      districtSelect.appendChild(opt);
    });

    districtSelect.addEventListener("change", (e) => {
      this.populateBlocks(e.target.value);
    });
  },

  populateBlocks(districtName) {
    const blockSelect = document.getElementById("form-block");
    if (!blockSelect) return;

    blockSelect.innerHTML = `<option value="" data-i18n="form_block_placeholder">Select Block...</option>`;
    if (!districtName) return;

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
  },

  prefillSchoolByUdise(udise) {
    const school = StorageManager.getSchoolByUdise(udise);
    if (!school) return;

    const districtSelect = document.getElementById("form-district");
    if (districtSelect) {
      districtSelect.value = school.district;
      this.populateBlocks(school.district);
    }

    setTimeout(() => {
      const blockSelect = document.getElementById("form-block");
      if (blockSelect) blockSelect.value = school.block;
    }, 50);

    const schoolNameInput = document.getElementById("form-school-name");
    const udiseInput = document.getElementById("form-udise");
    const villageInput = document.getElementById("form-village");

    if (schoolNameInput) schoolNameInput.value = school.name;
    if (udiseInput) udiseInput.value = school.udise;
    if (villageInput) villageInput.value = school.village;

    this.formData.schoolId = school.id;
    this.formData.schoolName = school.name;
    this.formData.udise = school.udise;
    this.formData.district = school.district;
    this.formData.block = school.block;
    this.formData.village = school.village;

    this.showToast(`Selected: ${school.name}`, "info");
  },

  prefillCategory(categoryId) {
    const cat = (window.COMPLAINT_CATEGORIES || []).find((c) => c.id === categoryId);
    if (cat) {
      this.formData.category = cat.id;
      this.formData.categoryTitle = cat.title;
      this.formData.categoryTitleHi = cat.titleHi;
      this.formData.priority = cat.defaultPriority || "Medium";

      document.querySelectorAll(".category-radio-card").forEach((card) => {
        if (card.dataset.categoryId === cat.id) {
          card.classList.add("selected");
          const radio = card.querySelector("input[type=radio]");
          if (radio) radio.checked = true;
        } else {
          card.classList.remove("selected");
        }
      });
    }
  },

  setupCategoryCards() {
    const container = document.getElementById("category-selector-container");
    if (!container || !window.COMPLAINT_CATEGORIES) return;

    container.innerHTML = "";
    window.COMPLAINT_CATEGORIES.forEach((cat) => {
      const card = document.createElement("div");
      card.className = "category-radio-card";
      card.dataset.categoryId = cat.id;

      card.innerHTML = `
        <div class="cat-card-header">
          <input type="radio" name="complaint_cat" id="cat_${cat.id}" value="${cat.id}">
          <label for="cat_${cat.id}" class="cat-card-label">
            <span class="cat-card-title">${cat.title}</span>
            <span class="cat-card-title-hi">${cat.titleHi}</span>
          </label>
        </div>
        <p class="cat-card-desc">${cat.description}</p>
        <div class="cat-card-footer">
          <span class="badge-dept">${cat.department.split("/")[0]}</span>
          <span class="badge-priority priority-${(cat.defaultPriority || "med").toLowerCase()}">${cat.defaultPriority || "Medium"}</span>
        </div>
      `;

      card.addEventListener("click", () => {
        document.querySelectorAll(".category-radio-card").forEach((c) => c.classList.remove("selected"));
        card.classList.add("selected");
        const radio = card.querySelector("input[type=radio]");
        if (radio) radio.checked = true;

        this.formData.category = cat.id;
        this.formData.categoryTitle = cat.title;
        this.formData.categoryTitleHi = cat.titleHi;
        this.formData.priority = cat.defaultPriority || "Medium";
      });

      container.appendChild(card);
    });
  },

  setupImageUpload() {
    const dropzone = document.getElementById("photo-dropzone");
    const fileInput = document.getElementById("form-photos");
    const previewGrid = document.getElementById("photo-preview-grid");

    if (!dropzone || !fileInput || !previewGrid) return;

    dropzone.addEventListener("click", () => fileInput.click());

    ["dragenter", "dragover"].forEach((eventName) => {
      dropzone.addEventListener(eventName, (e) => {
        e.preventDefault();
        dropzone.classList.add("dragover");
      });
    });

    ["dragleave", "drop"].forEach((eventName) => {
      dropzone.addEventListener(eventName, (e) => {
        e.preventDefault();
        dropzone.classList.remove("dragover");
      });
    });

    dropzone.addEventListener("drop", (e) => {
      const files = e.dataTransfer.files;
      this.handleFiles(files);
    });

    fileInput.addEventListener("change", (e) => {
      this.handleFiles(e.target.files);
    });
  },

  handleFiles(files) {
    if (!files || files.length === 0) return;
    const previewGrid = document.getElementById("photo-preview-grid");

    const maxPhotos = 4;
    const maxSizeBytes = 5 * 1024 * 1024; // 5MB

    for (let i = 0; i < files.length; i++) {
      if (this.formData.evidenceImages.length >= maxPhotos) {
        this.showToast(`Maximum ${maxPhotos} photos allowed.`, "warning");
        break;
      }

      const file = files[i];
      if (!file.type.match(/^image\/(png|jpeg|jpg|webp)$/i)) {
        this.showToast(`File "${file.name}" is not a supported image format.`, "error");
        continue;
      }

      if (file.size > maxSizeBytes) {
        this.showToast(`File "${file.name}" exceeds 5MB limit.`, "error");
        continue;
      }

      const reader = new FileReader();
      reader.onload = (e) => {
        const base64Url = e.target.result;
        const imgObj = {
          url: base64Url,
          name: file.name,
          sizeKb: Math.round(file.size / 1024),
          caption: "User uploaded photo"
        };

        this.formData.evidenceImages.push(imgObj);
        this.renderImagePreviews();

        // Trigger AI image scan demo preview
        this.simulateAIImageScan(file.name);
      };
      reader.readAsDataURL(file);
    }
  },

  renderImagePreviews() {
    const previewGrid = document.getElementById("photo-preview-grid");
    if (!previewGrid) return;

    previewGrid.innerHTML = "";
    this.formData.evidenceImages.forEach((img, idx) => {
      const item = document.createElement("div");
      item.className = "photo-preview-item";
      item.innerHTML = `
        <img src="${img.url}" alt="Evidence thumbnail ${idx + 1}" />
        <span class="preview-size-tag">${img.sizeKb} KB</span>
        <button type="button" class="btn-remove-photo" data-idx="${idx}" title="Remove photo">&times;</button>
      `;

      item.querySelector(".btn-remove-photo").addEventListener("click", (e) => {
        e.stopPropagation();
        this.formData.evidenceImages.splice(idx, 1);
        this.renderImagePreviews();
      });

      previewGrid.appendChild(item);
    });
  },

  simulateAIImageScan(filename) {
    const aiBox = document.getElementById("ai-image-scan-alert");
    if (!aiBox) return;

    aiBox.style.display = "block";
    aiBox.innerHTML = `
      <div class="ai-pill-badge">🤖 AI Photo Scanner (Suggestion)</div>
      <p class="ai-scan-text">
        Analyzing <strong>${filename}</strong>: Surface texture inspection indicates visible structural or facility wear. 
        <em class="text-muted">(AI suggestion only — human inspector review mandatory)</em>
      </p>
    `;
  },

  setupAIAssistant() {
    const descInput = document.getElementById("form-description");
    const aiCategoryPill = document.getElementById("ai-suggested-category");
    const aiPriorityPill = document.getElementById("ai-suggested-priority");
    const duplicateAlert = document.getElementById("duplicate-warning-box");

    if (!descInput) return;

    descInput.addEventListener("input", () => {
      const text = descInput.value.toLowerCase().trim();
      const countEl = document.getElementById("desc-char-count");
      if (countEl) countEl.textContent = `${descInput.value.length} characters`;

      if (text.length < 15) {
        if (aiCategoryPill) aiCategoryPill.textContent = "Type more details...";
        if (aiPriorityPill) aiPriorityPill.textContent = "Medium";
        if (duplicateAlert) duplicateAlert.style.display = "none";
        return;
      }

      // Keyword based AI classification heuristics
      let suggestedCat = null;
      let suggestedPriority = "Medium";
      let priorityReason = "Standard physical repair requirement.";

      if (text.match(/water|nal|handpump|pump|peeyjal|tank|leakage|paani|pipeline|motor/i)) {
        suggestedCat = "drinking-water";
        suggestedPriority = "High";
        priorityReason = "Affects daily hydration & child safety.";
      } else if (text.match(/toilet|shauchalay|washroom|urinal|drain|sewer|safai|bathroom/i)) {
        suggestedCat = "toilet-sanitation";
        suggestedPriority = "High";
        priorityReason = "Hygiene risk & sanitation concern.";
      } else if (text.match(/wall|crack|ceiling|chhat|roof|plaster|collapse|building|bhavan|girne/i)) {
        suggestedCat = "damaged-building";
        suggestedPriority = "Critical";
        priorityReason = "Structural hazard risking physical injury.";
      } else if (text.match(/electric|bijli|wire|shock|switch|fan|light|voltage|wiring/i)) {
        suggestedCat = "electricity-problems";
        suggestedPriority = "High";
        priorityReason = "Electrical hazard risk in classroom.";
      } else if (text.match(/bench|desk|furniture|chair|kursi|table|baithne|floor/i)) {
        suggestedCat = "furniture-benches";
        suggestedPriority = "Medium";
        priorityReason = "Ergonomic & classroom capacity limitation.";
      } else if (text.match(/food|meal|mdm|khana|rasoi|kitchen|lunch|bhojan|cook/i)) {
        suggestedCat = "mid-day-meal";
        suggestedPriority = "High";
        priorityReason = "Child nutritional health and food preparation issue.";
      } else if (text.match(/ground|khel|play|bushes|waterlog|grass|playground|pit/i)) {
        suggestedCat = "playground";
        suggestedPriority = "Low";
        priorityReason = "Outdoor recreation and grounds maintenance.";
      } else if (text.match(/book|library|pustak|kitab|reader/i)) {
        suggestedCat = "library-books";
        suggestedPriority = "Low";
        priorityReason = "Educational material availability.";
      }

      if (suggestedCat && aiCategoryPill) {
        const catObj = (window.COMPLAINT_CATEGORIES || []).find((c) => c.id === suggestedCat);
        if (catObj) {
          aiCategoryPill.innerHTML = `<strong>${catObj.title}</strong> <button type="button" class="btn-apply-ai" id="btn-apply-cat">Apply</button>`;
          const applyBtn = document.getElementById("btn-apply-cat");
          if (applyBtn) {
            applyBtn.onclick = () => this.prefillCategory(suggestedCat);
          }
        }
      }

      if (aiPriorityPill) {
        aiPriorityPill.innerHTML = `<strong>${suggestedPriority}</strong> — <small>${priorityReason}</small>`;
      }

      // Check duplicates against current school if chosen
      this.checkDuplicateComplaint(text);
    });

    // Hindi translation / enhance description assistant button
    const btnEnhance = document.getElementById("btn-ai-enhance-desc");
    if (btnEnhance) {
      btnEnhance.addEventListener("click", () => {
        const current = descInput.value.trim();
        if (!current) {
          this.showToast("Please write a few words first.", "warning");
          return;
        }

        descInput.value = `${current} (Note: Observed persistent defect affecting classroom routine. Urgent on-ground inspection requested under SSA norms.)`;
        this.showToast("AI Assistant enhanced problem description.", "info");
      });
    }
  },

  checkDuplicateComplaint(descText) {
    const duplicateAlert = document.getElementById("duplicate-warning-box");
    const udise = document.getElementById("form-udise")?.value.trim();

    if (!duplicateAlert || !udise) return;

    const complaints = StorageManager.getComplaints();
    const matches = complaints.filter((c) => c.udise === udise && c.status !== "resolved");

    if (matches.length > 0) {
      duplicateAlert.style.display = "block";
      duplicateAlert.innerHTML = `
        <div class="alert-icon">⚠️</div>
        <div class="alert-content">
          <strong>Notice: Active complaint already logged for this school</strong>
          <p>Ticket <strong>${matches[0].id}</strong> (${matches[0].categoryTitle}) is currently in status: <em>${matches[0].status.toUpperCase()}</em>. If your report concerns the exact same issue, it will be linked to avoid duplicate inspection visits.</p>
        </div>
      `;
    } else {
      duplicateAlert.style.display = "none";
    }
  },

  setupGeolocation() {
    const geoBtn = document.getElementById("btn-get-location");
    const locationStatus = document.getElementById("location-coords-display");

    if (!geoBtn || !locationStatus) return;

    geoBtn.addEventListener("click", () => {
      if (!navigator.geolocation) {
        this.showToast("Geolocation is not supported by your browser.", "warning");
        return;
      }

      geoBtn.disabled = true;
      geoBtn.textContent = "📍 Acquiring GPS Coordinates...";

      navigator.geolocation.getCurrentPosition(
        (pos) => {
          this.formData.lat = Number(pos.coords.latitude.toFixed(6));
          this.formData.lng = Number(pos.coords.longitude.toFixed(6));
          locationStatus.innerHTML = `
            <span class="geo-success">✓ GPS Locked: ${this.formData.lat}° N, ${this.formData.lng}° E</span>
            <small class="text-muted">(Accuracy: ±${Math.round(pos.coords.accuracy)}m)</small>
          `;
          geoBtn.disabled = false;
          geoBtn.textContent = "📍 Location Attached";
          this.showToast("GPS coordinates attached to complaint.", "success");
        },
        (err) => {
          console.warn("Geolocation error:", err);
          locationStatus.innerHTML = `<span class="geo-error">Could not access GPS. (Manual address input remains valid)</span>`;
          geoBtn.disabled = false;
          geoBtn.textContent = "📍 Try GPS Again";
        },
        { enableHighAccuracy: true, timeout: 10000, maximumAge: 30000 }
      );
    });
  },

  setupEventListeners() {
    // Stepper navigation buttons
    const btnNext = document.getElementById("btn-form-next");
    const btnPrev = document.getElementById("btn-form-prev");

    if (btnNext) {
      btnNext.addEventListener("click", () => this.nextStep());
    }
    if (btnPrev) {
      btnPrev.addEventListener("click", () => this.prevStep());
    }

    // Step direct tabs click
    document.querySelectorAll(".stepper-item").forEach((item) => {
      item.addEventListener("click", () => {
        const targetStep = parseInt(item.dataset.step, 10);
        if (targetStep < this.currentStep) {
          this.goToStep(targetStep);
        }
      });
    });

    // Anonymous toggle handler
    const anonCheckbox = document.getElementById("form-anon-checkbox");
    const reporterDetailsBox = document.getElementById("reporter-details-box");

    if (anonCheckbox && reporterDetailsBox) {
      anonCheckbox.addEventListener("change", (e) => {
        this.formData.isAnonymous = e.target.checked;
        if (e.target.checked) {
          reporterDetailsBox.style.opacity = "0.5";
          reporterDetailsBox.querySelectorAll("input, select").forEach((inp) => (inp.disabled = true));
        } else {
          reporterDetailsBox.style.opacity = "1";
          reporterDetailsBox.querySelectorAll("input, select").forEach((inp) => (inp.disabled = false));
        }
      });
    }

    // Form submit button
    const submitBtn = document.getElementById("btn-form-submit");
    if (submitBtn) {
      submitBtn.addEventListener("click", (e) => {
        e.preventDefault();
        this.submitComplaint();
      });
    }

    // Copy ID on confirmation screen
    const copyBtn = document.getElementById("btn-copy-complaint-id");
    if (copyBtn) {
      copyBtn.addEventListener("click", () => {
        const idText = document.getElementById("confirm-complaint-id")?.textContent || "";
        if (idText && navigator.clipboard) {
          navigator.clipboard.writeText(idText).then(() => {
            copyBtn.textContent = "✓ Copied to Clipboard!";
            copyBtn.classList.add("btn-copied");
            setTimeout(() => {
              copyBtn.textContent = "📋 Copy Complaint ID";
              copyBtn.classList.remove("btn-copied");
            }, 3000);
          });
        }
      });
    }

    // Track newly submitted complaint button
    const trackNowBtn = document.getElementById("btn-confirm-track-now");
    if (trackNowBtn) {
      trackNowBtn.addEventListener("click", () => {
        const idText = document.getElementById("confirm-complaint-id")?.textContent || "";
        if (idText) {
          Router.navigate("track", { id: idText });
        }
      });
    }

    // Submit another button
    const resetFormBtn = document.getElementById("btn-confirm-submit-another");
    if (resetFormBtn) {
      resetFormBtn.addEventListener("click", () => {
        this.resetForm();
      });
    }
  },

  validateStep(step) {
    if (step === 1) {
      const district = document.getElementById("form-district")?.value.trim();
      const block = document.getElementById("form-block")?.value.trim();
      const schoolName = document.getElementById("form-school-name")?.value.trim();
      const udise = document.getElementById("form-udise")?.value.trim();

      if (!district) {
        this.showToast("Please select a District.", "error");
        document.getElementById("form-district")?.focus();
        return false;
      }
      if (!block) {
        this.showToast("Please select a Block.", "error");
        document.getElementById("form-block")?.focus();
        return false;
      }
      if (!schoolName || schoolName.length < 3) {
        this.showToast("Please enter a valid School Name.", "error");
        document.getElementById("form-school-name")?.focus();
        return false;
      }
      if (!udise || udise.length !== 11 || !/^\d{11}$/.test(udise)) {
        this.showToast("Please enter an 11-digit numeric UDISE+ Code (e.g. 09070100101).", "error");
        document.getElementById("form-udise")?.focus();
        return false;
      }

      this.formData.district = district;
      this.formData.block = block;
      this.formData.village = document.getElementById("form-village")?.value.trim() || "";
      this.formData.schoolName = schoolName;
      this.formData.udise = udise;
      return true;
    }

    if (step === 2) {
      if (!this.formData.category) {
        this.showToast("Please choose a Complaint Category.", "error");
        return false;
      }

      const desc = document.getElementById("form-description")?.value.trim();
      if (!desc || desc.length < 20) {
        this.showToast("Problem description must be at least 20 characters long.", "error");
        document.getElementById("form-description")?.focus();
        return false;
      }

      this.formData.description = desc;
      this.formData.dateObserved = document.getElementById("form-date-observed")?.value || "";
      this.formData.videoNote = document.getElementById("form-video-note")?.value.trim() || "";
      return true;
    }

    if (step === 3) {
      const consentChecked = document.getElementById("form-consent-check")?.checked;
      if (!consentChecked) {
        this.showToast("You must check the consent statement to proceed.", "error");
        return false;
      }

      const isAnon = document.getElementById("form-anon-checkbox")?.checked;
      this.formData.isAnonymous = Boolean(isAnon);
      this.formData.consent = true;

      if (!isAnon) {
        const name = document.getElementById("form-reporter-name")?.value.trim();
        const role = document.getElementById("form-reporter-role")?.value;
        const phone = document.getElementById("form-reporter-phone")?.value.trim();

        if (phone && (!/^\d{10}$/.test(phone))) {
          this.showToast("Please enter a valid 10-digit mobile number.", "error");
          document.getElementById("form-reporter-phone")?.focus();
          return false;
        }

        this.formData.reporterName = name || "Concerned Citizen";
        this.formData.reporterRole = role || "Citizen";
        this.formData.reporterPhone = phone || "";
      } else {
        this.formData.reporterName = "Anonymous Citizen";
        this.formData.reporterRole = "Anonymous";
        this.formData.reporterPhone = "";
      }

      return true;
    }

    return true;
  },

  nextStep() {
    if (!this.validateStep(this.currentStep)) return;

    if (this.currentStep < this.totalSteps) {
      this.goToStep(this.currentStep + 1);
    }
  },

  prevStep() {
    if (this.currentStep > 1) {
      this.goToStep(this.currentStep - 1);
    }
  },

  goToStep(stepNumber) {
    this.currentStep = stepNumber;

    // Update step visibility
    document.querySelectorAll(".form-step-pane").forEach((pane) => {
      const step = parseInt(pane.dataset.step, 10);
      if (step === stepNumber) {
        pane.classList.add("active");
      } else {
        pane.classList.remove("active");
      }
    });

    // Update stepper header indicators
    document.querySelectorAll(".stepper-item").forEach((item) => {
      const s = parseInt(item.dataset.step, 10);
      if (s === stepNumber) {
        item.classList.add("active");
        item.classList.remove("completed");
      } else if (s < stepNumber) {
        item.classList.add("completed");
        item.classList.remove("active");
      } else {
        item.classList.remove("active", "completed");
      }
    });

    // Handle button visibility
    const btnPrev = document.getElementById("btn-form-prev");
    const btnNext = document.getElementById("btn-form-next");
    const btnSubmit = document.getElementById("btn-form-submit");

    if (btnPrev) btnPrev.style.display = stepNumber === 1 ? "none" : "inline-flex";
    if (btnNext) btnNext.style.display = stepNumber === this.totalSteps ? "none" : "inline-flex";
    if (btnSubmit) btnSubmit.style.display = stepNumber === this.totalSteps ? "inline-flex" : "none";

    // If step 4 (Review), render summary
    if (stepNumber === 4) {
      this.renderReviewSummary();
    }

    window.scrollTo({ top: 120, behavior: "smooth" });
  },

  renderReviewSummary() {
    const summaryBox = document.getElementById("review-summary-content");
    if (!summaryBox) return;

    const catObj = (window.COMPLAINT_CATEGORIES || []).find((c) => c.id === this.formData.category);

    summaryBox.innerHTML = `
      <div class="review-grid">
        <div class="review-card">
          <h4>🏫 School Information</h4>
          <p><strong>School:</strong> ${this.formData.schoolName}</p>
          <p><strong>UDISE+ Code:</strong> <code>${this.formData.udise}</code></p>
          <p><strong>Location:</strong> ${this.formData.village ? this.formData.village + ", " : ""}${this.formData.block}, ${this.formData.district}, UP</p>
          ${this.formData.lat ? `<p><strong>GPS:</strong> ${this.formData.lat}° N, ${this.formData.lng}° E</p>` : ""}
        </div>

        <div class="review-card">
          <h4>⚠️ Infrastructure Issue Details</h4>
          <p><strong>Category:</strong> ${catObj ? catObj.title : this.formData.category}</p>
          <p><strong>Suggested Priority:</strong> <span class="badge-priority priority-${this.formData.priority.toLowerCase()}">${this.formData.priority}</span></p>
          <p><strong>Assigned Dept:</strong> ${catObj ? catObj.department : "District Basic Education Office"}</p>
          <p><strong>Photos Attached:</strong> ${this.formData.evidenceImages.length} image(s)</p>
        </div>

        <div class="review-card review-card-full">
          <h4>📝 Problem Description</h4>
          <p class="review-desc-text">${this.escapeHtml(this.formData.description)}</p>
        </div>

        <div class="review-card review-card-full">
          <h4>👤 Complainant Privacy Status</h4>
          <p>${this.formData.isAnonymous ? "🔒 <strong>Anonymous Submission</strong> (No personal name or contact will be recorded or displayed)" : `<strong>Reporter:</strong> ${this.formData.reporterName} (${this.formData.reporterRole})`}</p>
        </div>
      </div>
    `;
  },

  submitComplaint() {
    const submitBtn = document.getElementById("btn-form-submit");
    if (submitBtn) {
      submitBtn.disabled = true;
      submitBtn.innerHTML = `⏳ Saving Complaint to Secure Registry...`;
    }

    setTimeout(() => {
      try {
        const catObj = (window.COMPLAINT_CATEGORIES || []).find((c) => c.id === this.formData.category);

        const recordToSave = {
          ...this.formData,
          categoryTitle: catObj ? catObj.title : this.formData.category,
          categoryTitleHi: catObj ? catObj.titleHi : "",
          departmentAssigned: catObj ? catObj.department : "District Basic Education Office"
        };

        const savedRecord = StorageManager.saveComplaint(recordToSave);

        // Hide form, show confirmation screen
        const formContainer = document.getElementById("complaint-wizard-container");
        const confirmScreen = document.getElementById("complaint-confirmation-screen");

        if (formContainer && confirmScreen) {
          formContainer.style.display = "none";
          confirmScreen.style.display = "block";

          const idDisplay = document.getElementById("confirm-complaint-id");
          if (idDisplay) idDisplay.textContent = savedRecord.id;

          const schoolDisplay = document.getElementById("confirm-school-name");
          if (schoolDisplay) schoolDisplay.textContent = savedRecord.schoolName;

          const catDisplay = document.getElementById("confirm-category");
          if (catDisplay) catDisplay.textContent = savedRecord.categoryTitle;

          const dateDisplay = document.getElementById("confirm-date");
          if (dateDisplay) dateDisplay.textContent = new Date().toLocaleDateString("en-IN");
        }

        this.showToast(`Complaint ${savedRecord.id} saved successfully!`, "success");
      } catch (err) {
        console.error("Submission failed:", err);
        this.showToast("Submission failed: " + err.message, "error");
        if (submitBtn) {
          submitBtn.disabled = false;
          submitBtn.textContent = "Submit Complaint";
        }
      }
    }, 600);
  },

  resetForm() {
    this.currentStep = 1;
    this.formData = {
      state: "Uttar Pradesh",
      district: "",
      block: "",
      village: "",
      schoolId: "",
      schoolName: "",
      udise: "",
      category: "",
      categoryTitle: "",
      categoryTitleHi: "",
      description: "",
      dateObserved: "",
      priority: "Medium",
      evidenceImages: [],
      videoNote: "",
      lat: null,
      lng: null,
      isAnonymous: false,
      reporterName: "",
      reporterRole: "Citizen",
      reporterPhone: "",
      consent: false
    };

    const wizardForm = document.getElementById("complaint-wizard-form");
    if (wizardForm) wizardForm.reset();

    const formContainer = document.getElementById("complaint-wizard-container");
    const confirmScreen = document.getElementById("complaint-confirmation-screen");

    if (formContainer && confirmScreen) {
      formContainer.style.display = "block";
      confirmScreen.style.display = "none";
    }

    this.renderImagePreviews();
    this.goToStep(1);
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
  },

  showToast(msg, type = "info") {
    if (window.App && window.App.showToast) {
      window.App.showToast(msg, type);
    } else {
      alert(msg);
    }
  }
};

if (typeof window !== "undefined") {
  window.ComplaintForm = ComplaintForm;
}
