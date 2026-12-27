"use client";

import Link from "next/link";
import { Bookmark, Clock, FileText, ListChecks, RotateCcw, Trash2 } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button, buttonClasses } from "@/components/ui/button";
import { DemoModeBanner } from "@/components/shared/demo-mode-banner";
import { EmptyState } from "@/components/shared/empty-state";
import { PageHeader } from "@/components/shared/page-header";
import { SectionCard } from "@/components/shared/section-card";
import { RouteGuard } from "@/features/auth/route-guard";
import { useLibraryData } from "@/features/library/library-data-provider";

const LIBRARY_ROLES = ["student", "faculty", "admin"] as const;

export function LibraryMyLibraryView() {
  return (
    <RouteGuard route="/library/my-library" routeTitle="My Library" allowedRoles={LIBRARY_ROLES}>
      <LibraryMyLibraryContent />
    </RouteGuard>
  );
}

function LibraryMyLibraryContent() {
  const {
    state,
    getResourceById,
    toggleBookmarkResource,
    toggleReadingList,
    toggleBookmarkPage,
    savePageNote,
    resetLibraryData,
  } = useLibraryData();

  return (
    <div className="flex flex-col gap-6">
      <DemoModeBanner />

      <PageHeader
        eyebrow="Saved Demo Library State"
        title="My Library"
        description="Bookmarks, bookmarked viewer pages, reading history, reading list, and page notes persisted non-sensitively in localStorage."
        actions={
          <Button variant="outline" size="sm" onClick={resetLibraryData}>
            <RotateCcw className="h-3.5 w-3.5" /> Reset Library Demo
          </Button>
        }
      />

      <div className="grid gap-6 lg:grid-cols-2">
        <SectionCard title={`Bookmarked Resources (${state.bookmarkedResourceIds.length})`}>
          {state.bookmarkedResourceIds.length === 0 ? (
            <EmptyState
              icon={<Bookmark className="h-5 w-5" />}
              title="No bookmarked resources"
              description="Bookmark any item from the Catalogue or Resource Detail page."
              action={<Link href="/library/catalogue" className={buttonClasses({ variant: "outline", size: "sm" })}>Browse Catalogue</Link>}
            />
          ) : (
            <div className="space-y-2.5">
              {state.bookmarkedResourceIds.map((id) => {
                const r = getResourceById(id);
                if (!r) return null;
                return (
                  <div key={id} className="flex items-center justify-between gap-2 rounded-lg border border-border bg-background/60 p-3">
                    <Link href={`/library/book/${id}`} className="min-w-0 hover:underline">
                      <p className="text-sm font-semibold text-foreground truncate">{r.title}</p>
                      <p className="font-mono text-xs text-secondary">{r.subjectCode}</p>
                    </Link>
                    <Button variant="ghost" size="icon" aria-label={`Remove bookmark ${r.title}`} onClick={() => toggleBookmarkResource(id)}>
                      <Trash2 className="h-4 w-4 text-danger" />
                    </Button>
                  </div>
                );
              })}
            </div>
          )}
        </SectionCard>

        <SectionCard title={`Reading List (${state.readingListIds.length})`}>
          {state.readingListIds.length === 0 ? (
            <EmptyState
              icon={<ListChecks className="h-5 w-5" />}
              title="Reading list is empty"
              description="Add any resource from its detail page to track it here."
            />
          ) : (
            <div className="space-y-2.5">
              {state.readingListIds.map((id) => {
                const r = getResourceById(id);
                if (!r) return null;
                return (
                  <div key={id} className="flex items-center justify-between gap-2 rounded-lg border border-border bg-background/60 p-3">
                    <Link href={`/library/pdf-viewer?id=${id}&page=1`} className="min-w-0 hover:underline">
                      <p className="text-sm font-semibold text-foreground truncate">{r.title}</p>
                      <p className="text-xs text-muted-foreground">{r.authorLabel}</p>
                    </Link>
                    <Button variant="ghost" size="icon" aria-label={`Remove ${r.title} from reading list`} onClick={() => toggleReadingList(id)}>
                      <Trash2 className="h-4 w-4 text-danger" />
                    </Button>
                  </div>
                );
              })}
            </div>
          )}
        </SectionCard>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <SectionCard title={`Bookmarked Pages (${state.bookmarkedPages.length})`}>
          {state.bookmarkedPages.length === 0 ? (
            <p className="text-xs text-muted-foreground">No viewer pages bookmarked yet.</p>
          ) : (
            <div className="space-y-2.5">
              {state.bookmarkedPages.map((bp) => {
                const r = getResourceById(bp.resourceId);
                return (
                  <div key={`${bp.resourceId}-${bp.pageNumber}`} className="flex items-center justify-between gap-2 rounded-lg border border-border bg-background/60 p-3">
                    <Link href={`/library/pdf-viewer?id=${bp.resourceId}&page=${bp.pageNumber}`} className="min-w-0 hover:underline">
                      <p className="text-sm font-medium text-foreground truncate">{bp.sectionHeading}</p>
                      <p className="text-xs text-muted-foreground truncate">
                        {r?.title ?? bp.resourceId} · Page {bp.pageNumber}
                      </p>
                    </Link>
                    <Button
                      variant="ghost"
                      size="icon"
                      aria-label={`Remove saved page ${bp.pageNumber}`}
                      onClick={() => toggleBookmarkPage(bp.resourceId, bp.pageNumber, bp.sectionHeading)}
                    >
                      <Trash2 className="h-4 w-4 text-danger" />
                    </Button>
                  </div>
                );
              })}
            </div>
          )}
        </SectionCard>

        <SectionCard title={`Reading History (${state.readingHistory.length})`}>
          {state.readingHistory.length === 0 ? (
            <p className="text-xs text-muted-foreground">Open any resource in the Sample PDF Viewer to track history.</p>
          ) : (
            <div className="space-y-3">
              {state.readingHistory.map((h) => {
                const r = getResourceById(h.resourceId);
                const pct = h.totalPages > 0 ? Math.round((h.lastPage / h.totalPages) * 100) : 0;
                return (
                  <Link
                    key={h.resourceId}
                    href={`/library/pdf-viewer?id=${h.resourceId}&page=${h.lastPage}`}
                    className="block rounded-lg border border-border bg-background/60 p-3 hover:border-secondary"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="flex items-center gap-1.5 text-sm font-semibold text-foreground truncate">
                        <Clock className="h-3.5 w-3.5 text-secondary shrink-0" />
                        {r?.title ?? h.resourceId}
                      </span>
                      <Badge variant="teal" className="font-mono text-[10px] shrink-0">
                        p. {h.lastPage}/{h.totalPages} ({pct}%)
                      </Badge>
                    </div>
                    <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-muted">
                      <div className="h-full rounded-full bg-secondary" style={{ width: `${pct}%` }} />
                    </div>
                  </Link>
                );
              })}
            </div>
          )}
        </SectionCard>
      </div>

      <SectionCard title={`Saved Page Notes (${state.pageNotes.length})`}>
        {state.pageNotes.length === 0 ? (
          <p className="text-xs text-muted-foreground">Save a personal demo note inside the Sample PDF Viewer to see it listed here.</p>
        ) : (
          <div className="space-y-2.5">
            {state.pageNotes.map((note) => {
              const r = getResourceById(note.resourceId);
              return (
                <div key={`${note.resourceId}-${note.pageNumber}`} className="flex items-start justify-between gap-3 rounded-lg border border-border bg-background/60 p-3.5">
                  <div className="space-y-1">
                    <Link href={`/library/pdf-viewer?id=${note.resourceId}&page=${note.pageNumber}`} className="inline-flex items-center gap-1.5 text-xs font-semibold text-secondary hover:underline">
                      <FileText className="h-3.5 w-3.5" />
                      {r?.title ?? note.resourceId} · Page {note.pageNumber}
                    </Link>
                    <p className="text-sm text-foreground">{note.note}</p>
                    <p className="text-[11px] text-muted-foreground">{note.updatedAt}</p>
                  </div>
                  <Button variant="ghost" size="icon" aria-label="Delete note" onClick={() => savePageNote(note.resourceId, note.pageNumber, "")}>
                    <Trash2 className="h-4 w-4 text-danger" />
                  </Button>
                </div>
              );
            })}
          </div>
        )}
      </SectionCard>
    </div>
  );
}
