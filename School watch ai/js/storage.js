/**
 * SchoolWatch AI - Storage & Repository Layer
 * Manages local persistence for complaints, schools, and statistics.
 * Acts as the prototype database before Phase 3 Firebase Firestore integration.
 */

const STORAGE_KEYS = {
  COMPLAINTS: "schoolwatch_complaints",
  SCHOOLS: "schoolwatch_schools",
  INITIALIZED: "schoolwatch_initialized_v1"
};

const StorageManager = {
  init() {
    if (!localStorage.getItem(STORAGE_KEYS.INITIALIZED)) {
      this.resetToSeedData();
    }
  },

  resetToSeedData() {
    try {
      localStorage.setItem(STORAGE_KEYS.COMPLAINTS, JSON.stringify(window.SEED_COMPLAINTS || []));
      localStorage.setItem(STORAGE_KEYS.SCHOOLS, JSON.stringify(window.SAMPLE_SCHOOLS || []));
      localStorage.setItem(STORAGE_KEYS.INITIALIZED, "true");
      console.log("[StorageManager] Initialized with seed data.");
    } catch (e) {
      console.error("[StorageManager] Error initializing storage:", e);
    }
  },

  getComplaints() {
    try {
      const data = localStorage.getItem(STORAGE_KEYS.COMPLAINTS);
      return data ? JSON.parse(data) : [];
    } catch (e) {
      console.error("[StorageManager] Error reading complaints:", e);
      return window.SEED_COMPLAINTS || [];
    }
  },

  getComplaintById(id) {
    if (!id) return null;
    const cleanId = id.trim().toUpperCase();
    const complaints = this.getComplaints();
    return complaints.find((c) => c.id.toUpperCase() === cleanId) || null;
  },

  generateUniqueComplaintId() {
    const existing = this.getComplaints();
    const existingIds = new Set(existing.map((c) => c.id.toUpperCase()));
    let newId = "";
    let attempts = 0;

    while (attempts < 100) {
      const randomSixDigits = Math.floor(100000 + Math.random() * 900000);
      newId = `UP-2026-${randomSixDigits}`;
      if (!existingIds.has(newId)) {
        break;
      }
      attempts++;
    }
    return newId;
  },

  saveComplaint(complaintData) {
    try {
      const complaints = this.getComplaints();
      const newId = this.generateUniqueComplaintId();
      const trackingToken = "SW-TOK-" + Math.floor(1000 + Math.random() * 9000);

      const timestamp = new Date().toISOString();
      const formattedDate = new Date().toLocaleString("en-IN", {
        timeZone: "Asia/Kolkata",
        year: "numeric",
        month: "2-digit",
        day: "2-digit",
        hour: "2-digit",
        minute: "2-digit"
      });

      const newRecord = {
        id: newId,
        trackingToken: trackingToken,
        schoolId: complaintData.schoolId || "custom-" + Date.now(),
        schoolName: complaintData.schoolName,
        udise: complaintData.udise,
        state: complaintData.state || "Uttar Pradesh",
        district: complaintData.district,
        block: complaintData.block,
        village: complaintData.village || "",
        category: complaintData.category,
        categoryTitle: complaintData.categoryTitle || complaintData.category,
        categoryTitleHi: complaintData.categoryTitleHi || "",
        priority: complaintData.priority || "Medium",
        description: complaintData.description,
        dateObserved: complaintData.dateObserved || timestamp.split("T")[0],
        createdAt: timestamp,
        updatedAt: timestamp,
        status: "submitted", // initial status
        verificationStatus: "Pending Field Verification",
        verifiedBy: "Awaiting assignment to Block Education Officer (BEO)",
        isAnonymous: Boolean(complaintData.isAnonymous),
        reporterRole: complaintData.reporterRole || "Concerned Citizen",
        reporterName: complaintData.isAnonymous ? "Anonymous Complainant" : (complaintData.reporterName || "Concerned Citizen"),
        reporterPhone: complaintData.isAnonymous ? "" : (complaintData.reporterPhone || ""),
        evidenceImages: complaintData.evidenceImages || [],
        aiSuggestions: complaintData.aiSuggestions || {
          category: complaintData.categoryTitle || complaintData.category,
          urgency: complaintData.priority || "Medium",
          confidence: 0.85,
          note: "Initial algorithmic classification. Awaiting official field verification by Block Education Officer."
        },
        departmentAssigned: complaintData.departmentAssigned || "District Basic Education Office",
        actionLogs: [
          {
            step: "SUBMITTED",
            date: formattedDate,
            officer: "System Auto-Intake",
            remarks: "Public complaint registered successfully. Tracking credentials issued to citizen."
          }
        ]
      };

      // Add to beginning of array
      complaints.unshift(newRecord);
      localStorage.setItem(STORAGE_KEYS.COMPLAINTS, JSON.stringify(complaints));

      // Update school complaint counter if matching
      this.incrementSchoolComplaintCount(complaintData.udise);

      return newRecord;
    } catch (e) {
      console.error("[StorageManager] Error saving complaint:", e);
      throw new Error("Unable to save complaint to local repository: " + e.message);
    }
  },

  getSchools() {
    try {
      const data = localStorage.getItem(STORAGE_KEYS.SCHOOLS);
      return data ? JSON.parse(data) : (window.SAMPLE_SCHOOLS || []);
    } catch (e) {
      console.error("[StorageManager] Error reading schools:", e);
      return window.SAMPLE_SCHOOLS || [];
    }
  },

  getSchoolByUdise(udise) {
    if (!udise) return null;
    const cleanUdise = udise.trim();
    const schools = this.getSchools();
    return schools.find((s) => s.udise === cleanUdise) || null;
  },

  incrementSchoolComplaintCount(udise) {
    if (!udise) return;
    try {
      const schools = this.getSchools();
      const school = schools.find((s) => s.udise === udise.trim());
      if (school) {
        school.totalComplaints = (school.totalComplaints || 0) + 1;
        localStorage.setItem(STORAGE_KEYS.SCHOOLS, JSON.stringify(schools));
      }
    } catch (e) {
      console.warn("[StorageManager] Could not update school stats:", e);
    }
  },

  getStatistics() {
    const complaints = this.getComplaints();
    const schools = this.getSchools();

    let verifiedCount = 0;
    let resolvedCount = 0;
    let pendingCount = 0;
    let rejectedCount = 0;

    const categoryCounts = {};
    const districtCounts = {};

    complaints.forEach((c) => {
      // Status counts
      if (c.status === "resolved") {
        resolvedCount++;
      } else if (c.status === "rejected") {
        rejectedCount++;
      } else {
        pendingCount++;
      }

      if (c.verificationStatus && c.verificationStatus.toLowerCase().includes("verified")) {
        verifiedCount++;
      }

      // Category breakdown
      const cat = c.category || "other";
      categoryCounts[cat] = (categoryCounts[cat] || 0) + 1;

      // District breakdown
      const dist = c.district || "Other";
      if (!districtCounts[dist]) {
        districtCounts[dist] = { total: 0, resolved: 0, pending: 0 };
      }
      districtCounts[dist].total++;
      if (c.status === "resolved") {
        districtCounts[dist].resolved++;
      } else {
        districtCounts[dist].pending++;
      }
    });

    const uniqueDistricts = new Set(complaints.map((c) => c.district).filter(Boolean));
    const uniqueSchools = new Set(complaints.map((c) => c.udise || c.schoolName).filter(Boolean));

    return {
      total: complaints.length,
      verified: verifiedCount,
      resolved: resolvedCount,
      pending: pendingCount,
      rejected: rejectedCount,
      resolutionRate: complaints.length ? Math.round((resolvedCount / complaints.length) * 100) : 0,
      schoolsCount: Math.max(schools.length, uniqueSchools.size),
      districtsCount: Math.max(window.UP_DISTRICTS ? window.UP_DISTRICTS.length : 10, uniqueDistricts.size),
      categoryCounts,
      districtCounts
    };
  }
};

// Auto-initialize when loaded
StorageManager.init();

if (typeof window !== "undefined") {
  window.StorageManager = StorageManager;
}
