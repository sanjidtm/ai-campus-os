"use client";

import * as React from "react";
import { SITE_CONFIG } from "@/config/site";
import {
  INITIAL_LIBRARY_CHAT_MESSAGES,
  SEED_LIBRARY_RESOURCES,
} from "@/data/library-demo-data";
import { usePortalData } from "@/features/portal/portal-data-provider";
import type {
  LibraryChatMessage,
  LibraryCitation,
  LibraryResourceItem,
  PersistedLibraryState,
} from "@/types";

const DEFAULT_LIBRARY_STATE: PersistedLibraryState = {
  bookmarkedResourceIds: ["lib-sample-01"],
  readingListIds: ["lib-sample-02"],
  bookmarkedPages: [
    {
      resourceId: "lib-sample-01",
      pageNumber: 3,
      sectionHeading: "3. Thevenin Equivalent Basics",
      savedAt: "Seed Demo Bookmark",
    },
  ],
  pageNotes: [],
  readingHistory: [
    {
      resourceId: "lib-sample-01",
      lastPage: 2,
      totalPages: 4,
      visitedAt: "Seed Demo Session",
    },
  ],
  chatMessages: [...INITIAL_LIBRARY_CHAT_MESSAGES],
};

function readLibraryStorage(): PersistedLibraryState | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = window.localStorage.getItem(SITE_CONFIG.libraryStateStorageKey);
    if (!raw) return null;
    const parsed: unknown = JSON.parse(raw);
    if (!parsed || typeof parsed !== "object") return null;
    return parsed as PersistedLibraryState;
  } catch {
    return null;
  }
}

function writeLibraryStorage(state: PersistedLibraryState): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(
      SITE_CONFIG.libraryStateStorageKey,
      JSON.stringify(state)
    );
  } catch {
    // Ignore storage errors
  }
}

export function clearLibraryStorage(): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.removeItem(SITE_CONFIG.libraryStateStorageKey);
  } catch {
    // Ignore storage errors
  }
}

interface LibraryDataContextValue {
  resources: LibraryResourceItem[];
  state: PersistedLibraryState;
  getResourceById: (id: string) => LibraryResourceItem | undefined;
  toggleBookmarkResource: (resourceId: string) => void;
  toggleReadingList: (resourceId: string) => void;
  toggleBookmarkPage: (
    resourceId: string,
    pageNumber: number,
    sectionHeading: string
  ) => void;
  savePageNote: (resourceId: string, pageNumber: number, note: string) => void;
  recordReadingVisit: (
    resourceId: string,
    pageNumber: number,
    totalPages: number
  ) => void;
  askSampleLibraryChat: (question: string) => void;
  resetLibraryData: () => void;
}

const LibraryDataContext = React.createContext<LibraryDataContextValue | null>(null);

export function LibraryDataProvider({ children }: { children: React.ReactNode }) {
  const { data: portalData } = usePortalData();
  const [state, setState] = React.useState<PersistedLibraryState>(
    DEFAULT_LIBRARY_STATE
  );

  React.useEffect(() => {
    const stored = readLibraryStorage();
    if (stored) {
      setState({
        bookmarkedResourceIds: stored.bookmarkedResourceIds ?? [],
        readingListIds: stored.readingListIds ?? [],
        bookmarkedPages: stored.bookmarkedPages ?? [],
        pageNotes: stored.pageNotes ?? [],
        readingHistory: stored.readingHistory ?? [],
        chatMessages:
          stored.chatMessages && stored.chatMessages.length > 0
            ? stored.chatMessages
            : [...INITIAL_LIBRARY_CHAT_MESSAGES],
      });
    }
  }, []);

  // Merge original rich seed resources with Admin /admin/library metadata CRUD items live.
  const resources = React.useMemo<LibraryResourceItem[]>(() => {
    const adminExtras: LibraryResourceItem[] = portalData.libraryMetadata.map(
      (meta) => ({
        id: meta.id,
        title: meta.title,
        authorLabel: meta.authorLabel,
        subjectCode: meta.subjectCode,
        departmentCode: "PILOT-EE",
        semesterLabel: "S4 · Demo",
        resourceType: meta.resourceType,
        language: "English",
        availabilityLabel:
          meta.status === "catalogued_demo"
            ? "Available (Demo)"
            : "Admin Draft (Demo)",
        summary:
          "Catalogue record synced live from Central Admin Library Metadata (/admin/library).",
        chapters: ["1. Admin Metadata Overview"],
        pages: [
          {
            pageNumber: 1,
            heading: "1. Admin Metadata Overview",
            body: `Original placeholder viewer page generated from Central Admin metadata entry "${meta.title}" (${meta.subjectCode}) by ${meta.authorLabel}. Replace with licensed institutional documents in Phase 2.`,
            keywords: [
              meta.title.toLowerCase(),
              meta.subjectCode.toLowerCase(),
              meta.resourceType,
            ],
          },
        ],
        sourceOrigin: "admin_metadata",
        isFictionalSample: true,
      })
    );

    return [...SEED_LIBRARY_RESOURCES, ...adminExtras];
  }, [portalData.libraryMetadata]);

  const persist = React.useCallback(
    (updater: (prev: PersistedLibraryState) => PersistedLibraryState) => {
      setState((prev) => {
        const next = updater(prev);
        writeLibraryStorage(next);
        return next;
      });
    },
    []
  );

  const getResourceById = React.useCallback(
    (id: string) => resources.find((item) => item.id === id),
    [resources]
  );

  const toggleBookmarkResource = React.useCallback(
    (resourceId: string) =>
      persist((prev) => {
        const exists = prev.bookmarkedResourceIds.includes(resourceId);
        return {
          ...prev,
          bookmarkedResourceIds: exists
            ? prev.bookmarkedResourceIds.filter((id) => id !== resourceId)
            : [resourceId, ...prev.bookmarkedResourceIds],
        };
      }),
    [persist]
  );

  const toggleReadingList = React.useCallback(
    (resourceId: string) =>
      persist((prev) => {
        const exists = prev.readingListIds.includes(resourceId);
        return {
          ...prev,
          readingListIds: exists
            ? prev.readingListIds.filter((id) => id !== resourceId)
            : [resourceId, ...prev.readingListIds],
        };
      }),
    [persist]
  );

  const toggleBookmarkPage = React.useCallback(
    (resourceId: string, pageNumber: number, sectionHeading: string) =>
      persist((prev) => {
        const exists = prev.bookmarkedPages.some(
          (p) => p.resourceId === resourceId && p.pageNumber === pageNumber
        );
        return {
          ...prev,
          bookmarkedPages: exists
            ? prev.bookmarkedPages.filter(
                (p) => !(p.resourceId === resourceId && p.pageNumber === pageNumber)
              )
            : [
                {
                  resourceId,
                  pageNumber,
                  sectionHeading,
                  savedAt: "Just now (Demo)",
                },
                ...prev.bookmarkedPages,
              ],
        };
      }),
    [persist]
  );

  const savePageNote = React.useCallback(
    (resourceId: string, pageNumber: number, note: string) =>
      persist((prev) => {
        const trimmed = note.trim();
        const others = prev.pageNotes.filter(
          (n) => !(n.resourceId === resourceId && n.pageNumber === pageNumber)
        );
        if (!trimmed) {
          return { ...prev, pageNotes: others };
        }
        return {
          ...prev,
          pageNotes: [
            { resourceId, pageNumber, note: trimmed, updatedAt: "Just now (Demo)" },
            ...others,
          ],
        };
      }),
    [persist]
  );

  const recordReadingVisit = React.useCallback(
    (resourceId: string, pageNumber: number, totalPages: number) =>
      persist((prev) => {
        const others = prev.readingHistory.filter((h) => h.resourceId !== resourceId);
        return {
          ...prev,
          readingHistory: [
            {
              resourceId,
              lastPage: pageNumber,
              totalPages,
              visitedAt: "Just now (Demo)",
            },
            ...others,
          ].slice(0, 12),
        };
      }),
    [persist]
  );

  const askSampleLibraryChat = React.useCallback(
    (question: string) => {
      const clean = question.trim();
      if (!clean) return;
      const lower = clean.toLowerCase();
      const tokens = lower
        .replace(/[^a-z0-9\s=/-]/g, " ")
        .split(/\s+/)
        .filter((word) => word.length >= 3);

      let bestMatch: {
        resource: LibraryResourceItem;
        page: LibraryResourceItem["pages"][number];
        score: number;
      } | null = null;

      for (const resource of resources) {
        for (const page of resource.pages) {
          let score = 0;
          for (const kw of page.keywords) {
            if (lower.includes(kw)) score += 3;
          }
          const haystack = `${page.heading} ${page.body} ${resource.title}`.toLowerCase();
          for (const tok of tokens) {
            if (haystack.includes(tok)) score += 1;
          }
          if (score > (bestMatch?.score ?? 0)) {
            bestMatch = { resource, page, score };
          }
        }
      }

      const userMessage: LibraryChatMessage = {
        id: `lib-u-${Date.now()}`,
        sender: "user",
        text: clean,
        citations: [],
        timestamp: "Just now",
        matched: true,
      };

      let assistantMessage: LibraryChatMessage;
      if (bestMatch && bestMatch.score >= 3) {
        const citation: LibraryCitation = {
          resourceId: bestMatch.resource.id,
          resourceTitle: bestMatch.resource.title,
          pageNumber: bestMatch.page.pageNumber,
          sectionHeading: bestMatch.page.heading,
        };
        assistantMessage = {
          id: `lib-a-${Date.now() + 1}`,
          sender: "assistant",
          text: `[SAMPLE DEMO ANSWER — Not Live AI / RAG] Matched from original sample text: ${bestMatch.page.body}`,
          citations: [citation],
          timestamp: "Canned Match",
          matched: true,
        };
      } else {
        assistantMessage = {
          id: `lib-a-${Date.now() + 1}`,
          sender: "assistant",
          text: "[SAMPLE DEMO ANSWER — Not Live AI / RAG] Sorry — this sample library prototype cannot answer that question yet because it only performs basic keyword matching over the original Milestone 6 demo notes (no live LLM, vector search, or RAG is connected). Try asking about Thevenin, superposition, back EMF, Wheatstone bridge, or Ohm's Law.",
          citations: [],
          timestamp: "No Match",
          matched: false,
        };
      }

      persist((prev) => ({
        ...prev,
        chatMessages: [...prev.chatMessages, userMessage, assistantMessage],
      }));
    },
    [persist, resources]
  );

  const resetLibraryData = React.useCallback(() => {
    clearLibraryStorage();
    setState(DEFAULT_LIBRARY_STATE);
  }, []);

  const value = React.useMemo<LibraryDataContextValue>(
    () => ({
      resources,
      state,
      getResourceById,
      toggleBookmarkResource,
      toggleReadingList,
      toggleBookmarkPage,
      savePageNote,
      recordReadingVisit,
      askSampleLibraryChat,
      resetLibraryData,
    }),
    [
      resources,
      state,
      getResourceById,
      toggleBookmarkResource,
      toggleReadingList,
      toggleBookmarkPage,
      savePageNote,
      recordReadingVisit,
      askSampleLibraryChat,
      resetLibraryData,
    ]
  );

  return (
    <LibraryDataContext.Provider value={value}>
      {children}
    </LibraryDataContext.Provider>
  );
}

export function useLibraryData(): LibraryDataContextValue {
  const context = React.useContext(LibraryDataContext);
  if (!context) {
    throw new Error("useLibraryData must be used inside LibraryDataProvider");
  }
  return context;
}
