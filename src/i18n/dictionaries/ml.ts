import type { Dictionary } from "./en";
import { sharedMl } from "./modules/shared";
import { authMl } from "./modules/auth";
import { publicMl } from "./modules/public";
import { studentMl } from "./modules/student";
import { parentMl } from "./modules/parent";
import { facultyMl } from "./modules/faculty";
import { adminMl } from "./modules/admin";
import { libraryMl } from "./modules/library";
import { virtualLabMl } from "./modules/virtual-lab";
import { editorialMl } from "./modules/editorial";

export const mlDictionary: Dictionary = {
  ...sharedMl,
  ...authMl,
  ...publicMl,
  ...studentMl,
  ...parentMl,
  ...facultyMl,
  ...adminMl,
  ...libraryMl,
  ...virtualLabMl,
  ...editorialMl,
  "common.demoMode": "ഡെമോ മോഡ്",
  "common.demoNotice":
    "സാങ്കൽപ്പിക ഡെമോ പരിസ്ഥിതി മാത്രം — യഥാർത്ഥ വിദ്യാർത്ഥി, അധ്യാപക, പണമടവ് അല്ലെങ്കിൽ സർവ്വകലാശാല വിവരങ്ങൾ ഇവിടെയില്ല.",
  "common.resetPreferences": "ഡെമോ റീസെറ്റ്",
  "common.resetConfirmed": "ഡെമോ സെഷനും ക്രമീകരണങ്ങളും റീസെറ്റ് ചെയ്തു.",
  "common.switchThemeLight": "ലൈറ്റ് തീമിലേക്ക് മാറുക",
  "common.switchThemeDark": "ഡാർക്ക് തീമിലേക്ക് മാറുക",
  "common.openMenu": "നാവിഗേഷൻ മെനു തുറക്കുക",
  "common.closeMenu": "നാവിഗേഷൻ മെനു അടയ്ക്കുക",
  "common.collapseSidebar": "സൈഡ്ബാർ ചുരുക്കുക",
  "common.expandSidebar": "സൈഡ്ബാർ വികസിപ്പിക്കുക",
  "common.pilotContext": "പൈലറ്റ് വിഭാഗം",
  "common.configurable": "ക്രമീകരിക്കാവുന്നത്",
  "common.completed": "പൂർത്തിയായി",
  "common.inProgress": "പുരോഗമിക്കുന്നു",
  "common.planned": "ആസൂത്രണം ചെയ്തത്",
  "common.milestoneLabel": "മൈൽസ്റ്റോൺ 8 · ഭാഷാന്തരവും മൊബൈൽ പരിഷ്കരണവും",
  "common.activeSection": "അടിത്തറയും പൊതുസൈറ്റും",
  "common.authSection": "ഡെമോ ഓതന്റിക്കേഷൻ",
  "common.rolePortalSection": "നിങ്ങളുടെ ഡെമോ പോർട്ടലുകൾ",
  "common.plannedSection": "സംരക്ഷിത ഷെല്ലുകളും റോഡ്മാപ്പും",
  "common.signIn": "ഡെമോ ലോഗിൻ",
  "common.signOut": "സൈൻ ഔട്ട്",
  "common.switchRole": "റോൾ മാറ്റുക",
  "common.signedOut": "സൈൻ ഔട്ട് ചെയ്തു",
  "common.activeRole": "സജീവ റോൾ",

  "role.student": "വിദ്യാർത്ഥി",
  "role.parent": "രക്ഷിതാവ്",
  "role.faculty": "അധ്യാപകൻ",
  "role.admin": "അഡ്മിൻ",

  "publicNav.home": "ഹോം",
  "publicNav.about": "കുറിച്ച്",
  "publicNav.departments": "വിഭാഗങ്ങൾ",
  "publicNav.academics": "അക്കാദമിക്സ്",
  "publicNav.faculty": "അധ്യാപകർ",
  "publicNav.events": "പരിപാടികൾ",
  "publicNav.contact": "ബന്ധപ്പെടുക",

  "home.eyebrow": "ക്രമീകരിക്കാവുന്ന സ്മാർട്ട് ക്യാമ്പസ് പ്രോട്ടോടൈപ്പ് · ഘട്ടം 1",
  "home.title": "ഒരു ക്യാമ്പസ്. ഒരു പ്ലാറ്റ്ഫോം. പൂർണ്ണ ഓട്ടോമേഷൻ.",
  "home.subtitle":
    "വിദ്യാർത്ഥികൾ, രക്ഷിതാക്കൾ, അധ്യാപകർ, അഡ്മിൻമാർ എന്നിവർക്കായുള്ള ഏകീകൃത പോർട്ടലുകളും AI ലൈബ്രറിയും വെർച്വൽ ലാബും ഒന്നിക്കുന്ന ഫ്രണ്ട്എൻഡ് പ്രോട്ടോടൈപ്പ്.",
  "home.ctaLogin": "ഡെമോ ലോഗിൻ",
  "home.ctaRole": "റോൾ തിരഞ്ഞെടുക്കുക",
  "home.ctaDepartments": "വിഭാഗങ്ങൾ കാണുക",
  "home.pillarsTitle": "ഏകീകൃത ക്യാമ്പസ് സംവിധാനം",
  "home.pillarsSubtitle":
    "ഇംഗ്ലീഷിലും മലയാളത്തിലും ഡെസ്ക്ടോപ്പ്, ടാബ്ലെറ്റ്, മൊബൈൽ സ്ക്രീനുകളിൽ പ്രവർത്തിക്കുന്ന ഒറ്റ പ്ലാറ്റ്ഫോം.",
  "home.pilotTitle": "പൈലറ്റ് വിഭാഗം",
  "home.eventsTitle": "സമീപകാല ഡെമോ പരിപാടികളും അറിയിപ്പുകളും",
  "home.eventsSubtitle":
    "പങ്കിട്ട ഡെമോ ഡാറ്റയിൽ നിന്നുള്ള സാങ്കൽപ്പിക മാതൃകകൾ.",
  "home.viewAllEvents": "എല്ലാ പരിപാടികളും കാണുക",

  "about.title": "AI Campus OS-നെ കുറിച്ച്",
  "about.subtitle":
    "കാലിക്കറ്റ് സർവകലാശാലയിലെ ഇൻസ്റ്റിറ്റ്യൂട്ട് ഓഫ് എഞ്ചിനീയറിംഗ് ആൻഡ് ടെക്നോളജിക്കായുള്ള ഘട്ടം 1 പ്രോട്ടോടൈപ്പ്.",

  "departments.title": "വിഭാഗങ്ങളും പൈലറ്റ് പരിധിയും",
  "departments.subtitle":
    "ഇലക്ട്രിക്കൽ വിഭാഗമാണ് നിലവിലെ ക്രമീകരിക്കാവുന്ന പൈലറ്റ്; മറ്റ് വിഭാഗങ്ങൾ ഭാവി ഘട്ടങ്ങൾക്കായി തയ്യാറാക്കിയിരിക്കുന്നു.",

  "academics.title": "അക്കാദമിക്സും പ്രോഗ്രാമുകളും",
  "academics.subtitle":
    "സെമസ്റ്ററുകൾ, വിഷയങ്ങൾ, ലാബുകൾ, ഹാജർ ഫോർമുല എന്നിവയുടെ ക്രമീകരിക്കാവുന്ന മാതൃകാ ഘടന.",

  "faculty.title": "അധ്യാപക ഡയറക്ടറി (ഡെമോ)",
  "faculty.subtitle":
    "പൂർണ്ണമായും സാങ്കൽപ്പിക ഡെമോ പ്രൊഫൈലുകൾ മാത്രം ഉപയോഗിച്ചുള്ള തിരയാവുന്ന ഡയറക്ടറി.",

  "events.title": "പരിപാടികളും അറിയിപ്പുകളും",
  "events.subtitle":
    "പങ്കിട്ട ഡെമോ ഡാറ്റയിൽ നിന്നുള്ള ഫിൽട്ടർ ചെയ്യാവുന്ന പരിപാടികളും ശിൽപ്പശാലകളും അറിയിപ്പുകളും.",

  "contact.title": "ബന്ധപ്പെടലും ഡെമോ അന്വേഷണവും",
  "contact.subtitle":
    "സാങ്കൽപ്പിക കോൺടാക്ട് വിവരങ്ങളും വാലിഡേഷനോടുകൂടിയ ഡെമോ ഫോമും. ഘട്ടം 1-ൽ യഥാർത്ഥ സന്ദേശങ്ങൾ അയയ്ക്കുന്നില്ല.",

  "auth.demoGuardNotice":
    "ഇത് ഡെമോയ്ക്കായുള്ള ക്ലയന്റ്-സൈഡ് റൂട്ടിംഗ് മാത്രമാണ് — യഥാർത്ഥ പ്രൊഡക്ഷൻ സുരക്ഷയല്ല. Phase 2-ൽ സെർവർ-സൈഡ് RLS ഉപയോഗിക്കണം.",
  "auth.redirectingToLogin": "ഡെമോ സൈൻ ഇൻ പേജിലേക്ക് മാറ്റുന്നു...",
  "auth.signInRequiredTitle": "ഡെമോ സൈൻ ഇൻ ആവശ്യമാണ്",
  "auth.signInRequiredDesc":
    "ഈ സംരക്ഷിത ഷെൽ കാണാൻ ഒരു സാങ്കൽപ്പിക ഡെമോ സെഷൻ തിരഞ്ഞെടുക്കുക.",
  "auth.accessDeniedTitle": "പ്രവേശനം നിരസിച്ചു (ഡെമോ ഗാർഡ്)",
  "auth.accessDeniedDesc":
    "നിങ്ങളുടെ നിലവിലെ സാങ്കൽപ്പിക റോളിന് ഈ പോർട്ടൽ ഷെല്ലിലേക്ക് പ്രവേശനമില്ല.",
  "auth.returnToMyPortal": "എന്റെ പോർട്ടലിലേക്ക് മടങ്ങുക",
  "auth.noPasswordStored":
    "പാസ്‌വേഡുകളോ ടോക്കണുകളോ രഹസ്യ കീകളോ വ്യക്തിഗത വിവരങ്ങളോ localStorage-ൽ സൂക്ഷിക്കുന്നില്ല.",

  "nav.overview": "പൊതു ഹോം",
  "nav.designSystem": "ഡിസൈൻ സിസ്റ്റം",
  "nav.architecture": "ആർക്കിടെക്ചറും പ്ലാനും",
  "nav.login": "ഡെമോ ലോഗിൻ",
  "nav.selectRole": "റോൾ തിരഞ്ഞെടുക്കുക",
  "nav.forgotPassword": "പാസ്‌വേഡ് മറന്നു",
  "nav.resetPassword": "പാസ്‌വേഡ് റീസെറ്റ്",
  "nav.auth": "ഡെമോ ലോഗിൻ",
  "nav.publicSite": "പൊതു വെബ്സൈറ്റ്",
  "nav.studentPortal": "വിദ്യാർത്ഥി പോർട്ടൽ",
  "nav.parentPortal": "രക്ഷാകർതൃ പോർട്ടൽ",
  "nav.facultyPortal": "അധ്യാപക പോർട്ടൽ",
  "nav.adminPortal": "അഡ്മിൻ പോർട്ടൽ",
  "nav.aiLibrary": "AI ഡിജിറ്റൽ ലൈബ്രറി",
  "nav.virtualLab": "AI വെർച്വൽ ലാബ്",

  "studentNav.dashboard": "ഡാഷ്ബോർഡ്",
  "studentNav.profile": "പ്രൊഫൈൽ",
  "studentNav.attendance": "ഹാജർ",
  "studentNav.timetable": "ടൈംടേബിൾ",
  "studentNav.subjects": "വിഷയങ്ങൾ",
  "studentNav.assignments": "അസൈൻമെന്റുകൾ",
  "studentNav.materials": "പഠന സാമഗ്രികൾ",
  "studentNav.examinations": "പരീക്ഷകൾ",
  "studentNav.results": "ഫലങ്ങൾ",
  "studentNav.leave": "അവധി അപേക്ഷകൾ",
  "studentNav.notifications": "അറിയിപ്പുകൾ",
  "studentNav.aiAssistant": "AI സഹായി (ഡെമോ)",

  "parentNav.dashboard": "ഡാഷ്ബോർഡ്",
  "parentNav.attendance": "ഹാജർ വിവരങ്ങൾ",
  "parentNav.performance": "പ്രകടനം & ഫലങ്ങൾ",
  "parentNav.fees": "ഫീസ് നില (ഡെമോ)",
  "parentNav.notices": "അറിയിപ്പുകൾ",
  "parentNav.messages": "അധ്യാപക സന്ദേശങ്ങൾ",

  "facultyNav.dashboard": "ഡാഷ്ബോർഡ്",
  "facultyNav.classes": "എന്റെ ക്ലാസുകൾ",
  "facultyNav.attendance": "ഹാജർ രേഖപ്പെടുത്തുക",
  "facultyNav.timetable": "ടൈംടേബിൾ",
  "facultyNav.students": "വിദ്യാർത്ഥികൾ",
  "facultyNav.assignments": "അസൈൻമെന്റുകൾ",
  "facultyNav.materials": "പഠന സാമഗ്രികൾ",
  "facultyNav.marksExams": "മാർക്കും പരീക്ഷകളും",
  "facultyNav.aiAssistant": "AI സഹായി (ഡെമോ)",

  "adminNav.dashboard": "ഡാഷ്ബോർഡ്",
  "adminNav.users": "ഉപയോക്താക്കൾ",
  "adminNav.students": "വിദ്യാർത്ഥികൾ",
  "adminNav.faculty": "അധ്യാപകർ",
  "adminNav.departments": "വിഭാഗങ്ങൾ",
  "adminNav.coursesSubjects": "കോഴ്സുകളും വിഷയങ്ങളും",
  "adminNav.attendance": "ഹാജർ അവലോകനം",
  "adminNav.timetable": "ടൈംടേബിൾ",
  "adminNav.examinations": "പരീക്ഷകൾ",
  "adminNav.library": "ലൈബ്രറി മെറ്റാ (ഡെമോ)",
  "adminNav.virtualLab": "വെർച്വൽ ലാബ് മെറ്റാ",
  "adminNav.settingsReports": "ക്രമീകരണങ്ങളും റിപ്പോർട്ടുകളും",

  "libraryNav.home": "ലൈബ്രറി ഹോം",
  "libraryNav.catalogue": "കാറ്റലോഗ്",
  "libraryNav.pdfViewer": "മാതൃകാ PDF വ്യൂവർ",
  "libraryNav.aiChat": "സാമ്പിൾ AI ചാറ്റ്",
  "libraryNav.myLibrary": "എന്റെ ലൈബ്രറി",

  "labNav.home": "വെർച്വൽ ലാബ് ഹോം",
  "labNav.experiments": "പരീക്ഷണങ്ങൾ",
  "labNav.ohmsLaw": "ഓംസ് ലോ സിമുലേറ്റർ",
  "labNav.observations": "നിരീക്ഷണങ്ങൾ",
  "labNav.reports": "ലാബ് റിപ്പോർട്ട്",
  "labNav.progress": "പുരോഗതി",

  "overview.eyebrow": "ഘട്ടം 1 · അടിത്തറ",
  "overview.title": "AI Campus OS",
  "overview.subtitle":
    "ഒരു ക്യാമ്പസ്. ഒരു പ്ലാറ്റ്ഫോം. പൂർണ്ണ ഓട്ടോമേഷൻ. കാലിക്കറ്റ് സർവകലാശാലയിലെ ഇൻസ്റ്റിറ്റ്യൂട്ട് ഓഫ് എഞ്ചിനീയറിംഗ് ആൻഡ് ടെക്നോളജിക്കായുള്ള ഫ്രണ്ട്എൻഡ് അടിത്തറ.",
  "overview.ctaDesignSystem": "ഡിസൈൻ സിസ്റ്റം കാണുക",
  "overview.ctaArchitecture": "ആർക്കിടെക്ചറും 63-സ്ക്രീൻ പ്ലാനും",
  "overview.statMilestones": "മൈൽസ്റ്റോൺ പുരോഗതി",
  "overview.statScreens": "ആസൂത്രണം ചെയ്ത സ്ക്രീനുകൾ",
  "overview.statLanguages": "പിന്തുണയ്ക്കുന്ന ഭാഷകൾ",
  "overview.statPilot": "പൈലറ്റ് വിഭാഗം",
  "overview.foundationTitle": "അടിത്തറയും ഓതന്റിക്കേഷൻ പുരോഗതിയും",
  "overview.foundationDesc":
    "പങ്കിട്ട ലേഔട്ട്, നിറ സംവിധാനം, ആക്സസിബിൾ UI ഘടകങ്ങൾ, ഡെമോ ലോഗിൻ, റോൾ ഷെല്ലുകൾ.",
  "overview.pilotTitle": "ക്രമീകരിക്കാവുന്ന പൈലറ്റ് കോൺഫിഗറേഷൻ",
  "overview.pilotDesc":
    "സ്ഥാപനത്തിന്റെയും വിഭാഗത്തിന്റെയും വിവരങ്ങൾ ഒറ്റ കോൺഫിഗറേഷൻ ഫയലിൽ നിന്ന് ലോഡ് ചെയ്യുന്നു.",
  "overview.roadmapTitle": "മൈൽസ്റ്റോൺ റോഡ്മാപ്പ്",
  "overview.roadmapDesc":
    "മൈൽസ്റ്റോൺ 1–3 നടപ്പാക്കിയിരിക്കുന്നു. അനുമതിക്ക് ശേഷം മാത്രമേ അടുത്ത ഘട്ടങ്ങൾ ആരംഭിക്കൂ.",

  "footer.disclaimer":
    "സാങ്കൽപ്പിക ഡെമോ ഡാറ്റ ഉപയോഗിക്കുന്ന ഘട്ടം 1 പ്രോട്ടോടൈപ്പ് മാത്രം. ഇത് ഔദ്യോഗിക സർവകലാശാല ലോഗോ അല്ല.",
};
