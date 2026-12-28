/**
 * SchoolWatch AI - Geographic & Seed Data Module
 * Primary focus: Uttar Pradesh, India (Pilot State)
 * Extensible data structure ready for nationwide expansion.
 */

const UP_DISTRICTS = [
  {
    id: "meerut",
    name: "Meerut",
    nameHi: "मेरठ",
    blocks: [
      { id: "meerut-rural", name: "Meerut Rural", nameHi: "मेरठ देहात" },
      { id: "daurala", name: "Daurala", nameHi: "दौराला" },
      { id: "rajpura", name: "Rajpura", nameHi: "राजपुरा" },
      { id: "kharkhoda", name: "Kharkhoda", nameHi: "खरखौदा" },
      { id: "mawana", name: "Mawana", nameHi: "मवाना" },
      { id: "sardhana", name: "Sardhana", nameHi: "सरधना" },
      { id: "rohta", name: "Rohta", nameHi: "रोहटा" },
      { id: "jプラ", name: "Jani", nameHi: "जानी" }
    ]
  },
  {
    id: "lucknow",
    name: "Lucknow",
    nameHi: "लखनऊ",
    blocks: [
      { id: "sarojini-nagar", name: "Sarojini Nagar", nameHi: "सरोजिनी नगर" },
      { id: "bakshi-ka-talab", name: "Bakshi Ka Talab", nameHi: "बख्शी का तालाब" },
      { id: "chinhat", name: "Chinhat", nameHi: "चिनहट" },
      { id: "mohanlalganj", name: "Mohanlalganj", nameHi: "मोहनलालगंज" },
      { id: "malihabad", name: "Malihabad", nameHi: "मलिहाबाद" },
      { id: "gosainganj", name: "Gosainganj", nameHi: "गोसाईंगंज" },
      { id: "kakori", name: "Kakori", nameHi: "काकोरी" }
    ]
  },
  {
    id: "kanpur-nagar",
    name: "Kanpur Nagar",
    nameHi: "कानपुर नगर",
    blocks: [
      { id: "kalyanpur", name: "Kalyanpur", nameHi: "कल्याणपुर" },
      { id: "bidhnu", name: "Bidhnu", nameHi: "बिधनू" },
      { id: "chaubepur", name: "Chaubepur", nameHi: "चौबेपुर" },
      { id: "ghatampur", name: "Ghatampur", nameHi: "घाटमपुर" },
      { id: "sarsaul", name: "Sarsaul", nameHi: "सरसौल" },
      { id: "shivarajpur", name: "Shivrajpur", nameHi: "शिवराजपुर" }
    ]
  },
  {
    id: "varanasi",
    name: "Varanasi",
    nameHi: "वाराणसी",
    blocks: [
      { id: "kashi-vidyapeeth", name: "Kashi Vidyapeeth", nameHi: "काशी विद्यापीठ" },
      { id: "cholapur", name: "Cholapur", nameHi: "चोलापुर" },
      { id: "pindra", name: "Pindra", nameHi: "पिंडरा" },
      { id: "harahua", name: "Harahua", nameHi: "हरहुआ" },
      { id: "sevapuri", name: "Sevapuri", nameHi: "सेवापुरी" },
      { id: "araji-line", name: "Araji Line", nameHi: "आराजी लाइन" }
    ]
  },
  {
    id: "prayagraj",
    name: "Prayagraj",
    nameHi: "प्रयागराज",
    blocks: [
      { id: "bahadurpur", name: "Bahadurpur", nameHi: "बहादुरपुर" },
      { id: "chaka", name: "Chaka", nameHi: "चाका" },
      { id: "phulpur", name: "Phulpur", nameHi: "फूलपुर" },
      { id: "soraon", name: "Soraon", nameHi: "सोरांव" },
      { id: "koraon", name: "Koraon", nameHi: "कोरांव" },
      { id: "shankergarh", name: "Shankergarh", nameHi: "शंकरगढ़" }
    ]
  },
  {
    id: "agra",
    name: "Agra",
    nameHi: "आगरा",
    blocks: [
      { id: "achhnera", name: "Achhnera", nameHi: "अछनेरा" },
      { id: "fatehabad", name: "Fatehabad", nameHi: "फतेहाबाद" },
      { id: "khandauli", name: "Khandauli", nameHi: "खंदौली" },
      { id: "shamsabad", name: "Shamsabad", nameHi: "शमसाबाद" },
      { id: "etmadpur", name: "Etmadpur", nameHi: "एत्मादपुर" },
      { id: "bah", name: "Bah", nameHi: "बाह" }
    ]
  },
  {
    id: "gorakhpur",
    name: "Gorakhpur",
    nameHi: "गोरखपुर",
    blocks: [
      { id: "chargawan", name: "Chargawan", nameHi: "चरगांवा" },
      { id: "bhangaha", name: "Bhangaha", nameHi: "भटहट" },
      { id: "campierganj", name: "Campierganj", nameHi: "कैम्पियरगंज" },
      { id: "pipraich", name: "Pipraich", nameHi: "पिपराइच" },
      { id: "sahjanwa", name: "Sahjanwa", nameHi: "सहजनवा" }
    ]
  },
  {
    id: "bareilly",
    name: "Bareilly",
    nameHi: "बरेली",
    blocks: [
      { id: "bhojipura", name: "Bhojipura", nameHi: "भोजीपुरा" },
      { id: "fatehganj-w", name: "Fatehganj West", nameHi: "फतेहगंज पश्चिमी" },
      { id: "nawabganj", name: "Nawabganj", nameHi: "नवाबगंज" },
      { id: "baheri", name: "Baheri", nameHi: "बहेड़ी" },
      { id: "bithri-chainpur", name: "Bithri Chainpur", nameHi: "बिथरी चैनपुर" }
    ]
  },
  {
    id: "ghaziabad",
    name: "Ghaziabad",
    nameHi: "गाजियाबाद",
    blocks: [
      { id: "razapur", name: "Razapur", nameHi: "रजापुर" },
      { id: "muradnagar", name: "Muradnagar", nameHi: "मुरादनगर" },
      { id: "loni", name: "Loni", nameHi: "लोनी" },
      { id: "bhojpur", name: "Bhojpur", nameHi: "भोजपुर" }
    ]
  },
  {
    id: "aligarh",
    name: "Aligarh",
    nameHi: "अलीगढ़",
    blocks: [
      { id: "lodha", name: "Lodha", nameHi: "लोधा" },
      { id: "dhanipur", name: "Dhanipur", nameHi: "धनीपुर" },
      { id: "atrauli", name: "Atrauli", nameHi: "अतरौली" },
      { id: "khair", name: "Khair", nameHi: "खैर" },
      { id: "akrabad", name: "Akrabad", nameHi: "अकराबाद" }
    ]
  }
];

const COMPLAINT_CATEGORIES = [
  {
    id: "drinking-water",
    title: "Drinking Water",
    titleHi: "पेयजल",
    icon: "droplet",
    description: "No running water, broken handpump, contaminated supply, damaged storage tank",
    descriptionHi: "पानी की अनुपलब्धता, खराब हैंडपंप, दूषित जल आपूर्ति, टूटी पानी की टंकी",
    department: "Rural Water & Sanitation / Jal Nigam",
    defaultPriority: "High"
  },
  {
    id: "toilet-sanitation",
    title: "Toilet & Sanitation",
    titleHi: "शौचालय एवं स्वच्छता",
    icon: "bath",
    description: "Blocked drains, broken doors/seats, no water in toilets, lack of separate girls toilet",
    descriptionHi: "अवरुद्ध नालियां, टूटे दरवाजे/सीटें, शौचालयों में पानी नहीं, बालिकाओं हेतु अलग शौचालय का अभाव",
    department: "Swachh Bharat Mission (Grameen) / Basic Education",
    defaultPriority: "High"
  },
  {
    id: "damaged-building",
    title: "Damaged School Building",
    titleHi: "क्षतिग्रस्त विद्यालय भवन",
    icon: "home",
    description: "Cracked walls, leaking ceiling, broken boundary wall, dilapidated plaster, unsafe roof",
    descriptionHi: "दीवारों में दरारें, छत से रिसाव, टूटी चारदीवारी, उखड़ा प्लास्टर, असुरक्षित छत",
    department: "Public Works Department (PWD) / SSA",
    defaultPriority: "Critical"
  },
  {
    id: "electricity-problems",
    title: "Electricity Problems",
    titleHi: "विद्युत समस्या",
    icon: "zap",
    description: "No power connection, exposed wiring, broken switches, non-functional fans and lights",
    descriptionHi: "बिजली कनेक्शन नहीं, खुले तार, टूटे स्विच, पंखे व लाइट बंद",
    department: "UP Power Corporation Limited (UPPCL)",
    defaultPriority: "Medium"
  },
  {
    id: "furniture-benches",
    title: "Furniture & Benches",
    titleHi: "फर्नीचर एवं बेंच",
    icon: "armchair",
    description: "Broken desks and benches, shortage of seating, sitting on cold floor, damaged teacher table",
    descriptionHi: "टूटी डेस्क व बेंच, बैठने की कमी, फर्श पर बैठना, टूटी शिक्षक मेज",
    department: "District Basic Education Office",
    defaultPriority: "Medium"
  },
  {
    id: "classroom-facilities",
    title: "Classroom Facilities",
    titleHi: "कक्षा सुविधाएं",
    icon: "chalkboard",
    description: "Broken blackboards, damaged windows/doors, poor ventilation, lack of teaching aids",
    descriptionHi: "टूटा ब्लैकबोर्ड, टूटी खिड़कियां/दरवाजे, खराब वेंटिलेशन, शिक्षण सामग्री का अभाव",
    department: "Samagra Shiksha Abhiyan",
    defaultPriority: "Low"
  },
  {
    id: "playground",
    title: "Playground",
    titleHi: "खेल का मैदान",
    icon: "flag",
    description: "Waterlogged grounds, wild bushes, open pits/hazards, lack of sports equipment",
    descriptionHi: "जलभराव, जंगली झाड़ियां, खुले गड्ढे/खतरे, खेलकूद सामग्री का अभाव",
    department: "Panchayati Raj / Youth Welfare",
    defaultPriority: "Low"
  },
  {
    id: "library-books",
    title: "Library & Books",
    titleHi: "पुस्तकालय एवं पुस्तकें",
    icon: "book-open",
    description: "Free textbooks delayed/unavailable, no library cupboard, damaged reading material",
    descriptionHi: "मुफ्त पाठ्यपुस्तकों का वितरण न होना, अलमारी नहीं, क्षतिग्रस्त पुस्तकें",
    department: "Basic Education Department",
    defaultPriority: "Low"
  },
  {
    id: "mid-day-meal",
    title: "Mid-Day Meal",
    titleHi: "मध्याह्न भोजन (MDM)",
    icon: "utensils",
    description: "Damaged kitchen shed, inadequate cooking utensils, unhygienic storage, lack of clean dining area",
    descriptionHi: "क्षतिग्रस्त किचन शेड, बर्तनों का अभाव, अस्वच्छ भंडार, भोजन स्थल की कमी",
    department: "Mid-Day Meal Authority, UP",
    defaultPriority: "High"
  },
  {
    id: "other",
    title: "Other Infrastructure Issues",
    titleHi: "अन्य ढांचागत समस्याएं",
    icon: "help-circle",
    description: "Ramps for children with special needs (CWSN), gate security, incinerator machines, fire safety",
    descriptionHi: "दिव्यांग बच्चों हेतु रैंप का अभाव, मुख्य गेट सुरक्षा, सैनिटरी इंसीनरेटर, अग्निशमन",
    department: "District Magistrate Task Force",
    defaultPriority: "Low"
  }
];

const SAMPLE_SCHOOLS = [
  {
    id: "sch-090701001",
    name: "Primary School Daurala No. 1",
    nameHi: "प्राथमिक विद्यालय दौराला नं. 1",
    udise: "09070100101",
    category: "Primary (Grades 1-5)",
    state: "Uttar Pradesh",
    district: "Meerut",
    block: "Daurala",
    village: "Daurala Town",
    lat: 29.1168,
    lng: 77.7025,
    totalComplaints: 3,
    resolvedComplaints: 2,
    facilityStatus: { water: "Damaged", toilet: "Needs Attention", electricity: "Functional", building: "Functional" }
  },
  {
    id: "sch-090702003",
    name: "Composite School Sarojini Nagar",
    nameHi: "कंपोजिट विद्यालय सरोजिनी नगर",
    udise: "09260100412",
    category: "Composite (Grades 1-8)",
    state: "Uttar Pradesh",
    district: "Lucknow",
    block: "Sarojini Nagar",
    village: "Hind Nagar",
    lat: 26.7645,
    lng: 80.8912,
    totalComplaints: 4,
    resolvedComplaints: 2,
    facilityStatus: { water: "Functional", toilet: "Needs Attention", electricity: "Functional", building: "Cracked Walls" }
  },
  {
    id: "sch-090703011",
    name: "Upper Primary School Kashi Vidyapeeth",
    nameHi: "उच्च प्राथमिक विद्यालय काशी विद्यापीठ",
    udise: "09670401823",
    category: "Upper Primary (Grades 6-8)",
    state: "Uttar Pradesh",
    district: "Varanasi",
    block: "Kashi Vidyapeeth",
    village: "Manduadih",
    lat: 25.2974,
    lng: 82.9739,
    totalComplaints: 2,
    resolvedComplaints: 2,
    facilityStatus: { water: "Functional", toilet: "Resolved Recently", electricity: "Functional", building: "Good" }
  },
  {
    id: "sch-090704052",
    name: "PM SHRI School Kalyanpur",
    nameHi: "पीएम श्री विद्यालय कल्याणपुर",
    udise: "09340200871",
    category: "Secondary (Grades 1-10)",
    state: "Uttar Pradesh",
    district: "Kanpur Nagar",
    block: "Kalyanpur",
    village: "Kalyanpur West",
    lat: 26.4952,
    lng: 80.2641,
    totalComplaints: 5,
    resolvedComplaints: 3,
    facilityStatus: { water: "Functional", toilet: "Functional", electricity: "Wiring Issue", building: "Good" }
  },
  {
    id: "sch-090705009",
    name: "Kasturba Gandhi Balika Vidyalaya (KGBV)",
    nameHi: "कस्तूरबा गांधी बालिका विद्यालय",
    udise: "09150300194",
    category: "Residential Girls (Grades 6-8)",
    state: "Uttar Pradesh",
    district: "Agra",
    block: "Fatehabad",
    village: "Fatehabad Rural",
    lat: 27.0215,
    lng: 78.3072,
    totalComplaints: 2,
    resolvedComplaints: 1,
    facilityStatus: { water: "Functional", toilet: "Functional", electricity: "Functional", building: "Furniture Damaged" }
  },
  {
    id: "sch-090706014",
    name: "Primary School Chaka",
    nameHi: "प्राथमिक विद्यालय चाका",
    udise: "09450100729",
    category: "Primary (Grades 1-5)",
    state: "Uttar Pradesh",
    district: "Prayagraj",
    block: "Chaka",
    village: "Naini Rural",
    lat: 25.3882,
    lng: 81.8715,
    totalComplaints: 3,
    resolvedComplaints: 1,
    facilityStatus: { water: "Needs Attention", toilet: "Needs Attention", electricity: "Functional", building: "Leaking Shed" }
  },
  {
    id: "sch-090707033",
    name: "Government Girls Inter College (GGIC)",
    nameHi: "राजकीय बालिका इंटर कॉलेज",
    udise: "09070800311",
    category: "Senior Secondary (Grades 6-12)",
    state: "Uttar Pradesh",
    district: "Meerut",
    block: "Meerut Rural",
    village: "Civil Lines",
    lat: 28.9845,
    lng: 77.7064,
    totalComplaints: 1,
    resolvedComplaints: 1,
    facilityStatus: { water: "Functional", toilet: "Functional", electricity: "Functional", building: "Repaired Roof" }
  },
  {
    id: "sch-090708022",
    name: "Primary School Mohanlalganj",
    nameHi: "प्राथमिक विद्यालय मोहनलालगंज",
    udise: "09260500219",
    category: "Primary (Grades 1-5)",
    state: "Uttar Pradesh",
    district: "Lucknow",
    block: "Mohanlalganj",
    village: "Dhanuwa",
    lat: 26.6811,
    lng: 80.9984,
    totalComplaints: 2,
    resolvedComplaints: 1,
    facilityStatus: { water: "Functional", toilet: "Functional", electricity: "Functional", building: "Boundary Wall Hazard" }
  },
  {
    id: "sch-090709041",
    name: "Upper Primary School Chargawan",
    nameHi: "उच्च प्राथमिक विद्यालय चरगांवा",
    udise: "09580200445",
    category: "Upper Primary (Grades 6-8)",
    state: "Uttar Pradesh",
    district: "Gorakhpur",
    block: "Chargawan",
    village: "Medical College Road",
    lat: 26.7845,
    lng: 83.3892,
    totalComplaints: 3,
    resolvedComplaints: 2,
    facilityStatus: { water: "Functional", toilet: "Needs Maintenance", electricity: "Low Voltage", building: "Good" }
  },
  {
    id: "sch-090710015",
    name: "Composite Model School Bhojipura",
    nameHi: "कंपोजिट मॉडल स्कूल भोजीपुरा",
    udise: "09190100612",
    category: "Composite (Grades 1-8)",
    state: "Uttar Pradesh",
    district: "Bareilly",
    block: "Bhojipura",
    village: "Bhojipura Rural",
    lat: 28.4512,
    lng: 79.4312,
    totalComplaints: 2,
    resolvedComplaints: 1,
    facilityStatus: { water: "Damaged Filter", toilet: "Functional", electricity: "Functional", building: "Good" }
  }
];

const SEED_COMPLAINTS = [
  {
    id: "UP-2026-104921",
    trackingToken: "SW-TOK-8921",
    schoolId: "sch-090701001",
    schoolName: "Primary School Daurala No. 1",
    udise: "09070100101",
    state: "Uttar Pradesh",
    district: "Meerut",
    block: "Daurala",
    village: "Daurala Town",
    category: "drinking-water",
    categoryTitle: "Drinking Water",
    categoryTitleHi: "पेयजल",
    priority: "High",
    description: "The primary drinking water submersible motor pump has burnt out 3 weeks ago. Over 180 primary students have no direct drinking water facility on school premises and are forced to carry water bottles or go to a nearby handpump outside the campus boundary.",
    dateObserved: "2026-10-24",
    createdAt: "2026-10-25T09:30:00.000Z",
    updatedAt: "2026-11-04T14:15:00.000Z",
    status: "action-in-progress", // submitted, under-verification, forwarded, action-in-progress, resolved, rejected
    verificationStatus: "Verified",
    verifiedBy: "Er. Ramesh Chandra (Junior Engineer, SSA Meerut)",
    verifiedAt: "2026-10-28T11:00:00.000Z",
    isAnonymous: false,
    reporterRole: "Parent",
    reporterName: "Surendra Pal",
    evidenceImages: [
      {
        url: "https://images.unsplash.com/photo-1541829070764-84a7d30dd3f3?auto=format&fit=crop&w=800&q=80",
        caption: "Non-functional water pump and dried taps in school courtyard"
      }
    ],
    aiSuggestions: {
      category: "Drinking Water",
      urgency: "High",
      confidence: 0.94,
      note: "Clear infrastructure failure affecting child hydration and health safety. Immediate temporary water supply recommended."
    },
    departmentAssigned: "Jal Nigam / District Basic Education Office",
    actionLogs: [
      {
        step: "SUBMITTED",
        date: "2026-10-25 15:00",
        officer: "System Auto-Intake",
        remarks: "Complaint registered successfully by parent citizen. Unique tracking ID issued."
      },
      {
        step: "UNDER VERIFICATION",
        date: "2026-10-28 11:00",
        officer: "Er. Ramesh Chandra (JE, SSA)",
        remarks: "On-site physical inspection verified: 1.5 HP motor coil burnt. Pump assembly needs replacement."
      },
      {
        step: "FORWARDED",
        date: "2026-10-30 16:45",
        officer: "BSA Office Meerut",
        remarks: "Sanction letter forwarded to Block Development Officer & Gram Panchayat for pump procurement under Operation Kayakalp fund."
      },
      {
        step: "ACTION IN PROGRESS",
        date: "2026-11-04 14:15",
        officer: "BDO Daurala & Village Pradhan",
        remarks: "Temporary potable water tanker deployed daily. New 2 HP pump ordered from authorized vendor, installation scheduled this week."
      }
    ]
  },
  {
    id: "UP-2026-218402",
    trackingToken: "SW-TOK-2402",
    schoolId: "sch-090702003",
    schoolName: "Composite School Sarojini Nagar",
    udise: "09260100412",
    state: "Uttar Pradesh",
    district: "Lucknow",
    block: "Sarojini Nagar",
    village: "Hind Nagar",
    category: "damaged-building",
    categoryTitle: "Damaged School Building",
    categoryTitleHi: "क्षतिग्रस्त विद्यालय भवन",
    priority: "Critical",
    description: "Deep structural cracks on the ceiling of Classroom 4 (Grade 7). Chunk of plaster fell during monsoon. Plaster also peeling off from eastern outer wall. Children have been shifted to corridor for safety.",
    dateObserved: "2026-10-31",
    createdAt: "2026-11-01T10:15:00.000Z",
    updatedAt: "2026-11-03T16:00:00.000Z",
    status: "under-verification",
    verificationStatus: "Field Visit Scheduled",
    verifiedBy: "Pending inspection by PWD Civil Wing",
    isAnonymous: true,
    reporterRole: "Teacher",
    evidenceImages: [
      {
        url: "https://images.unsplash.com/photo-1584820927498-cfe5211fd8bf?auto=format&fit=crop&w=800&q=80",
        caption: "Cracked ceiling plaster in Classroom 4"
      }
    ],
    aiSuggestions: {
      category: "Damaged School Building",
      urgency: "Critical",
      confidence: 0.96,
      note: "Visible structural risk involving falling debris in active student area. Immediate structural assessment needed."
    },
    departmentAssigned: "PWD Civil Section & BSA Lucknow",
    actionLogs: [
      {
        step: "SUBMITTED",
        date: "2026-11-01 10:15",
        officer: "System Auto-Intake",
        remarks: "Report filed anonymously with photo evidence of ceiling cracks."
      },
      {
        step: "UNDER VERIFICATION",
        date: "2026-11-03 16:00",
        officer: "BEO Sarojini Nagar",
        remarks: "Preliminary review completed. Notice served to PWD Building Division for immediate structural safety audit."
      }
    ]
  },
  {
    id: "UP-2026-391048",
    trackingToken: "SW-TOK-1048",
    schoolId: "sch-090703011",
    schoolName: "Upper Primary School Kashi Vidyapeeth",
    udise: "09670401823",
    state: "Uttar Pradesh",
    district: "Varanasi",
    block: "Kashi Vidyapeeth",
    village: "Manduadih",
    category: "toilet-sanitation",
    categoryTitle: "Toilet & Sanitation",
    categoryTitleHi: "शौचालय एवं स्वच्छता",
    priority: "High",
    description: "Girls toilet block was lacking water supply due to damaged overhead PVC pipe and door latches were broken, causing serious privacy and hygiene difficulties for female students.",
    dateObserved: "2026-09-12",
    createdAt: "2026-09-14T08:00:00.000Z",
    updatedAt: "2026-10-05T12:00:00.000Z",
    status: "resolved",
    verificationStatus: "Verified & Resolved",
    verifiedBy: "Smt. Manju Srivastava (BEO, Kashi Vidyapeeth)",
    verifiedAt: "2026-09-18T10:30:00.000Z",
    isAnonymous: false,
    reporterRole: "Social Worker",
    reporterName: "Sunita Devi",
    evidenceImages: [
      {
        url: "https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&w=800&q=80",
        caption: "Girls sanitation block before repair"
      }
    ],
    aiSuggestions: {
      category: "Toilet & Sanitation",
      urgency: "High",
      confidence: 0.91,
      note: "Direct impact on girl student attendance and sanitation privacy."
    },
    departmentAssigned: "Swachh Bharat Mission (Grameen) & SSA Varanasi",
    actionLogs: [
      {
        step: "SUBMITTED",
        date: "2026-09-14 08:00",
        officer: "System Auto-Intake",
        remarks: "Complaint received regarding girls toilet block infrastructure."
      },
      {
        step: "UNDER VERIFICATION",
        date: "2026-09-18 10:30",
        officer: "Smt. Manju Srivastava (BEO)",
        remarks: "Inspected on site. Sanitation pipe broken and 3 doors missing latches. Urgent repair ordered under composite school grant."
      },
      {
        step: "FORWARDED",
        date: "2026-09-21 14:00",
        officer: "BSA Varanasi",
        remarks: "Funds released to School Management Committee (SMC) bank account for plumbing and carpentry."
      },
      {
        step: "ACTION IN PROGRESS",
        date: "2026-09-28 11:20",
        officer: "Headmaster & SMC President",
        remarks: "New CPVC pipeline laid, 500L Sintex tank connected, all door locks replaced with heavy-duty latches."
      },
      {
        step: "RESOLVED",
        date: "2026-10-05 12:00",
        officer: "District Inspector of Schools, Varanasi",
        remarks: "Physical completion verified. Water supply restored and running 24x7. Complaint closed with satisfaction report signed by SMC."
      }
    ]
  },
  {
    id: "UP-2026-440192",
    trackingToken: "SW-TOK-0192",
    schoolId: "sch-090704052",
    schoolName: "PM SHRI School Kalyanpur",
    udise: "09340200871",
    state: "Uttar Pradesh",
    district: "Kanpur Nagar",
    block: "Kalyanpur",
    village: "Kalyanpur West",
    category: "electricity-problems",
    categoryTitle: "Electricity Problems",
    categoryTitleHi: "विद्युत समस्या",
    priority: "Medium",
    description: "Frequent low voltage and hanging frayed wires near main entrance switchboard. Two classroom fans burned out due to voltage fluctuation. Risk of electrical shock during damp weather.",
    dateObserved: "2026-10-18",
    createdAt: "2026-10-19T11:45:00.000Z",
    updatedAt: "2026-10-27T15:10:00.000Z",
    status: "forwarded",
    verificationStatus: "Verified",
    verifiedBy: "Shri P.K. Verma (BEO Kalyanpur)",
    verifiedAt: "2026-10-23T14:00:00.000Z",
    isAnonymous: false,
    reporterRole: "Local Citizen",
    reporterName: "Anand Mishra",
    evidenceImages: [
      {
        url: "https://images.unsplash.com/photo-1544725176-7c40e5a71c5e?auto=format&fit=crop&w=800&q=80",
        caption: "Loose switchboard and wiring in school entrance"
      }
    ],
    aiSuggestions: {
      category: "Electricity Problems",
      urgency: "Medium",
      confidence: 0.88,
      note: "Electrical safety risk requiring distribution board rewiring."
    },
    departmentAssigned: "UPPCL Kalyanpur Substation",
    actionLogs: [
      {
        step: "SUBMITTED",
        date: "2026-10-19 11:45",
        officer: "System Auto-Intake",
        remarks: "Complaint filed with photos of exposed wiring board."
      },
      {
        step: "UNDER VERIFICATION",
        date: "2026-10-23 14:00",
        officer: "Shri P.K. Verma (BEO)",
        remarks: "Site visit confirmed exposed wires. Electrician isolated faulty circuit as temporary safety measure."
      },
      {
        step: "FORWARDED",
        date: "2026-10-27 15:10",
        officer: "District Basic Education Office",
        remarks: "Formal requisition submitted to UPPCL Sub-Divisional Officer for transformer load balance check and rewiring sanction."
      }
    ]
  },
  {
    id: "UP-2026-581903",
    trackingToken: "SW-TOK-1903",
    schoolId: "sch-090705009",
    schoolName: "Kasturba Gandhi Balika Vidyalaya (KGBV)",
    udise: "09150300194",
    state: "Uttar Pradesh",
    district: "Agra",
    block: "Fatehabad",
    village: "Fatehabad Rural",
    category: "furniture-benches",
    categoryTitle: "Furniture & Benches",
    categoryTitleHi: "फर्नीचर एवं बेंच",
    priority: "Medium",
    description: "Approximately 25 dual desks and benches are broken with rusted screws protruding. Over 50 girls are forced to sit on daris (mats) on damp winter floor.",
    dateObserved: "2026-11-06",
    createdAt: "2026-11-07T14:20:00.000Z",
    updatedAt: "2026-11-07T14:20:00.000Z",
    status: "submitted",
    verificationStatus: "Pending Field Verification",
    verifiedBy: "Awaiting assignment",
    isAnonymous: true,
    reporterRole: "Parent",
    evidenceImages: [
      {
        url: "https://images.unsplash.com/photo-1580582932707-520aed937b7b?auto=format&fit=crop&w=800&q=80",
        caption: "Classroom desks with broken ply and rusted iron frames"
      }
    ],
    aiSuggestions: {
      category: "Furniture & Benches",
      urgency: "Medium",
      confidence: 0.93,
      note: "Ergonomic & cold floor hazard during approaching winter season."
    },
    departmentAssigned: "District Basic Education Office, Agra",
    actionLogs: [
      {
        step: "SUBMITTED",
        date: "2026-11-07 14:20",
        officer: "System Auto-Intake",
        remarks: "Complaint received into district intake queue. Assigned to BEO Fatehabad for verification."
      }
    ]
  },
  {
    id: "UP-2026-619024",
    trackingToken: "SW-TOK-9024",
    schoolId: "sch-090706014",
    schoolName: "Primary School Chaka",
    udise: "09450100729",
    state: "Uttar Pradesh",
    district: "Prayagraj",
    block: "Chaka",
    village: "Naini Rural",
    category: "mid-day-meal",
    categoryTitle: "Mid-Day Meal",
    categoryTitleHi: "मध्याह्न भोजन (MDM)",
    priority: "High",
    description: "The Mid-Day Meal kitchen shed roof has rusted tin sheets leaking rainwater onto cooking chulha. During rains food cannot be cooked safely, and grain bags in the storage corner get damp.",
    dateObserved: "2026-10-15",
    createdAt: "2026-10-16T12:00:00.000Z",
    updatedAt: "2026-11-02T10:00:00.000Z",
    status: "action-in-progress",
    verificationStatus: "Verified",
    verifiedBy: "MDM Coordinator, Prayagraj",
    verifiedAt: "2026-10-21T11:00:00.000Z",
    isAnonymous: false,
    reporterRole: "Parent",
    reporterName: "Rajendra Kumar",
    evidenceImages: [
      {
        url: "https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&w=800&q=80",
        caption: "Kitchen shed roof rust and leak points"
      }
    ],
    aiSuggestions: {
      category: "Mid-Day Meal",
      urgency: "High",
      confidence: 0.95,
      note: "Food hygiene and child nutritional welfare directly affected by roof leakages."
    },
    departmentAssigned: "Mid-Day Meal Authority & Gram Panchayat",
    actionLogs: [
      {
        step: "SUBMITTED",
        date: "2026-10-16 12:00",
        officer: "System Auto-Intake",
        remarks: "Complaint registered for MDM kitchen shed infrastructure."
      },
      {
        step: "UNDER VERIFICATION",
        date: "2026-10-21 11:00",
        officer: "MDM Coordinator Prayagraj",
        remarks: "Inspected. Verified that tin roof is corroded. Food storage relocated to headmaster room as interim safeguard."
      },
      {
        step: "FORWARDED",
        date: "2026-10-25 15:30",
        officer: "BSA Prayagraj",
        remarks: "Approval granted for replacement of kitchen tin shed with fiber-cement corrugated sheets under Kayakalp fund."
      },
      {
        step: "ACTION IN PROGRESS",
        date: "2026-11-02 10:00",
        officer: "Gram Panchayat Secretary",
        remarks: "Material delivered on site. Mason work in progress, estimated completion within 7 days."
      }
    ]
  },
  {
    id: "UP-2026-728190",
    trackingToken: "SW-TOK-8190",
    schoolId: "sch-090707033",
    schoolName: "Government Girls Inter College (GGIC)",
    udise: "09070800311",
    state: "Uttar Pradesh",
    district: "Meerut",
    block: "Meerut Rural",
    village: "Civil Lines",
    category: "library-books",
    categoryTitle: "Library & Books",
    categoryTitleHi: "पुस्तकालय एवं पुस्तकें",
    priority: "Low",
    description: "Library room roof seeped during September monsoon, dampening 4 racks of science and literature reference books. Book cupboard doors need water sealing.",
    dateObserved: "2026-09-20",
    createdAt: "2026-09-22T09:10:00.000Z",
    updatedAt: "2026-10-18T16:00:00.000Z",
    status: "resolved",
    verificationStatus: "Verified & Resolved",
    verifiedBy: "DIOS Meerut Inspection Team",
    verifiedAt: "2026-09-28T14:00:00.000Z",
    isAnonymous: false,
    reporterRole: "Teacher",
    reporterName: "Dr. Shalini Gupta",
    evidenceImages: [],
    aiSuggestions: {
      category: "Library & Books",
      urgency: "Low",
      confidence: 0.89,
      note: "Asset preservation issue. Waterproof sealant recommended."
    },
    departmentAssigned: "Secondary Education Department, UP",
    actionLogs: [
      {
        step: "SUBMITTED",
        date: "2026-09-22 09:10",
        officer: "System Auto-Intake",
        remarks: "Library maintenance request registered."
      },
      {
        step: "UNDER VERIFICATION",
        date: "2026-09-28 14:00",
        officer: "DIOS Inspection Team",
        remarks: "Verified water seepage around terrace drain outlet directly above library."
      },
      {
        step: "FORWARDED",
        date: "2026-10-02 11:00",
        officer: "DIOS Meerut",
        remarks: "Civil maintenance allocation authorized under state school upkeep funds."
      },
      {
        step: "ACTION IN PROGRESS",
        date: "2026-10-10 10:00",
        officer: "Contractor PWD",
        remarks: "Terrace drain cleared and elastomeric waterproof coating applied."
      },
      {
        step: "RESOLVED",
        date: "2026-10-18 16:00",
        officer: "Principal GGIC & DIOS",
        remarks: "Waterproofing tested under water ponding test. 250 replacement textbooks provided by state library grant. Closed."
      }
    ]
  },
  {
    id: "UP-2026-883109",
    trackingToken: "SW-TOK-3109",
    schoolId: "sch-090708022",
    schoolName: "Primary School Mohanlalganj",
    udise: "09260500219",
    state: "Uttar Pradesh",
    district: "Lucknow",
    block: "Mohanlalganj",
    village: "Dhanuwa",
    category: "playground",
    categoryTitle: "Playground",
    categoryTitleHi: "खेल का मैदान",
    priority: "High",
    description: "Unfenced dilapidated abandoned open well near the playground boundary wall posing safety danger to children playing during recess.",
    dateObserved: "2026-11-08",
    createdAt: "2026-11-09T16:30:00.000Z",
    updatedAt: "2026-11-10T11:00:00.000Z",
    status: "rejected",
    verificationStatus: "Rejected / Consolidated with Active Ticket",
    rejectionReason: "Duplicate reporting. This hazard was already logged under Ticket UP-2026-881023 on Oct 28. Safety grill construction and RCC cover installation is currently 80% complete under that active ticket.",
    verifiedBy: "BEO Mohanlalganj",
    verifiedAt: "2026-11-10T11:00:00.000Z",
    isAnonymous: false,
    reporterRole: "Local Citizen",
    reporterName: "Mahesh Chandra",
    evidenceImages: [],
    aiSuggestions: {
      category: "Playground",
      urgency: "High",
      confidence: 0.97,
      note: "High physical hazard alert. Duplicate alert triggered matching UP-2026-881023."
    },
    departmentAssigned: "Gram Panchayat Dhanuwa",
    actionLogs: [
      {
        step: "SUBMITTED",
        date: "2026-11-09 16:30",
        officer: "System Auto-Intake",
        remarks: "Report filed regarding playground boundary open well hazard."
      },
      {
        step: "REJECTED",
        date: "2026-11-10 11:00",
        officer: "BEO Mohanlalganj",
        remarks: "Consolidated with active work order ticket UP-2026-881023. Civil team has already framed the iron grill and casting RCC slab today. Closing as duplicate to avoid multiple fund allocation."
      }
    ]
  }
];

if (typeof window !== "undefined") {
  window.UP_DISTRICTS = UP_DISTRICTS;
  window.COMPLAINT_CATEGORIES = COMPLAINT_CATEGORIES;
  window.SAMPLE_SCHOOLS = SAMPLE_SCHOOLS;
  window.SEED_COMPLAINTS = SEED_COMPLAINTS;
}
