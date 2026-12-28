# SchoolWatch AI — Civic Technology Platform
### *"Every School Deserves Better."*

An AI-powered public school monitoring, infrastructure defect reporting, and civic transparency platform designed for Uttar Pradesh and scalable nationwide across India.

---

## 🏛️ Project Vision & Purpose

SchoolWatch AI allows **any citizen** — students, parents, teachers, local residents, or social workers — to report physical infrastructure and facility problems in government schools without requiring account creation or institutional affiliation.

Reports are tracked through a 5-stage milestone progression, assisted by supervised AI diagnostics, and visualized on open transparency dashboards.

---

## 📁 Complete Project Folder Structure

```
SchoolWatch-AI/
├── index.html                   # Production-grade Single Page Web App (All 6 views)
├── css/
│   ├── main.css                 # Design system (Navy/Green palette, typography, hero, cards, badges)
│   ├── components.css           # 4-step wizard, tracking timeline, school cards, SVG charts, modals
│   └── responsive.css           # Mobile-first breakpoints, touch targets, hamburger drawer
├── js/
│   ├── data.js                  # Uttar Pradesh geographic data (Districts, Blocks, UDISE+ Schools, Seed Complaints)
│   ├── i18n.js                  # Bilingual English & Hindi translation dictionary and reactive switcher
│   ├── storage.js               # Local storage persistence layer, unique ID generator, statistics calculator
│   ├── router.js                # Client-side hash router (#home, #about, #report, #schools, #track, #dashboard)
│   ├── complaint-form.js        # Multi-step intake wizard, validation, photo handling, AI keyword assistant
│   ├── tracker.js               # 5-stage status timeline, officer remarks log, photographic lightbox
│   ├── school-search.js         # School directory search by Name or UDISE+, district/block filter, pre-fill link
│   ├── dashboard.js             # Public transparency metrics, pure SVG charts, table filter, CSV export
│   └── app.js                   # Application bootstrap, live homepage feed, quick track, toasts
├── backend/                     # Structured FastAPI backend scaffold ready for Phase 4
│   ├── main.py                  # FastAPI REST API endpoints
│   ├── config.py                # Environment & CORS configuration
│   ├── requirements.txt         # Python dependencies
│   ├── README.md                # Backend architecture documentation
│   └── models/
│       └── schemas.py           # Pydantic schemas for complaints, AI requests, responses
└── README.md                    # Platform documentation, testing guide, and phase status
```

---

## 🚀 How to Run the Project Locally

No complicated build systems, npm installs, or node dependencies are required for Phase 1 & Phase 2.

### Option 1: Direct Browser Launch
Simply double-click or open `index.html` in any modern web browser (Google Chrome, Mozilla Firefox, Microsoft Edge, Safari):
```
file:///c:/Users/shris/OneDrive/Desktop/index.html/index.html
```

### Option 2: Using Python's Built-in HTTP Server (Recommended)
Open PowerShell or Terminal in this folder and run:
```bash
python -m http.server 8000
```
Then navigate to:
```
http://localhost:8000/index.html
```

---

## 🎯 Phase 1 & Phase 2 Feature Status

### ✅ Functional Features (Fully Interactive Now)

1. **Client-Side Hash Router (`#home`, `#about`, `#report`, `#schools`, `#track`, `#dashboard`)**:
   - Deep-linking support (e.g. `#track?id=UP-2026-104921`, `#report?udise=09070100101`).
   - Browser back/forward navigation history.
   - Smooth scroll-to-top on page change.

2. **Bilingual Language Switcher (English & हिन्दी)**:
   - Instant real-time toggle between English and Hindi across all navigation labels, hero text, buttons, forms, 10 complaint categories, and tracking stages.
   - Saves language choice in `localStorage`.

3. **Multi-Step Complaint Submission Wizard (4 Steps)**:
   - **Step 1 (Select School)**: Dynamic district selection (Meerut, Lucknow, Kanpur, Varanasi, etc.), dynamic block dropdown, school name, and 11-digit UDISE+ validation.
   - **Step 2 (Issue Details)**: 10 distinct categories with descriptions, problem description textarea with character counter (min 20 chars), date picker, GPS geolocation coordinates acquisition button.
   - **Step 3 (Reporter Details)**: "Submit Anonymously" toggle (protects students & teachers), name, relation/role, 10-digit mobile number, mandatory consent statement, and legal warning against reporting corruption/teacher misconduct here.
   - **Step 4 (Review & Submit)**: Complete review summary card before final submission.

4. **Multi-File Photographic Evidence Upload**:
   - Drag & drop or file picker.
   - Image format validation (`.jpg, .png, .jpeg, .webp`) and 5MB per-file limit.
   - Live thumbnail previews with file size badge and individual delete buttons.
   - Base64 data URL conversion for instant local preview and persistence.

5. **Unique Complaint ID Generation**:
   - Generates non-duplicating 11-character identifiers in official format `UP-2026-XXXXXX` (e.g. `UP-2026-481923`).
   - Saves record immediately into `localStorage` repository.

6. **Submission Confirmation Screen**:
   - Success animation with unique Complaint ID display.
   - Working **"📋 Copy Complaint ID"** button with clipboard write and toast feedback.
   - Quick button to **"Track This Complaint Now"** immediately switching to the tracker view.

7. **Complaint Tracking Engine**:
   - Input lookup by Complaint ID with instant validation.
   - 4 clickable quick demo records: `UP-2026-104921`, `UP-2026-218402`, `UP-2026-391048`, `UP-2026-883109`.
   - **5-Stage Visual Progression Timeline**:
     `SUBMITTED` &rarr; `UNDER VERIFICATION` &rarr; `FORWARDED` &rarr; `ACTION IN PROGRESS` &rarr; `RESOLVED`.
   - Supports `REJECTED` status with mandatory official reason (e.g., ticket UP-2026-883109).
   - Official Officer Action Logs & Remarks chronological audit table.
   - Attached photo evidence gallery with interactive click-to-enlarge Lightbox modal.

8. **School Search & Directory Engine**:
   - Real-time search by school name or UDISE+ code.
   - District and block filter dropdowns.
   - Facility status badges (Water, Toilet, Building).
   - "Report Problem for this School" button that pre-fills the complaint form and navigates directly to `#report`.

9. **Public Transparency & Analytics Dashboard**:
   - Real-time calculated counters: Total Complaints, Verified Issues, Resolved On-Ground, Active in Pipeline, and Resolution Rate %.
   - Pure SVG visual charts:
     - Complaints by Category horizontal bar chart.
     - District Resolution Performance comparison grid.
   - Filterable public complaints table (filter by District, Category, Status).
   - **Export to CSV**: Generates and downloads a clean, RFC 4180 compliant CSV file (`schoolwatch_public_complaints.csv`) containing safe, non-sensitive public data.

10. **Toast Notification System**:
    - Floating, non-blocking toast alerts for copy events, validation notices, and language switching.

---

### 🟡 Demo / Simulated Features (Clearly Labeled as Demo Mode)

1. **Local Storage Database (Prototype Phase)**:
   - Data persists locally in the browser's `localStorage` rather than Firebase Cloud Firestore.
   - Banner prominently warns: *"DEMO MODE — This prototype is not an official government complaint portal. Submissions are stored locally for demonstration and are not forwarded to government departments."*
2. **AI Assistive Modules (Client-Side Heuristic Simulation)**:
   - AI category suggestion, urgency classification, and image scanning run client-side heuristics.
   - Every AI result is strictly labeled **"AI Suggestion (Human verification mandatory)"**.
   - FastAPI backend endpoints in `backend/` are prepared for real Gemini / Vision AI integration in Phase 4.
3. **UDISE+ School Records**:
   - Displays 10 sample Uttar Pradesh schools with realistic 11-digit UDISE+ codes and facility records.

---

## 🔒 Security & Privacy Measures Enforced in Phase 1 & 2

- **No Student Faces**: Explicit warning and validation against uploading photos of children's faces.
- **Data Minimization**: Public tables and CSV exports completely exclude complainant names, telephone numbers, and private credentials.
- **Anonymous Reporting**: Built-in toggle to protect students, teachers, and vulnerable whistleblowers.
- **Misconduct Redirection**: Clear legal advisory notice informing citizens that teacher misconduct or corruption allegations must be directed to official vigilance helplines (1064 / 1076).
- **No Client API Keys**: Zero private keys or credentials stored in frontend JavaScript.

---

## 🧪 Testing Checklist Completed

- [x] All 6 navigation links switch views cleanly without page reloads.
- [x] Language switcher updates all text between English and हिन्दी.
- [x] Hero quick tracking input navigates directly to tracking view.
- [x] Stepper form enforces validation on district, block, school name, 11-digit UDISE+, category, and min 20-character description.
- [x] Photo upload accepts valid images and rejects files exceeding 5MB.
- [x] Complaint submission generates `UP-2026-XXXXXX`, saves to localStorage, and updates live counters.
- [x] Copy Complaint ID button successfully copies ID to clipboard.
- [x] Complaint tracker displays accurate 5-stage timeline and remarks for newly submitted and seed tickets.
- [x] Photo lightbox modal opens and closes smoothly.
- [x] School search filters schools by name and district, and "Report Issue" pre-fills the form.
- [x] Dashboard CSV export button downloads a valid `.csv` file.
- [x] Mobile drawer toggles and formats cleanly on smaller viewports.

---

## 📋 Ready for Phase 3 Approval

With Phase 1 (Frontend, Design System, Navigation, Homepage, School Search, Dashboard UI) and Phase 2 (Complaint Submission Wizard, Validation, Unique ID Generation, Photo Uploader, and Tracking Engine) completed and tested, the project is ready for **Phase 3: Firebase Firestore, Authentication, Storage, and Security Rules**.
