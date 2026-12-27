"use client";

import * as React from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import {
  Bookmark,
  ChevronLeft,
  ChevronRight,
  Save,
  Search,
  ZoomIn,
  ZoomOut,
} from "lucide-react";
import { Alert } from "@/components/ui/alert";
import { Badge } from "@/components/ui/badge";
import { Button, buttonClasses } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { DemoModeBanner } from "@/components/shared/demo-mode-banner";
import { PageHeader } from "@/components/shared/page-header";
import { SectionCard } from "@/components/shared/section-card";
import { RouteGuard } from "@/features/auth/route-guard";
import { useLibraryData } from "@/features/library/library-data-provider";

const LIBRARY_ROLES = ["student", "faculty", "admin"] as const;

export function LibraryPdfViewerView() {
  return (
    <RouteGuard route="/library/pdf-viewer" routeTitle="Sample PDF Viewer" allowedRoles={LIBRARY_ROLES}>
      <LibraryPdfViewerContent />
    </RouteGuard>
  );
}

function LibraryPdfViewerContent() {
  const searchParams = useSearchParams();
  const {
    resources,
    state,
    getResourceById,
    toggleBookmarkPage,
    savePageNote,
    recordReadingVisit,
  } = useLibraryData();

  const initialId = searchParams.get("id") ?? resources[0]?.id ?? "lib-sample-01";
  const initialPageRaw = Number(searchParams.get("page") ?? "1");

  const [selectedId, setSelectedId] = React.useState(initialId);
  const resource = getResourceById(selectedId) ?? resources[0];
  const totalPages = resource?.pages.length ?? 1;

  const [currentPage, setCurrentPage] = React.useState(
    Number.isFinite(initialPageRaw) && initialPageRaw >= 1
      ? Math.min(initialPageRaw, totalPages)
      : 1
  );
  const [zoom, setZoom] = React.useState(100);
  const [docSearch, setDocSearch] = React.useState("");
  const [noteInput, setNoteInput] = React.useState("");
  const [noteSaved, setNoteSaved] = React.useState(false);

  React.useEffect(() => {
    const paramId = searchParams.get("id");
    const paramPage = Number(searchParams.get("page") ?? "1");
    if (paramId && paramId !== selectedId) {
      setSelectedId(paramId);
    }
    if (Number.isFinite(paramPage) && paramPage >= 1) {
      const target = getResourceById(paramId ?? selectedId) ?? resources[0];
      const maxP = target?.pages.length ?? 1;
      setCurrentPage(Math.min(paramPage, maxP));
    }
  }, [getResourceById, resources, searchParams, selectedId]);

  const activePage = resource?.pages[currentPage - 1] ?? resource?.pages[0];

  React.useEffect(() => {
    if (!resource || !activePage) return;
    recordReadingVisit(resource.id, activePage.pageNumber, resource.pages.length);
  }, [activePage?.pageNumber, recordReadingVisit, resource?.id, resource?.pages.length, resource, activePage]);

  React.useEffect(() => {
    if (!resource || !activePage) return;
    const existing = state.pageNotes.find(
      (n) => n.resourceId === resource.id && n.pageNumber === activePage.pageNumber
    );
    setNoteInput(existing?.note ?? "");
  }, [activePage, resource, state.pageNotes]);

  React.useEffect(() => {
    setNoteSaved(false);
  }, [resource?.id, activePage?.pageNumber]);

  if (!resource || !activePage) {
    return null;
  }

  const isPageBookmarked = state.bookmarkedPages.some(
    (p) => p.resourceId === resource.id && p.pageNumber === activePage.pageNumber
  );

  const searchMatches = docSearch.trim()
    ? resource.pages.filter((page) =>
        `${page.heading} ${page.body}`.toLowerCase().includes(docSearch.trim().toLowerCase())
      )
    : [];

  const handleSaveNote = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    savePageNote(resource.id, activePage.pageNumber, noteInput);
    setNoteSaved(true);
    window.setTimeout(() => setNoteSaved(false), 2500);
  };

  return (
    <div className="flex flex-col gap-6">
      <DemoModeBanner />

      <PageHeader
        eyebrow="Original Sample Document Viewer"
        title="Sample PDF Viewer"
        description="Interactive prototype viewer using original sample text created strictly for Phase 1 — no copyrighted books or external PDFs."
        actions={
          <Link href="/library/my-library" className={buttonClasses({ variant: "outline", size: "sm" })}>
            <Bookmark className="h-4 w-4" /> My Library
          </Link>
        }
      />

      <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-border bg-surface p-3.5">
        <div className="flex flex-wrap items-center gap-2">
          <Select
            aria-label="Select sample resource"
            value={resource.id}
            onChange={(e) => {
              setSelectedId(e.target.value);
              setCurrentPage(1);
            }}
            className="h-9 max-w-xs text-xs"
          >
            {resources.map((r) => (
              <option key={r.id} value={r.id}>
                {r.subjectCode} · {r.title}
              </option>
            ))}
          </Select>

          <Button
            variant="outline"
            size="sm"
            disabled={currentPage <= 1}
            aria-label="Previous page"
            onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
          >
            <ChevronLeft className="h-4 w-4" /> Prev
          </Button>
          <span className="font-mono text-xs font-semibold text-foreground px-1">
            Page {activePage.pageNumber} / {resource.pages.length}
          </span>
          <Button
            variant="outline"
            size="sm"
            disabled={currentPage >= resource.pages.length}
            aria-label="Next page"
            onClick={() => setCurrentPage((p) => Math.min(resource.pages.length, p + 1))}
          >
            Next <ChevronRight className="h-4 w-4" />
          </Button>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <Button
            variant="outline"
            size="icon"
            aria-label="Zoom out"
            disabled={zoom <= 80}
            onClick={() => setZoom((z) => Math.max(80, z - 10))}
            className="h-9 w-9"
          >
            <ZoomOut className="h-4 w-4" />
          </Button>
          <span className="font-mono text-xs font-semibold w-11 text-center">{zoom}%</span>
          <Button
            variant="outline"
            size="icon"
            aria-label="Zoom in"
            disabled={zoom >= 150}
            onClick={() => setZoom((z) => Math.min(150, z + 10))}
            className="h-9 w-9"
          >
            <ZoomIn className="h-4 w-4" />
          </Button>
          <Button
            variant={isPageBookmarked ? "secondary" : "outline"}
            size="sm"
            onClick={() =>
              toggleBookmarkPage(resource.id, activePage.pageNumber, activePage.heading)
            }
          >
            <Bookmark className="h-4 w-4" />
            {isPageBookmarked ? "Page Saved" : "Bookmark Page"}
          </Button>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-12">
        <div className="lg:col-span-8 space-y-4">
          <div className="overflow-x-auto rounded-2xl border border-border bg-muted/50 p-4 sm:p-6">
            <article
              style={{ fontSize: `${zoom}%` }}
              className="mx-auto min-h-[340px] max-w-2xl rounded-xl border border-border bg-surface p-6 sm:p-8 shadow-md transition-all"
            >
              <div className="mb-6 flex flex-wrap items-center justify-between gap-2 border-b border-border pb-3 text-[11px] text-muted-foreground">
                <span className="font-mono font-semibold text-secondary">
                  {resource.subjectCode} · SAMPLE DOCUMENT
                </span>
                <Badge variant="gold">Original Demo Page {activePage.pageNumber}</Badge>
              </div>
              <h2 className="text-[1.25em] font-bold text-foreground mb-3">
                {activePage.heading}
              </h2>
              <p className="text-[0.95em] leading-relaxed text-foreground/90">
                {activePage.body}
              </p>
              <div className="mt-10 border-t border-border pt-3 flex justify-between text-[11px] text-muted-foreground font-mono">
                <span>{resource.title}</span>
                <span>p. {activePage.pageNumber} of {resource.pages.length}</span>
              </div>
            </article>
          </div>
        </div>

        <div className="lg:col-span-4 space-y-5">
          <SectionCard title="Search Inside Document">
            <div className="relative">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                type="search"
                aria-label="Search within sample document"
                placeholder="Search terms (e.g. Vth, balance)..."
                value={docSearch}
                onChange={(e) => setDocSearch(e.target.value)}
                className="pl-9"
              />
            </div>
            {docSearch.trim() ? (
              <div className="mt-3 space-y-2">
                {searchMatches.length === 0 ? (
                  <p className="text-xs text-muted-foreground">No matching pages found.</p>
                ) : (
                  searchMatches.map((page) => (
                    <button
                      key={page.pageNumber}
                      type="button"
                      onClick={() => setCurrentPage(page.pageNumber)}
                      className="flex w-full items-center justify-between rounded-lg border border-border bg-background/60 px-3 py-2 text-left text-xs hover:border-secondary"
                    >
                      <span className="font-medium text-foreground truncate">{page.heading}</span>
                      <Badge variant="teal" className="font-mono text-[10px] shrink-0">
                        p. {page.pageNumber}
                      </Badge>
                    </button>
                  ))
                )}
              </div>
            ) : (
              <p className="mt-2 text-xs text-muted-foreground">
                Matches headings and text inside this sample resource.
              </p>
            )}
          </SectionCard>

          <SectionCard title={`Demo Note (Page ${activePage.pageNumber})`}>
            <form onSubmit={handleSaveNote} className="space-y-3">
              {noteSaved ? (
                <Alert variant="success">Note saved locally for My Library.</Alert>
              ) : null}
              <div className="space-y-1">
                <Label htmlFor="pdf-note" className="text-xs">Personal Demo Note</Label>
                <Textarea
                  id="pdf-note"
                  rows={3}
                  placeholder="Write a non-sensitive study note for this page..."
                  value={noteInput}
                  onChange={(e) => setNoteInput(e.target.value)}
                />
              </div>
              <Button type="submit" variant="secondary" size="sm">
                <Save className="h-3.5 w-3.5" /> Save Page Note
              </Button>
            </form>
          </SectionCard>
        </div>
      </div>
    </div>
  );
}
