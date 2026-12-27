export const publicEn = {
  "home.heroSafety":
    "Prototype DEMO MODE — fictional sample data only. No real institutional records or rankings.",
  "home.metricsAria": "Prototype scope metrics",
  "home.modularBadge": "Modular Architecture",
  "home.pillarActive": "Active",
  "home.pillarOpen": "Open workspace",
  "home.pillarStudentTitle": "Student Portal",
  "home.pillarStudentDesc":
    "Attendance, timetable, assignments, exams, results, leave requests, and demo AI assistant.",
  "home.pillarParentTitle": "Parent Portal",
  "home.pillarParentDesc":
    "Focused view limited strictly to the single linked fictional student's progress and notices.",
  "home.pillarFacultyTitle": "Faculty Portal",
  "home.pillarFacultyDesc":
    "Assigned classes, attendance marking, material sharing, marks entry, and teaching assistant demo.",
  "home.pillarAdminTitle": "Central Admin",
  "home.pillarAdminDesc":
    "Configurable pilot department setup, users, courses, exams, settings, and demo CRUD.",
  "home.pillarLibraryTitle": "AI Digital Library",
  "home.pillarLibraryDesc":
    "Resource browser, sample PDF viewer, saved items, and clearly labelled sample AI citations.",
  "home.pillarLabTitle": "AI Virtual Lab",
  "home.pillarLabDesc":
    "Experiment catalogue and a calculated Ohm's Law simulator (I = V / R) with validation.",
  "home.explorePilot": "Explore Pilot Scope",
  "home.viewAcademics": "View Academics Outline",
  "home.demoFeedBadge": "Demo Feed",
  "home.ctaBandTitle": "Explore the role-aware campus workspaces in DEMO MODE",
  "home.ctaBandDesc":
    "Sign in with fictional @demo.edu identities to preview Student, Parent, Faculty, Admin, AI Library, and Virtual Lab features.",
  "home.ctaEnquiry": "Demo Enquiry Form",

  "about.eyebrow": "About · Phase 1 Prototype",
  "about.viewArchitecture": "View Technical Architecture",
  "about.policyTitle": "Transparency & Official Data Policy",
  "about.policyBody":
    "This prototype is built for the {institution}, {university} context without inventing official history, rankings, accreditation claims, logos, staff names, fees, or academic regulations. Unresolved institutional fields are tracked openly in docs/ASSUMPTIONS.md.",
  "about.principle1Title": "Configurable Pilot First",
  "about.principle1Desc":
    "Department names, codes, courses, semesters, and faculty assignments live in central config files — never hardcoded unverified facts.",
  "about.principle2Title": "Single Modular Platform",
  "about.principle2Desc":
    "One Next.js App Router codebase powers public info, 4 role portals, AI Digital Library, and AI Virtual Lab with shared design tokens.",
  "about.principle3Title": "Demo Safety by Default",
  "about.principle3Desc":
    "Phase 1 uses strictly fictional demo records, displays visible DEMO MODE banners, and avoids storing passwords or personal data.",
  "about.principle4Title": "Supabase-Ready Architecture",
  "about.principle4Desc":
    "Typed repository/service interfaces prepare Phase 2 migration to Supabase, PostgreSQL, server-side authentication, and RLS policies.",
  "about.phasesTitle": "Phased Delivery Strategy",
  "about.phasesDesc":
    "Strict scope boundaries keep each milestone verifiable and honest about production readiness.",
  "about.phase1Badge": "Active Prototype",
  "about.phase1Title": "Phase 1 (Current)",
  "about.phase1Desc":
    "Interactive frontend prototype across 63 planned main screens in English and Malayalam using fictional demo data only.",
  "about.phase2Badge": "Backend Migration",
  "about.phase2Title": "Phase 2 (Target)",
  "about.phase2Desc":
    "Verified institutional data, Supabase + PostgreSQL schema, server-side auth, RLS policies, and approved policies.",
  "about.phase3Badge": "AI & Labs",
  "about.phase3Title": "Future Expansion",
  "about.phase3Desc":
    "Institution-approved RAG indexing over licensed library content and validated academic Virtual Lab integrations.",
  "about.exploreDepartments": "Explore Departments",
  "about.viewFaculty": "View Demo Faculty Directory",
  "about.tryLogin": "Try Demo Login",

  "departments.filterAria": "Filter departments",
  "departments.filterAll": "All",
  "departments.filterPilot": "Active Pilot",
  "departments.filterPlanned": "Future Expansion",
  "departments.noticeTitle": "Configurable Placeholder Codes",
  "departments.noticeBody":
    "Department codes (including {code}) and focus areas are editable prototype placeholders loaded from src/config/institution.ts and src/data/public-demo-data.ts — not official university department codes or intake claims.",
  "departments.sampleFocusAreas": "Sample Focus Areas (Placeholder)",
  "departments.academicsOutline": "Academics Outline",
  "departments.demoFaculty": "Demo Faculty",
  "departments.futureNote":
    "Template ready for multi-department rollout after pilot approval.",

  "academics.eyebrow": "Academics · Configurable Templates",
  "academics.previewPortals": "Preview Role Portals",
  "academics.noticeTitle": "No Official Regulations Asserted",
  "academics.noticeBody":
    "Credit structures, subject codes, syllabus PDFs, minimum attendance rules, and GPA/CGPA formulas must be supplied and verified by the institution before Phase 2. Everything below is a configurable demo outline.",
  "academics.semTitle": "Configurable 8-Semester Pilot Outline (Sample)",
  "academics.semDesc":
    "Illustrative topic buckets for the Electrical Department pilot template. Replaceable with verified syllabi in Phase 2.",
  "academics.demoOutline": "Demo Outline",
  "academics.formulaTitle": "Shared Attendance Formula Standard",
  "academics.formulaDesc":
    "Every portal (Student, Parent, Faculty, Admin) derives attendance from the same conducted-class dataset.",
  "academics.formulaNote":
    "Computed via pure helper src/lib/attendance.ts with zero-division protection. Official minimum threshold rules remain configurable.",
  "academics.sampleExample": "Sample Example",
  "academics.sampleClasses": "{present} / {conducted} classes",

  "facultyDir.eyebrow": "Fictional Demo Profiles Only",
  "facultyDir.noticeTitle": "No Real Staff Identities",
  "facultyDir.noticeBody":
    "Every entry below is an explicitly fictional placeholder persona using @demo.edu addresses. Real faculty names, designations, emails, and office hours must only be added after institutional verification in Phase 2.",
  "facultyDir.searchAria": "Search fictional faculty profiles",
  "facultyDir.searchPlaceholder": "Search persona, role, or specialization...",
  "facultyDir.specAria": "Filter by specialization",
  "facultyDir.allSpecs": "All Specializations",
  "facultyDir.emptyTitle": "No matching fictional profiles",
  "facultyDir.emptyDesc": "Try clearing your search or selecting All Specializations.",
  "facultyDir.fictionalBadge": "Fictional Demo",

  "eventsDir.eyebrow": "Demo Feed · Fictional Content",
  "eventsDir.noticeTitle": "Sample Content Only",
  "eventsDir.noticeBody":
    "All events, workshops, and announcements below are fictional placeholders sourced from shared typed mock data (src/data/public-demo-data.ts). Official academic calendar entries will be connected in Phase 2.",
  "eventsDir.filterAria": "Filter events by category",
  "eventsDir.filterAll": "All",
  "eventsDir.filterEvent": "Events",
  "eventsDir.filterWorkshop": "Workshops",
  "eventsDir.filterAnnouncement": "Announcements",
  "eventsDir.filterNotice": "Notices",
  "eventsDir.searchAria": "Search demo events and announcements",
  "eventsDir.searchPlaceholder": "Search events or notices...",
  "eventsDir.emptyTitle": "No matching demo items",
  "eventsDir.emptyDesc": "Try another category filter or clear your search term.",
  "eventsDir.showAll": "Show All Items",
  "eventsDir.demoContentBadge": "DEMO CONTENT",

  "contactPage.eyebrow": "Demo Contact · No Data Stored",
  "contactPage.noticeTitle": "Phase 1 Demo Enquiry Notice",
  "contactPage.noticeBody":
    "Do not enter real personal, confidential, or sensitive details. Submitting this form validates fields in the browser only — no enquiry is sent, emailed, or stored.",
  "contactPage.detailsTitle": "Campus Placeholder Details",
  "contactPage.detailsDesc":
    "Official address, phone numbers, and verified emails will be supplied in Phase 2.",
  "contactPage.addressLabel": "Campus Address (Placeholder)",
  "contactPage.addressPlaceholder":
    "To be configured with verified institutional address in Phase 2.",
  "contactPage.emailRefLabel": "Demo Reference Address",
  "contactPage.emailRefNote": "Non-operational placeholder only.",
  "contactPage.noPhonesNote":
    "No official phone numbers or staff email addresses are invented in Phase 1.",
  "contactPage.formTitle": "Send a Demo Enquiry",
  "contactPage.formDesc":
    "Tests client-side validation and confirmation UI without submitting any data.",
  "contactPage.successTitle": "Demo Enquiry Validated (Not Sent)",
  "contactPage.successHeading": "Thank you — your form passed demo validation.",
  "contactPage.successBody":
    "No real enquiry was submitted or saved. Inputs were cleared immediately (preview reference: {ref}).",
  "contactPage.nameLabel": "Your Name (Use Fictional)",
  "contactPage.namePlaceholder": "Demo Visitor",
  "contactPage.emailLabel": "Sample Email",
  "contactPage.emailPlaceholder": "visitor@demo.edu",
  "contactPage.topicLabel": "Enquiry Topic",
  "contactPage.topicPilot": "Pilot Department Overview (Demo)",
  "contactPage.topicAcademics": "Academics Template Feedback",
  "contactPage.topicPortal": "Role Portals & Demo Auth",
  "contactPage.topicGeneral": "General Prototype Feedback",
  "contactPage.messageLabel": "Demo Message",
  "contactPage.messagePlaceholder":
    "Write a sample enquiry message (at least 15 characters, no real personal data)...",
  "contactPage.submitBtn": "Validate Demo Enquiry",
  "contactPage.errName": "Please enter a sample name (at least 2 characters).",
  "contactPage.errEmailRequired": "Please enter a sample email address.",
  "contactPage.errEmailInvalid": "Please enter a valid email address format.",
  "contactPage.errTopic": "Please select an enquiry topic.",
  "contactPage.errMessage": "Please enter a message of at least 15 characters.",
} as const;

export const publicMl: Record<keyof typeof publicEn, string> = {
  "home.heroSafety":
    "പ്രോട്ടോടൈപ്പ് ഡെമോ മോഡ് — സാങ്കൽപ്പിക മാതൃകാ ഡാറ്റ മാത്രം. യഥാർത്ഥ സ്ഥാപന വിവരങ്ങളോ റാങ്കിംഗുകളോ ഇല്ല.",
  "home.metricsAria": "പ്രോട്ടോടൈപ്പ് വ്യാപ്തി സൂചികകൾ",
  "home.modularBadge": "മോഡുലാർ ആർക്കിടെക്ചർ",
  "home.pillarActive": "സജീവം",
  "home.pillarOpen": "വർക്ക്സ്പേസ് തുറക്കുക",
  "home.pillarStudentTitle": "വിദ്യാർത്ഥി പോർട്ടൽ",
  "home.pillarStudentDesc":
    "ഹാജർ, ടൈംടേബിൾ, അസൈൻമെന്റുകൾ, പരീക്ഷകൾ, ഫലങ്ങൾ, അവധി അപേക്ഷകൾ, ഡെമോ AI സഹായി.",
  "home.pillarParentTitle": "രക്ഷാകർതൃ പോർട്ടൽ",
  "home.pillarParentDesc":
    "ബന്ധിപ്പിച്ച ഒരു സാങ്കൽപ്പിക വിദ്യാർത്ഥിയുടെ പുരോഗതിയും അറിയിപ്പുകളും മാത്രം കാണിക്കുന്ന പോർട്ടൽ.",
  "home.pillarFacultyTitle": "അധ്യാപക പോർട്ടൽ",
  "home.pillarFacultyDesc":
    "ചുമതലപ്പെടുത്തിയ ക്ലാസുകൾ, ഹാജർ രേഖപ്പെടുത്തൽ, പഠന സാമഗ്രികൾ, മാർക്ക് എൻട്രി, ഡെമോ AI സഹായി.",
  "home.pillarAdminTitle": "സെൻട്രൽ അഡ്മിൻ",
  "home.pillarAdminDesc":
    "പൈലറ്റ് വിഭാഗ ക്രമീകരണം, ഉപയോക്താക്കൾ, കോഴ്സുകൾ, പരീക്ഷകൾ, റിപ്പോർട്ടുകൾ, ഡെമോ CRUD.",
  "home.pillarLibraryTitle": "AI ഡിജിറ്റൽ ലൈബ്രറി",
  "home.pillarLibraryDesc":
    "റിസോഴ്സ് കാറ്റലോഗ്, മാതൃകാ PDF വ്യൂവർ, സേവ് ചെയ്ത പുസ്തകങ്ങൾ, മാതൃകാ AI റഫറൻസുകൾ.",
  "home.pillarLabTitle": "AI വെർച്വൽ ലാബ്",
  "home.pillarLabDesc":
    "പരീക്ഷണ കാറ്റലോഗും വാലിഡേഷനോടുകൂടിയ ഓംസ് ലോ സിമുലേറ്ററും (I = V / R).",
  "home.explorePilot": "പൈലറ്റ് പരിധി കാണുക",
  "home.viewAcademics": "അക്കാദമിക് രൂപരേഖ കാണുക",
  "home.demoFeedBadge": "ഡെമോ ഫീഡ്",
  "home.ctaBandTitle": "ഡെമോ മോഡിൽ ക്യാമ്പസ് വർക്ക്സ്പേസുകൾ പരീക്ഷിക്കാം",
  "home.ctaBandDesc":
    "വിദ്യാർത്ഥി, രക്ഷിതാവ്, അധ്യാപകൻ, അഡ്മിൻ, AI ലൈബ്രറി, വെർച്വൽ ലാബ് സൗകര്യങ്ങൾ കാണാൻ സാങ്കൽപ്പിക @demo.edu അക്കൗണ്ട് ഉപയോഗിച്ച് പ്രവേശിക്കുക.",
  "home.ctaEnquiry": "ഡെമോ അന്വേഷണ ഫോം",

  "about.eyebrow": "കുറിച്ച് · ഘട്ടം 1 പ്രോട്ടോടൈപ്പ്",
  "about.viewArchitecture": "സാങ്കേതിക ആർക്കിടെക്ചർ കാണുക",
  "about.policyTitle": "സുതാര്യതയും ഔദ്യോഗിക ഡാറ്റാ നയവും",
  "about.policyBody":
    "ഔദ്യോഗിക ചരിത്രം, റാങ്കിംഗുകൾ, അക്രഡിറ്റേഷൻ അവകാശവാദങ്ങൾ, ലോഗോകൾ, അധ്യാപകരുടെ പേരുകൾ, ഫീസ് അല്ലെങ്കിൽ നിയമങ്ങൾ എന്നിവയൊന്നും ഊഹിക്കാതെയാണ് {institution}, {university} എന്നിവയ്ക്കായുള്ള ഈ പ്രോട്ടോടൈപ്പ് നിർമ്മിച്ചിരിക്കുന്നത്. ബാക്കി വിവരങ്ങൾ docs/ASSUMPTIONS.md-ൽ രേഖപ്പെടുത്തിയിട്ടുണ്ട്.",
  "about.principle1Title": "ക്രമീകരിക്കാവുന്ന പൈലറ്റ് ആദ്യം",
  "about.principle1Desc":
    "വിഭാഗങ്ങളുടെ പേരുകൾ, കോഡുകൾ, കോഴ്സുകൾ, സെമസ്റ്ററുകൾ, അധ്യാപക വിവരങ്ങൾ എന്നിവ കേന്ദ്ര കോൺഫിഗറേഷൻ ഫയലുകളിലാണ് സൂക്ഷിക്കുന്നത്.",
  "about.principle2Title": "ഒരൊറ്റ മോഡുലാർ പ്ലാറ്റ്ഫോം",
  "about.principle2Desc":
    "പങ്കിട്ട ഡിസൈൻ സിസ്റ്റം ഉപയോഗിച്ച് ഒരൊറ്റ Next.js ആപ്ലിക്കേഷനിൽ പൊതുസൈറ്റും 4 പോർട്ടലുകളും AI ലൈബ്രറിയും വെർച്വൽ ലാബും പ്രവർത്തിക്കുന്നു.",
  "about.principle3Title": "സുരക്ഷിത ഡെമോ സംവിധാനം",
  "about.principle3Desc":
    "ഘട്ടം 1 പൂർണ്ണമായും സാങ്കൽപ്പിക ഡെമോ വിവരങ്ങൾ മാത്രമാണ് ഉപയോഗിക്കുന്നത്; പാസ്‌വേഡുകളോ വ്യക്തിഗത വിവരങ്ങളോ സൂക്ഷിക്കുന്നില്ല.",
  "about.principle4Title": "Supabase-ന് അനുയോജ്യമായ ഘടന",
  "about.principle4Desc":
    "ടൈപ്പ് ചെയ്ത സർവീസ് ഇന്റർഫേസുകൾ ഘട്ടം 2-ൽ Supabase, PostgreSQL, സെർവർ-സൈഡ് ഓതന്റിക്കേഷൻ, RLS എന്നിവയിലേക്ക് എളുപ്പത്തിൽ മാറ്റാൻ സഹായിക്കുന്നു.",
  "about.phasesTitle": "ഘട്ടം ഘട്ടമായുള്ള നിർമ്മാണ തന്ത്രം",
  "about.phasesDesc":
    "കൃത്യമായ മൈൽസ്റ്റോൺ പരിധികൾ ഓരോ ഘട്ടത്തിന്റെയും പുരോഗതിയും സുതാര്യതയും ഉറപ്പാക്കുന്നു.",
  "about.phase1Badge": "സജീവ പ്രോട്ടോടൈപ്പ്",
  "about.phase1Title": "ഘട്ടം 1 (നിലവിലുള്ളത്)",
  "about.phase1Desc":
    "സാങ്കൽപ്പിക ഡെമോ ഡാറ്റ മാത്രം ഉപയോഗിച്ച് ഇംഗ്ലീഷിലും മലയാളത്തിലും 63 പ്രധാന സ്ക്രീൻ മേഖലകളുള്ള ഇന്ററാക്ടീവ് ഫ്രണ്ട്എൻഡ് പ്രോട്ടോടൈപ്പ്.",
  "about.phase2Badge": "ബാക്ക്എൻഡ് മാറ്റം",
  "about.phase2Title": "ഘട്ടം 2 (ലക്ഷ്യം)",
  "about.phase2Desc":
    "സ്ഥിരീകരിച്ച സ്ഥാപന വിവരങ്ങൾ, Supabase + PostgreSQL ഡാറ്റാബേസ്, സെർവർ-സൈഡ് ഓതന്റിക്കേഷൻ, RLS സുരക്ഷാ നയങ്ങൾ.",
  "about.phase3Badge": "AI & ലാബുകൾ",
  "about.phase3Title": "ഭാവി വിപുലീകരണം",
  "about.phase3Desc":
    "ലൈസൻസുള്ള ലൈബ്രറി ഉള്ളടക്കത്തിൽ RAG സെർച്ച്, സ്ഥാപന അംഗീകാരമുള്ള വെർച്വൽ ലാബ് സംയോജനങ്ങൾ.",
  "about.exploreDepartments": "വിഭാഗങ്ങൾ കാണുക",
  "about.viewFaculty": "ഡെമോ അധ്യാപക ഡയറക്ടറി",
  "about.tryLogin": "ഡെമോ ലോഗിൻ പരീക്ഷിക്കുക",

  "departments.filterAria": "വിഭാഗങ്ങൾ ഫിൽട്ടർ ചെയ്യുക",
  "departments.filterAll": "എല്ലാം",
  "departments.filterPilot": "സജീവ പൈലറ്റ്",
  "departments.filterPlanned": "ഭാവി വിപുലീകരണം",
  "departments.noticeTitle": "ക്രമീകരിക്കാവുന്ന മാതൃകാ കോഡുകൾ",
  "departments.noticeBody":
    "{code} ഉൾപ്പെടെയുള്ള വിഭാഗ കോഡുകളും പഠന മേഖലകളും src/config/institution.ts, src/data/public-demo-data.ts എന്നിവിടങ്ങളിൽ നിന്ന് വരുന്ന എഡിറ്റ് ചെയ്യാവുന്ന മാതൃകകളാണ് — ഔദ്യോഗിക സർവ്വകലാശാല കോഡുകളല്ല.",
  "departments.sampleFocusAreas": "മാതൃകാ ശ്രദ്ധാ മേഖലകൾ",
  "departments.academicsOutline": "അക്കാദമിക് രൂപരേഖ",
  "departments.demoFaculty": "ഡെമോ അധ്യാപകർ",
  "departments.futureNote":
    "പൈലറ്റ് അംഗീകാരത്തിന് ശേഷം കൂടുതൽ വിഭാഗങ്ങളിലേക്ക് വ്യാപിപ്പിക്കാൻ തയ്യാറായ ടെംപ്ലേറ്റ്.",

  "academics.eyebrow": "അക്കാദമിക്സ് · ക്രമീകരിക്കാവുന്ന ടെംപ്ലേറ്റുകൾ",
  "academics.previewPortals": "റോൾ പോർട്ടലുകൾ കാണുക",
  "academics.noticeTitle": "ഔദ്യോഗിക നിയമങ്ങൾ അവകാശപ്പെടുന്നില്ല",
  "academics.noticeBody":
    "ക്രെഡിറ്റ് ഘടന, വിഷയ കോഡുകൾ, സിലബസ് PDF-കൾ, കുറഞ്ഞ ഹാജർ നിയമങ്ങൾ, GPA/CGPA സൂത്രവാക്യങ്ങൾ എന്നിവ ഘട്ടം 2-ന് മുമ്പ് സ്ഥാപനം നൽകുകയും സ്ഥിരീകരിക്കുകയും വേണം. താഴെയുള്ളവയെല്ലാം ക്രമീകരിക്കാവുന്ന ഡെമോ രൂപരേഖകളാണ്.",
  "academics.semTitle": "ക്രമീകരിക്കാവുന്ന 8-സെമസ്റ്റർ പൈലറ്റ് രൂപരേഖ (മാതൃക)",
  "academics.semDesc":
    "ഇലക്ട്രിക്കൽ വിഭാഗം പൈലറ്റ് ടെംപ്ലേറ്റിനുള്ള ഉദാഹരണ വിഷയങ്ങൾ. ഘട്ടം 2-ൽ ഔദ്യോഗിക സിലബസ് ഉപയോഗിച്ച് മാറ്റാം.",
  "academics.demoOutline": "ഡെമോ രൂപരേഖ",
  "academics.formulaTitle": "പങ്കിട്ട ഹാജർ സൂത്രവാക്യ മാനദണ്ഡം",
  "academics.formulaDesc":
    "എല്ലാ പോർട്ടലുകളും (വിദ്യാർത്ഥി, രക്ഷിതാവ്, അധ്യാപകൻ, അഡ്മിൻ) ഒരേ ക്ലാസ് ഡാറ്റാസെറ്റിൽ നിന്നാണ് ഹാജർ കണക്കാക്കുന്നത്.",
  "academics.formulaNote":
    "പൂജ്യം കൊണ്ട് ഹരിക്കുന്നത് തടയുന്ന src/lib/attendance.ts വഴിയാണ് കണക്കുകൂട്ടുന്നത്. ഔദ്യോഗിക കുറഞ്ഞ ഹാജർ പരിധി ക്രമീകരിക്കാവുന്നതാണ്.",
  "academics.sampleExample": "മാതൃകാ ഉദാഹരണം",
  "academics.sampleClasses": "{present} / {conducted} ക്ലാസുകൾ",

  "facultyDir.eyebrow": "സാങ്കൽപ്പിക ഡെമോ പ്രൊഫൈലുകൾ മാത്രം",
  "facultyDir.noticeTitle": "യഥാർത്ഥ അധ്യാപക വിവരങ്ങളല്ല",
  "facultyDir.noticeBody":
    "താഴെയുള്ള എല്ലാ പ്രൊഫൈലുകളും @demo.edu വിലാസങ്ങളുള്ള സാങ്കൽപ്പിക മാതൃകകളാണ്. യഥാർത്ഥ അധ്യാപക വിവരങ്ങൾ ഘട്ടം 2-ൽ സ്ഥിരീകരണത്തിന് ശേഷമേ ചേർക്കൂ.",
  "facultyDir.searchAria": "സാങ്കൽപ്പിക അധ്യാപക പ്രൊഫൈലുകൾ തിരയുക",
  "facultyDir.searchPlaceholder": "പേര്, റോൾ, അല്ലെങ്കിൽ വൈദഗ്ധ്യം തിരയുക...",
  "facultyDir.specAria": "വൈദഗ്ധ്യം അനുസരിച്ച് ഫിൽട്ടർ ചെയ്യുക",
  "facultyDir.allSpecs": "എല്ലാ വൈദഗ്ധ്യ മേഖലകളും",
  "facultyDir.emptyTitle": "അനുയോജ്യമായ സാങ്കൽപ്പിക പ്രൊഫൈലുകളില്ല",
  "facultyDir.emptyDesc": "തിരയൽ വാക്കുകൾ മായ്ക്കുകയോ 'എല്ലാ വൈദഗ്ധ്യ മേഖലകളും' തിരഞ്ഞെടുക്കുകയോ ചെയ്യുക.",
  "facultyDir.fictionalBadge": "സാങ്കൽപ്പിക ഡെമോ",

  "eventsDir.eyebrow": "ഡെമോ ഫീഡ് · സാങ്കൽപ്പിക ഉള്ളടക്കം",
  "eventsDir.noticeTitle": "മാതൃകാ ഉള്ളടക്കം മാത്രം",
  "eventsDir.noticeBody":
    "താഴെയുള്ള പരിപാടികളും ശിൽപ്പശാലകളും അറിയിപ്പുകളും പങ്കിട്ട ഡെമോ ഡാറ്റയിൽ (src/data/public-demo-data.ts) നിന്നുള്ള സാങ്കൽപ്പിക മാതൃകകളാണ്.",
  "eventsDir.filterAria": "പരിപാടികൾ വിഭാഗം അനുസരിച്ച് ഫിൽട്ടർ ചെയ്യുക",
  "eventsDir.filterAll": "എല്ലാം",
  "eventsDir.filterEvent": "പരിപാടികൾ",
  "eventsDir.filterWorkshop": "ശിൽപ്പശാലകൾ",
  "eventsDir.filterAnnouncement": "പ്രഖ്യാപനങ്ങൾ",
  "eventsDir.filterNotice": "അറിയിപ്പുകൾ",
  "eventsDir.searchAria": "ഡെമോ പരിപാടികളും അറിയിപ്പുകളും തിരയുക",
  "eventsDir.searchPlaceholder": "പരിപാടികളോ അറിയിപ്പുകളോ തിരയുക...",
  "eventsDir.emptyTitle": "അനുയോജ്യമായ ഡെമോ വിവരങ്ങളില്ല",
  "eventsDir.emptyDesc": "മറ്റൊരു വിഭാഗം തിരഞ്ഞെടുക്കുകയോ തിരയൽ മായ്ക്കുകയോ ചെയ്യുക.",
  "eventsDir.showAll": "എല്ലാ ഇനങ്ങളും കാണിക്കുക",
  "eventsDir.demoContentBadge": "ഡെമോ ഉള്ളടക്കം",

  "contactPage.eyebrow": "ഡെമോ ബന്ധപ്പെടൽ · വിവരങ്ങൾ സൂക്ഷിക്കുന്നില്ല",
  "contactPage.noticeTitle": "ഘട്ടം 1 ഡെമോ അന്വേഷണ അറിയിപ്പ്",
  "contactPage.noticeBody":
    "യഥാർത്ഥ വ്യക്തിഗത വിവരങ്ങളോ രഹസ്യ വിവരങ്ങളോ നൽകരുത്. ഈ ഫോം ബ്രൗസറിൽ വാലിഡേഷൻ മാത്രമാണ് നടത്തുന്നത് — സന്ദേശങ്ങൾ അയയ്ക്കുകയോ സൂക്ഷിക്കുകയോ ചെയ്യുന്നില്ല.",
  "contactPage.detailsTitle": "ക്യാമ്പസ് മാതൃകാ വിവരങ്ങൾ",
  "contactPage.detailsDesc":
    "ഔദ്യോഗിക വിലാസം, ഫോൺ നമ്പറുകൾ, ഇമെയിലുകൾ എന്നിവ ഘട്ടം 2-ൽ നൽകും.",
  "contactPage.addressLabel": "ക്യാമ്പസ് വിലാസം (മാതൃക)",
  "contactPage.addressPlaceholder":
    "ഘട്ടം 2-ൽ സ്ഥിരീകരിച്ച ഔദ്യോഗിക വിലാസം നൽകും.",
  "contactPage.emailRefLabel": "ഡെമോ റഫറൻസ് വിലാസം",
  "contactPage.emailRefNote": "പ്രവർത്തിക്കാത്ത മാതൃകാ വിലാസം മാത്രം.",
  "contactPage.noPhonesNote":
    "ഘട്ടം 1-ൽ ഔദ്യോഗിക ഫോൺ നമ്പറുകളോ സ്റ്റാഫ് ഇമെയിലുകളോ ചേർത്തിട്ടില്ല.",
  "contactPage.formTitle": "ഒരു ഡെമോ അന്വേഷണം അയയ്ക്കുക",
  "contactPage.formDesc":
    "ഡാറ്റയൊന്നും സമർപ്പിക്കാതെ ക്ലയന്റ്-സൈഡ് വാലിഡേഷനും സ്ഥിരീകരണ സന്ദേശവും പരിശോധിക്കുന്നു.",
  "contactPage.successTitle": "ഡെമോ അന്വേഷണം വാലിഡേറ്റ് ചെയ്തു (അയച്ചിട്ടില്ല)",
  "contactPage.successHeading": "നന്ദി — നിങ്ങളുടെ ഫോം ഡെമോ വാലിഡേഷൻ വിജയിച്ചു.",
  "contactPage.successBody":
    "യഥാർത്ഥ അന്വേഷണം അയയ്ക്കുകയോ സൂക്ഷിക്കുകയോ ചെയ്തിട്ടില്ല. വിവരങ്ങൾ ഉടൻ മായ്ച്ചു (പ്രിവ്യൂ റഫറൻസ്: {ref}).",
  "contactPage.nameLabel": "നിങ്ങളുടെ പേര് (സാങ്കൽപ്പികം)",
  "contactPage.namePlaceholder": "ഡെമോ സന്ദർശകൻ",
  "contactPage.emailLabel": "മാതൃകാ ഇമെയിൽ",
  "contactPage.emailPlaceholder": "visitor@demo.edu",
  "contactPage.topicLabel": "അന്വേഷണ വിഷയം",
  "contactPage.topicPilot": "പൈലറ്റ് വിഭാഗ അവലോകനം (ഡെമോ)",
  "contactPage.topicAcademics": "അക്കാദമിക് ടെംപ്ലേറ്റ് അഭിപ്രായം",
  "contactPage.topicPortal": "റോൾ പോർട്ടലുകളും ഡെമോ ലോഗിനും",
  "contactPage.topicGeneral": "പൊതുവായ പ്രോട്ടോടൈപ്പ് അഭിപ്രായം",
  "contactPage.messageLabel": "ഡെമോ സന്ദേശം",
  "contactPage.messagePlaceholder":
    "ഒരു മാതൃകാ സന്ദേശം എഴുതുക (കുറഞ്ഞത് 15 അക്ഷരങ്ങൾ, വ്യക്തിഗത വിവരങ്ങൾ ഒഴിവാക്കുക)...",
  "contactPage.submitBtn": "ഡെമോ അന്വേഷണം പരിശോധിക്കുക",
  "contactPage.errName": "ദയവായി ഒരു മാതൃകാ പേര് നൽകുക (കുറഞ്ഞത് 2 അക്ഷരങ്ങൾ).",
  "contactPage.errEmailRequired": "ദയവായി ഒരു മാതൃകാ ഇമെയിൽ വിലാസം നൽകുക.",
  "contactPage.errEmailInvalid": "ദയവായി സാധുവായ ഇമെയിൽ വിലാസം നൽകുക.",
  "contactPage.errTopic": "ദയവായി ഒരു വിഷയം തിരഞ്ഞെടുക്കുക.",
  "contactPage.errMessage": "ദയവായി കുറഞ്ഞത് 15 അക്ഷരങ്ങളുള്ള സന്ദേശം നൽകുക.",
};
