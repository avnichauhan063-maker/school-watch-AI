/**
 * SchoolWatch AI - Internationalization (i18n) Module
 * Complete English & Hindi bilingual translation dictionary & switcher.
 */

const I18N = {
  currentLang: "en",

  translations: {
    en: {
      // General & Header
      brand_name: "SchoolWatch AI",
      brand_tagline: "Every School Deserves Better.",
      state_pilot: "Uttar Pradesh Pilot",
      demo_banner_title: "DEMO PROTOTYPE",
      demo_banner_text: "DEMO MODE — This prototype is not an official government complaint portal. Submissions are stored locally for demonstration and are not forwarded to government departments.",
      demo_banner_dismiss: "Understood",

      // Navigation
      nav_home: "Home",
      nav_about: "About",
      nav_report: "Report Problem",
      nav_schools: "Find School",
      nav_track: "Track Complaint",
      nav_dashboard: "Public Dashboard",
      nav_login: "Officer Login",
      nav_language_toggle: "हिन्दी",

      // Hero
      hero_badge: "Citizen-Powered Public School Monitoring",
      hero_title: "Every School Deserves Better.",
      hero_subtitle: "Your voice can improve government schools. Report infrastructure problems, track official action in real-time, and help create safer, dignified educational environments across Uttar Pradesh.",
      hero_cta_report: "Report a Problem",
      hero_cta_track: "Track Complaint",
      hero_quick_search_placeholder: "Enter Complaint ID (e.g. UP-2026-104921)...",
      hero_quick_search_btn: "Track",

      // Stats
      stat_total: "Total Complaints",
      stat_verified: "Verified Issues",
      stat_resolved: "Resolved On-Ground",
      stat_pending: "Active in Pipeline",
      stat_schools: "Schools Covered",
      stat_districts: "Districts Monitored",
      stat_demo_label: "Demo Data",

      // How it works
      hiw_title: "How SchoolWatch AI Works",
      hiw_subtitle: "Four transparent steps from public reporting to ground-level resolution",
      hiw_step1_title: "1. Report the Issue",
      hiw_step1_desc: "Any student, parent, or citizen can report infrastructure defects without creating an account.",
      hiw_step2_title: "2. AI Intake & Priority",
      hiw_step2_desc: "AI classifies the issue, tags urgency, and detects duplicates. All outputs are verified by humans.",
      hiw_step3_title: "3. Official Inspection",
      hiw_step3_desc: "District Education Officers (BSA/BEO) inspect on-site and assign work to departments (PWD/Jal Nigam).",
      hiw_step4_title: "4. Action & Public Proof",
      hiw_step4_desc: "Repairs are carried out and resolution remarks with photo evidence are published openly.",

      // Categories
      cat_title: "Infrastructure Complaint Categories",
      cat_subtitle: "Covering 10 vital parameters of school dignity and child safety",
      cat_view_all: "View all categories",
      cat_report_btn: "Report in this Category",

      // Recent Complaints
      recent_title: "Recently Reported School Issues",
      recent_subtitle: "Real-time intake stream with live verification and workflow progress",
      recent_view_full: "View Full Transparency Feed",

      // Features
      feat_title: "Designed for Public Accountability",
      feat_subtitle: "State-of-the-art civic technology ensuring no student's right to safe facilities is ignored",
      feat_1_title: "Open to Every Citizen",
      feat_1_desc: "No password, login, or institutional connection required. Report any government school anywhere in UP.",
      feat_2_title: "Assistive AI Intelligence",
      feat_2_desc: "Computer vision and NLP assist in urgency triage and category tagging under strict human supervision.",
      feat_3_title: "Tamper-Proof Tracking",
      feat_3_desc: "Every complaint gets a permanent unique ID (UP-2026-XXXXXX) with timestamped milestone audits.",
      feat_4_title: "Child & Privacy Protection",
      feat_4_desc: "Zero public display of student faces or reporter personal numbers. Clean public safety standards.",
      feat_5_title: "District Accountability",
      feat_5_desc: "Granular metrics by District, Block, and Department highlighting prompt actions and backlogs.",
      feat_6_title: "Public Transparency Data",
      feat_6_desc: "Freely accessible public dashboards with CSV downloads promoting civic engagement and RTI openness.",

      // CTA Strip
      cta_banner_title: "Notice an Unsafe or Damaged School in Your Area?",
      cta_banner_subtitle: "It takes less than 3 minutes to submit a report and trigger civic action.",
      cta_banner_btn: "File a Public Report Now",

      // Report Form Steps
      report_page_title: "Report a School Infrastructure Problem",
      report_page_subtitle: "Submit verifiable infrastructure issues for any government school in Uttar Pradesh. No account required.",
      step1_tab: "1. Select School",
      step2_tab: "2. Issue Details",
      step3_tab: "3. Reporter Info",
      step4_tab: "4. Review & Submit",

      form_state_label: "State",
      form_district_label: "District",
      form_district_placeholder: "Select District...",
      form_block_label: "Block / Tehsil",
      form_block_placeholder: "Select Block...",
      form_village_label: "Village / Town / Ward",
      form_village_placeholder: "e.g. Daurala Rural, Ward 12",
      form_school_search_label: "Select School or Search UDISE+",
      form_school_search_placeholder: "Type school name or 11-digit UDISE+ code...",
      form_school_name_label: "School Name",
      form_school_name_placeholder: "e.g. Primary School Daurala No. 1",
      form_udise_label: "UDISE+ Code (11 digits)",
      form_udise_placeholder: "e.g. 09070100101",
      form_udise_hint: "Standard 11-digit Unified District Information System for Education code.",

      form_category_label: "Complaint Category",
      form_category_placeholder: "Choose appropriate category...",
      form_description_label: "Detailed Problem Description",
      form_description_placeholder: "Describe the infrastructure defect clearly (e.g. since when is it broken, how many students are affected, safety risks)...",
      form_description_min: "Minimum 20 characters required.",
      form_date_label: "Date Observed (optional)",
      form_photo_label: "Upload Photographic Evidence",
      form_photo_drag: "Drag & drop photos here or click to browse",
      form_photo_rules: "PNG, JPG, WEBP up to 5MB each (Max 4 photos). Note: Do NOT upload faces of children.",
      form_location_btn: "📍 Get Current GPS Location",
      form_location_hint: "GPS coordinates help field verification officers locate rural school buildings accurately.",

      form_ai_helper_title: "AI Intake Assistant (Suggestion Only)",
      form_ai_helper_desc: "Type your description above. AI will suggest the best category and urgency tier.",
      form_ai_suggest_cat: "Suggested Category:",
      form_ai_suggest_priority: "Suggested Urgency:",

      form_anon_title: "Anonymous Reporting",
      form_anon_checkbox: "Submit this complaint anonymously (Recommended for students & teachers)",
      form_anon_note: "Your identity and contact details will not be stored or displayed anywhere.",
      form_name_label: "Your Full Name (optional)",
      form_name_placeholder: "e.g. Ramesh Chandra",
      form_role_label: "Your Relation / Role",
      form_role_placeholder: "Select role...",
      form_role_student: "Student",
      form_role_parent: "Parent / Guardian",
      form_role_teacher: "Teacher / Staff",
      form_role_citizen: "Local Citizen / Neighbor",
      form_role_social: "Social Worker / NGO Member",
      form_role_other: "Other Concerned Person",
      form_phone_label: "Mobile Number (for SMS & tracking updates)",
      form_phone_placeholder: "10-digit mobile number",
      form_consent_checkbox: "I confirm that this report describes genuine infrastructure defects observed in good faith. I understand this portal is strictly for physical facilities.",
      form_misconduct_warning: "IMPORTANT LEGAL NOTICE: Serious allegations involving teacher misconduct, financial corruption, or harassment must NOT be reported here. Please contact official vigilance helplines (1064 / 1076) directly.",

      btn_next: "Continue",
      btn_prev: "Back",
      btn_submit: "Submit Complaint",
      btn_submitting: "Submitting...",

      // Tracking Page
      track_title: "Track Complaint Status",
      track_subtitle: "Enter your unique 11-character Complaint ID to inspect live verification and ground actions",
      track_input_label: "Complaint ID",
      track_input_placeholder: "e.g. UP-2026-104921",
      track_submit_btn: "Search Status",
      track_sample_hint: "Quick Demo Records:",
      track_status_timeline: "Milestone Progression Timeline",
      track_action_log_title: "Public Officer Action Logs & Remarks",
      track_evidence_title: "Attached Photographic Evidence",
      track_ai_box_title: "AI Intake Assessment (Suggestion)",

      // Status Labels
      status_submitted: "SUBMITTED",
      status_under_verification: "UNDER VERIFICATION",
      status_forwarded: "FORWARDED",
      status_action_in_progress: "ACTION IN PROGRESS",
      status_resolved: "RESOLVED",
      status_rejected: "REJECTED",

      // School Search Page
      school_search_title: "Find a Government School in Uttar Pradesh",
      school_search_subtitle: "Search across sample schools, inspect reported infrastructure status, or file a direct complaint",
      school_filter_search_placeholder: "Search by School Name or UDISE+ Code...",
      school_filter_district: "All Districts",
      school_filter_block: "All Blocks",
      school_results_count: "Showing schools in database",
      school_card_report_btn: "Report Problem for this School",
      school_card_history_btn: "View Issues",

      // Public Dashboard
      dash_title: "Public Transparency & Analytics Dashboard",
      dash_subtitle: "Open data on school infrastructure complaints, inspection rates, and department resolutions across Uttar Pradesh",
      dash_export_csv: "Export Public CSV Dataset",
      dash_chart_cat_title: "Complaints by Category",
      dash_chart_dist_title: "District-wise Resolution Performance",
      dash_chart_status_title: "Workflow Pipeline Breakdown",
      dash_table_title: "Public Complaints Registry",

      // Footer
      footer_about_text: "SchoolWatch AI is an independent civic technology platform engineered to monitor, analyze, and accelerate the resolution of physical infrastructure problems in government schools across India.",
      footer_helplines: "Official Emergency Helplines",
      footer_helpline_child: "CHILDLINE: 1098 (24x7 Free Child Protection)",
      footer_helpline_cm: "UP CM Helpline: 1076",
      footer_helpline_anti_corruption: "Anti-Corruption Vigilance: 1064",
      footer_quick_links: "Quick Navigation",
      footer_rights: "© 2026 SchoolWatch AI. Developed for public welfare & transparency. All rights reserved."
    },

    hi: {
      // General & Header
      brand_name: "स्कूलवॉच AI",
      brand_tagline: "हर विद्यालय बेहतर का हकदार है।",
      state_pilot: "उत्तर प्रदेश पायलट",
      demo_banner_title: "डेमो प्रोटोटाइप",
      demo_banner_text: "डेमो मोड — यह प्रोटोटाइप आधिकारिक सरकारी शिकायत पोर्टल नहीं है। प्रस्तुतियाँ प्रदर्शन हेतु स्थानीय रूप से संग्रहीत की जाती हैं और सरकारी विभागों को अग्रेषित नहीं की जाती हैं।",
      demo_banner_dismiss: "समझ गया",

      // Navigation
      nav_home: "होम",
      nav_about: "परिचय",
      nav_report: "शिकायत दर्ज करें",
      nav_schools: "विद्यालय खोजें",
      nav_track: "स्थिति ट्रैक करें",
      nav_dashboard: "सार्वजनिक डैशबोर्ड",
      nav_login: "अधिकारी लॉगिन",
      nav_language_toggle: "English",

      // Hero
      hero_badge: "नागरिक संचालित सरकारी स्कूल निगरानी मंच",
      hero_title: "हर विद्यालय बेहतर का हकदार है।",
      hero_subtitle: "आपकी आवाज़ सरकारी विद्यालयों को बेहतर बना सकती है। बुनियादी ढांचे की समस्याओं की रिपोर्ट करें, आधिकारिक कार्रवाई को ट्रैक करें और उत्तर प्रदेश में सुरक्षित एवं सम्मानजनक शैक्षणिक वातावरण बनाने में सहयोग दें।",
      hero_cta_report: "समस्या दर्ज करें",
      hero_cta_track: "शिकायत ट्रैक करें",
      hero_quick_search_placeholder: "शिकायत आईडी दर्ज करें (जैसे UP-2026-104921)...",
      hero_quick_search_btn: "ट्रैक करें",

      // Stats
      stat_total: "कुल शिकायतें",
      stat_verified: "सत्यापित समस्याएं",
      stat_resolved: "जमीनी स्तर पर निस्तारित",
      stat_pending: "कार्रवाई जारी",
      stat_schools: "आच्छादित विद्यालय",
      stat_districts: "निगरानी वाले जिले",
      stat_demo_label: "डेमो डेटा",

      // How it works
      hiw_title: "स्कूलवॉच AI कैसे कार्य करता है",
      hiw_subtitle: "नागरिक रिपोर्टिंग से लेकर जमीनी निस्तारण तक चार पारदर्शी चरण",
      hiw_step1_title: "1. समस्या की रिपोर्ट करें",
      hiw_step1_desc: "कोई भी छात्र, अभिभावक या नागरिक बिना खाता बनाए बुनियादी ढांचे की कमियों की शिकायत दर्ज कर सकता है।",
      hiw_step2_title: "2. AI विश्लेषण एवं प्राथमिकता",
      hiw_step2_desc: "AI समस्या का वर्गीकरण करता है, तत्परता तय करता है और दोहरी शिकायत की जांच करता है। सभी सुझाव मानव द्वारा सत्यापित होते हैं।",
      hiw_step3_title: "3. आधिकारिक स्थलीय निरीक्षण",
      hiw_step3_desc: "जिला बेसिक शिक्षा अधिकारी (BSA/BEO) स्थलीय सत्यापन करते हैं और संबंधित विभागों (PWD/जल निगम) को कार्य सौंपते हैं।",
      hiw_step4_title: "4. कार्रवाई एवं सार्वजनिक प्रमाण",
      hiw_step4_desc: "मरम्मत कार्य पूरा किया जाता है तथा फोटो साक्ष्य एवं आधिकारिक टिप्पणी सार्वजनिक रूप से प्रदर्शित की जाती है।",

      // Categories
      cat_title: "बुनियादी ढांचा शिकायत श्रेणियां",
      cat_subtitle: "छात्रों की गरिमा एवं सुरक्षा से जुड़े 10 महत्वपूर्ण बिंदु",
      cat_view_all: "सभी श्रेणियां देखें",
      cat_report_btn: "इस श्रेणी में शिकायत करें",

      // Recent Complaints
      recent_title: "हाल ही में दर्ज की गई शिकायतें",
      recent_subtitle: "लाइव सत्यापन एवं कार्य प्रगति का वास्तविक समय प्रवाह",
      recent_view_full: "संपूर्ण सार्वजनिक फीड देखें",

      // Features
      feat_title: "सार्वजनिक जवाबदेही के लिए निर्मित",
      feat_subtitle: "आधुनिक नागरिक तकनीक जिससे किसी भी बच्चे की सुरक्षा और सुविधा की अनदेखी न हो",
      feat_1_title: "प्रत्येक नागरिक के लिए सुलभ",
      feat_1_desc: "किसी लॉगिन, पासवर्ड या विद्यालय से सीधे संबंध की आवश्यकता नहीं। यूपी के किसी भी सरकारी स्कूल की रिपोर्ट करें।",
      feat_2_title: "सहायक AI बुद्धिमत्ता",
      feat_2_desc: "कंप्यूटर विजन और भाषा मॉडल तात्कालिकता और श्रेणी की पहचान करते हैं। अंतिम निर्णय हमेशा सक्षम अधिकारियों का होता है।",
      feat_3_title: "पारदर्शी ट्रैकिंग प्रणाली",
      feat_3_desc: "प्रत्येक शिकायत को एक विशिष्ट आईडी (UP-2026-XXXXXX) और समय-अंकित मील के पत्थर मिलते हैं।",
      feat_4_title: "बाल संरक्षण एवं गोपनीयता",
      feat_4_desc: "सार्वजनिक रूप से बच्चों के चेहरे या शिकायतकर्ता के व्यक्तिगत नंबर कभी प्रदर्शित नहीं किए जाते।",
      feat_5_title: "जिला स्तरीय जवाबदेही",
      feat_5_desc: "जिले, ब्लॉक और विभागवार विस्तृत आंकड़े जो समय पर कार्रवाई और लंबित कार्यों को स्पष्ट करते हैं।",
      feat_6_title: "खुला सार्वजनिक डेटा",
      feat_6_desc: "नागरिकों और आरटीआई कार्यकर्ताओं के लिए सुलभ सार्वजनिक डैशबोर्ड और CSV डाउनलोड की सुविधा।",

      // CTA Strip
      cta_banner_title: "क्या आपके क्षेत्र में कोई असुरक्षित या क्षतिग्रस्त सरकारी स्कूल है?",
      cta_banner_subtitle: "शिकायत दर्ज करने और नागरिक कार्रवाई शुरू करने में 3 मिनट से भी कम समय लगता है।",
      cta_banner_btn: "अभी सार्वजनिक रिपोर्ट दर्ज करें",

      // Report Form Steps
      report_page_title: "विद्यालय की बुनियादी ढांचा समस्या दर्ज करें",
      report_page_subtitle: "उत्तर प्रदेश के किसी भी सरकारी विद्यालय के लिए सत्यापन योग्य समस्या दर्ज करें। किसी खाते की आवश्यकता नहीं है।",
      step1_tab: "1. विद्यालय चयन",
      step2_tab: "2. समस्या विवरण",
      step3_tab: "3. प्रेषक विवरण",
      step4_tab: "4. समीक्षा व सबमिट",

      form_state_label: "राज्य",
      form_district_label: "जिला",
      form_district_placeholder: "जिला चुनें...",
      form_block_label: "विकास खंड / तहसील",
      form_block_placeholder: "ब्लॉक चुनें...",
      form_village_label: "गाँव / कस्बा / वार्ड",
      form_village_placeholder: "उदा. दौराला देहात, वार्ड 12",
      form_school_search_label: "विद्यालय चुनें या UDISE+ खोजें",
      form_school_search_placeholder: "विद्यालय का नाम या 11 अंकों का UDISE+ कोड लिखें...",
      form_school_name_label: "विद्यालय का नाम",
      form_school_name_placeholder: "उदा. प्राथमिक विद्यालय दौराला नं. 1",
      form_udise_label: "UDISE+ कोड (11 अंक)",
      form_udise_placeholder: "उदा. 09070100101",
      form_udise_hint: "शिक्षा मंत्रालय का 11 अंकों का एकीकृत जिला सूचना तंत्र कोड।",

      form_category_label: "शिकायत की श्रेणी",
      form_category_placeholder: "उचित श्रेणी चुनें...",
      form_description_label: "समस्या का विस्तृत विवरण",
      form_description_placeholder: "बुनियादी ढांचे की कमी का स्पष्ट विवरण दें (जैसे कब से खराब है, कितने बच्चे प्रभावित हैं, क्या खतरा है)...",
      form_description_min: "न्यूनतम 20 अक्षर आवश्यक हैं।",
      form_date_label: "समस्या देखे जाने की तिथि (वैकल्पिक)",
      form_photo_label: "तस्वीरें (फोटो साक्ष्य) अपलोड करें",
      form_photo_drag: "यहाँ फोटो खींचकर डालें या चुनने के लिए क्लिक करें",
      form_photo_rules: "PNG, JPG, WEBP प्रत्येक 5MB तक (अधिकतम 4 फोटो)। ध्यान दें: बच्चों के चेहरे अपलोड न करें।",
      form_location_btn: "📍 वर्तमान GPS स्थान प्राप्त करें",
      form_location_hint: "GPS निर्देशांक स्थलीय निरीक्षण अधिकारियों को ग्रामीण विद्यालय तक पहुंचने में मदद करते हैं।",

      form_ai_helper_title: "AI सहायता (केवल सुझाव)",
      form_ai_helper_desc: "ऊपर विवरण लिखें। AI उपयुक्त श्रेणी और प्राथमिकता का सुझाव देगा।",
      form_ai_suggest_cat: "सुझाई गई श्रेणी:",
      form_ai_suggest_priority: "सुझाई गई प्राथमिकता:",

      form_anon_title: "गोपनीय/गुमनाम रिपोर्टिंग",
      form_anon_checkbox: "यह शिकायत गुमनाम रूप से दर्ज करें (छात्रों एवं शिक्षकों के लिए अनुशंसित)",
      form_anon_note: "आपकी पहचान और संपर्क जानकारी कहीं भी संग्रहीत या सार्वजनिक रूप से प्रदर्शित नहीं की जाएगी।",
      form_name_label: "आपका पूरा नाम (वैकल्पिक)",
      form_name_placeholder: "उदा. रमेश चंद्र",
      form_role_label: "आपका संबंध / भूमिका",
      form_role_placeholder: "भूमिका चुनें...",
      form_role_student: "छात्र / छात्रा",
      form_role_parent: "अभिभावक",
      form_role_teacher: "शिक्षक / कर्मचारी",
      form_role_citizen: "स्थानीय नागरिक / पड़ोसी",
      form_role_social: "समाजसेवी / गैर-सरकारी संगठन सदस्य",
      form_role_other: "अन्य जागरूक नागरिक",
      form_phone_label: "मोबाइल नंबर (SMS और ट्रैकिंग अपडेट हेतु)",
      form_phone_placeholder: "10 अंकों का मोबाइल नंबर",
      form_consent_checkbox: "मैं पुष्टि करता हूँ कि यह रिपोर्ट सद्भावपूर्वक देखी गई वास्तविक बुनियादी ढांचा समस्या का वर्णन करती है।",
      form_misconduct_warning: "महत्वपूर्ण कानूनी सूचना: शिक्षक दुराचार, वित्तीय भ्रष्टाचार या व्यक्तिगत उत्पीड़न से जुड़े गंभीर मामलों की शिकायत यहाँ न करें। कृपया सीधे आधिकारिक सतर्कता हेल्पलाइन (1064 / 1076) पर संपर्क करें।",

      btn_next: "आगे बढ़ें",
      btn_prev: "पीछे जाएं",
      btn_submit: "शिकायत सबमिट करें",
      btn_submitting: "सबमिट हो रहा है...",

      // Tracking Page
      track_title: "शिकायत की स्थिति ट्रैक करें",
      track_subtitle: "लाइव सत्यापन और आधिकारिक कार्रवाई देखने के लिए अपनी 11-अक्षरों की शिकायत आईडी दर्ज करें",
      track_input_label: "शिकायत आईडी (Complaint ID)",
      track_input_placeholder: "उदा. UP-2026-104921",
      track_submit_btn: "स्थिति देखें",
      track_sample_hint: "नमूना रिकॉर्ड जांचें:",
      track_status_timeline: "प्रगति समयरेखा (Status Timeline)",
      track_action_log_title: "अधिकारी कार्रवाई एवं आधिकारिक टिप्पणियां",
      track_evidence_title: "संलग्न फोटो साक्ष्य",
      track_ai_box_title: "AI प्रणाली आकलन (सुझाव)",

      // Status Labels
      status_submitted: "प्रस्तुत (SUBMITTED)",
      status_under_verification: "सत्यापन के अधीन (UNDER VERIFICATION)",
      status_forwarded: "अग्रेषित (FORWARDED)",
      status_action_in_progress: "कार्रवाई जारी (ACTION IN PROGRESS)",
      status_resolved: "निस्तारित (RESOLVED)",
      status_rejected: "निरस्त (REJECTED)",

      // School Search Page
      school_search_title: "उत्तर प्रदेश में सरकारी विद्यालय खोजें",
      school_search_subtitle: "विद्यालय खोजें, ढांचागत स्थिति देखें या सीधे किसी विद्यालय के लिए शिकायत दर्ज करें",
      school_filter_search_placeholder: "विद्यालय के नाम या 11 अंकों के UDISE+ कोड से खोजें...",
      school_filter_district: "सभी जिले",
      school_filter_block: "सभी ब्लॉक",
      school_results_count: "डेटाबेस में विद्यालय उपलब्ध",
      school_card_report_btn: "इस विद्यालय हेतु शिकायत करें",
      school_card_history_btn: "शिकायतें देखें",

      // Public Dashboard
      dash_title: "सार्वजनिक पारदर्शिता एवं विश्लेषिकी डैशबोर्ड",
      dash_subtitle: "उत्तर प्रदेश के विद्यालयों में ढांचागत शिकायतों, निरीक्षण दरों और विभागवार निस्तारण का खुला डेटा",
      dash_export_csv: "सार्वजनिक CSV डेटासेट डाउनलोड करें",
      dash_chart_cat_title: "श्रेणीवार शिकायत वितरण",
      dash_chart_dist_title: "जिलावार निस्तारण प्रदर्शन",
      dash_chart_status_title: "शिकायत चरणवार स्थिति",
      dash_table_title: "सार्वजनिक शिकायत पंजिका",

      // Footer
      footer_about_text: "स्कूलवॉच AI एक स्वतंत्र नागरिक प्रौद्योगिकी मंच है जिसे भारत भर के सरकारी स्कूलों में भौतिक बुनियादी ढांचे की समस्याओं की निगरानी, विश्लेषण और त्वरित समाधान के लिए तैयार किया गया है।",
      footer_helplines: "आधिकारिक आपातकालीन हेल्पलाइन",
      footer_helpline_child: "चाइल्डलाइन: 1098 (24x7 निःशुल्क बाल संरक्षण)",
      footer_helpline_cm: "यूपी सीएम हेल्पलाइन: 1076",
      footer_helpline_anti_corruption: "भ्रष्टाचार निवारण सतर्कता: 1064",
      footer_quick_links: "त्वरित नेविगेशन",
      footer_rights: "© 2026 स्कूलवॉच AI. लोक कल्याण एवं पारदर्शिता हेतु विकसित। सर्वाधिकार सुरक्षित।"
    }
  },

  init() {
    const saved = localStorage.getItem("schoolwatch_lang");
    if (saved && (saved === "en" || saved === "hi")) {
      this.currentLang = saved;
    }
    this.applyLanguage(this.currentLang);
  },

  setLanguage(lang) {
    if (lang !== "en" && lang !== "hi") return;
    this.currentLang = lang;
    localStorage.setItem("schoolwatch_lang", lang);
    this.applyLanguage(lang);
    document.dispatchEvent(new CustomEvent("languageChanged", { detail: { lang } }));
  },

  toggleLanguage() {
    const next = this.currentLang === "en" ? "hi" : "en";
    this.setLanguage(next);
  },

  t(key) {
    const dict = this.translations[this.currentLang] || this.translations.en;
    return dict[key] || this.translations.en[key] || key;
  },

  applyLanguage(lang) {
    document.documentElement.lang = lang;
    const elements = document.querySelectorAll("[data-i18n]");
    elements.forEach((el) => {
      const key = el.getAttribute("data-i18n");
      const translation = this.t(key);
      if (translation) {
        if (el.tagName === "INPUT" || el.tagName === "TEXTAREA") {
          el.placeholder = translation;
        } else {
          el.textContent = translation;
        }
      }
    });

    const placeholders = document.querySelectorAll("[data-i18n-placeholder]");
    placeholders.forEach((el) => {
      const key = el.getAttribute("data-i18n-placeholder");
      const translation = this.t(key);
      if (translation) {
        el.placeholder = translation;
      }
    });

    const langToggles = document.querySelectorAll(".lang-toggle-btn");
    langToggles.forEach((btn) => {
      btn.textContent = lang === "en" ? "हिन्दी" : "English";
    });
  }
};

if (typeof window !== "undefined") {
  window.I18N = I18N;
}
