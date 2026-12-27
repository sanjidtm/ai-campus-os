export type LibraryResourceKind = "pdf" | "notes" | "reference" | "lab_manual";

export type LibraryLanguage = "English" | "Malayalam" | "Bilingual";

export interface LibrarySamplePage {
  pageNumber: number;
  heading: string;
  body: string;
  keywords: readonly string[];
}

export interface LibraryResourceItem {
  id: string;
  title: string;
  authorLabel: string;
  subjectCode: string;
  departmentCode: string;
  semesterLabel: string;
  resourceType: LibraryResourceKind;
  language: LibraryLanguage;
  availabilityLabel: "Available (Demo)" | "Reference Only (Demo)" | "Admin Draft (Demo)";
  summary: string;
  chapters: readonly string[];
  pages: readonly LibrarySamplePage[];
  sourceOrigin: "seed" | "admin_metadata";
  isFictionalSample: true;
}

export interface LibraryCitation {
  resourceId: string;
  resourceTitle: string;
  pageNumber: number;
  sectionHeading: string;
}

export interface LibraryChatMessage {
  id: string;
  sender: "user" | "assistant";
  text: string;
  citations: readonly LibraryCitation[];
  timestamp: string;
  matched: boolean;
}

export interface LibraryBookmarkedPage {
  resourceId: string;
  pageNumber: number;
  sectionHeading: string;
  savedAt: string;
}

export interface LibraryPageNote {
  resourceId: string;
  pageNumber: number;
  note: string;
  updatedAt: string;
}

export interface LibraryHistoryEntry {
  resourceId: string;
  lastPage: number;
  totalPages: number;
  visitedAt: string;
}

export interface PersistedLibraryState {
  bookmarkedResourceIds: string[];
  readingListIds: string[];
  bookmarkedPages: LibraryBookmarkedPage[];
  pageNotes: LibraryPageNote[];
  readingHistory: LibraryHistoryEntry[];
  chatMessages: LibraryChatMessage[];
}
