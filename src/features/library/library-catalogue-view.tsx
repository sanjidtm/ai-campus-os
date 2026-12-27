"use client";

import * as React from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Bookmark, BookOpen, Search } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button, buttonClasses } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Select } from "@/components/ui/select";
import { DemoModeBanner } from "@/components/shared/demo-mode-banner";
import { EmptyState } from "@/components/shared/empty-state";
import { PageHeader } from "@/components/shared/page-header";
import { RouteGuard } from "@/features/auth/route-guard";
import { useLibraryData } from "@/features/library/library-data-provider";

const LIBRARY_ROLES = ["student", "faculty", "admin"] as const;

export function LibraryCatalogueView() {
  return (
    <RouteGuard route="/library/catalogue" routeTitle="Library Catalogue" allowedRoles={LIBRARY_ROLES}>
      <LibraryCatalogueContent />
    </RouteGuard>
  );
}

function LibraryCatalogueContent() {
  const searchParams = useSearchParams();
  const { resources, state, toggleBookmarkResource } = useLibraryData();
  const [query, setQuery] = React.useState(searchParams.get("q") ?? "");
  const [subject, setSubject] = React.useState("all");
  const [semester, setSemester] = React.useState("all");
  const [resourceType, setResourceType] = React.useState("all");
  const [language, setLanguage] = React.useState("all");

  const subjects = React.useMemo(
    () => Array.from(new Set(resources.map((r) => r.subjectCode))),
    [resources]
  );
  const semesters = React.useMemo(
    () => Array.from(new Set(resources.map((r) => r.semesterLabel))),
    [resources]
  );

  const filtered = React.useMemo(() => {
    const q = query.trim().toLowerCase();
    return resources.filter((item) => {
      if (subject !== "all" && item.subjectCode !== subject) return false;
      if (semester !== "all" && item.semesterLabel !== semester) return false;
      if (resourceType !== "all" && item.resourceType !== resourceType) return false;
      if (language !== "all" && item.language !== language) return false;
      if (!q) return true;
      return (
        item.title.toLowerCase().includes(q) ||
        item.authorLabel.toLowerCase().includes(q) ||
        item.subjectCode.toLowerCase().includes(q) ||
        item.summary.toLowerCase().includes(q) ||
        item.chapters.some((ch) => ch.toLowerCase().includes(q))
      );
    });
  }, [language, query, resourceType, resources, semester, subject]);

  const resetFilters = () => {
    setQuery("");
    setSubject("all");
    setSemester("all");
    setResourceType("all");
    setLanguage("all");
  };

  return (
    <div className="flex flex-col gap-6">
      <DemoModeBanner />

      <PageHeader
        eyebrow="Original Fictional Demo Catalogue"
        title="Library Catalogue"
        description="Search and filter by subject, semester, resource type, and language. Admin metadata entries from /admin/library appear here automatically."
      />

      <div className="grid gap-3 rounded-xl border border-border bg-surface p-4 sm:grid-cols-2 lg:grid-cols-6">
        <div className="relative lg:col-span-2">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            type="search"
            aria-label="Search catalogue"
            placeholder="Search title, code, author..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="pl-9"
          />
        </div>
        <Select aria-label="Filter by subject" value={subject} onChange={(e) => setSubject(e.target.value)}>
          <option value="all">All Subjects</option>
          {subjects.map((sub) => (
            <option key={sub} value={sub}>{sub}</option>
          ))}
        </Select>
        <Select aria-label="Filter by semester" value={semester} onChange={(e) => setSemester(e.target.value)}>
          <option value="all">All Semesters</option>
          {semesters.map((sem) => (
            <option key={sem} value={sem}>{sem}</option>
          ))}
        </Select>
        <Select aria-label="Filter by resource type" value={resourceType} onChange={(e) => setResourceType(e.target.value)}>
          <option value="all">All Types</option>
          <option value="pdf">PDF Sample</option>
          <option value="notes">Notes</option>
          <option value="reference">Reference</option>
          <option value="lab_manual">Lab Manual</option>
        </Select>
        <Select aria-label="Filter by language" value={language} onChange={(e) => setLanguage(e.target.value)}>
          <option value="all">All Languages</option>
          <option value="English">English</option>
          <option value="Malayalam">Malayalam</option>
          <option value="Bilingual">Bilingual</option>
        </Select>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-muted-foreground">
        <span>Showing {filtered.length} of {resources.length} sample resource(s)</span>
        <Button variant="ghost" size="sm" onClick={resetFilters}>
          Reset Filters
        </Button>
      </div>

      {filtered.length === 0 ? (
        <EmptyState
          icon={<BookOpen className="h-5 w-5" />}
          title="No matching sample resources"
          description="Try clearing search keywords or switching one of the catalogue filters."
          action={<Button variant="outline" size="sm" onClick={resetFilters}>Reset All Filters</Button>}
        />
      ) : (
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((item) => {
            const isBookmarked = state.bookmarkedResourceIds.includes(item.id);
            return (
              <Card key={item.id} className="flex flex-col justify-between">
                <CardHeader>
                  <div className="flex flex-wrap items-center justify-between gap-1.5">
                    <span className="font-mono text-xs font-semibold text-secondary">
                      {item.subjectCode}
                    </span>
                    <div className="flex flex-wrap gap-1">
                      <Badge variant="outline" className="uppercase text-[10px]">
                        {item.resourceType.replace("_", " ")}
                      </Badge>
                      <Badge variant={item.sourceOrigin === "admin_metadata" ? "gold" : "teal"} className="text-[10px]">
                        {item.language}
                      </Badge>
                    </div>
                  </div>
                  <CardTitle className="mt-2 text-base leading-snug">{item.title}</CardTitle>
                  <CardDescription className="text-xs">
                    {item.authorLabel} · {item.semesterLabel}
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-3">
                  <p className="text-xs text-muted-foreground leading-relaxed">{item.summary}</p>
                  <div className="flex flex-wrap items-center gap-2">
                    <Link href={`/library/book/${item.id}`} className={buttonClasses({ variant: "default", size: "sm" })}>
                      Details
                    </Link>
                    <Link href={`/library/pdf-viewer?id=${item.id}&page=1`} className={buttonClasses({ variant: "outline", size: "sm" })}>
                      Sample PDF
                    </Link>
                    <Button
                      variant={isBookmarked ? "secondary" : "ghost"}
                      size="icon"
                      aria-label={isBookmarked ? `Remove bookmark for ${item.title}` : `Bookmark ${item.title}`}
                      onClick={() => toggleBookmarkResource(item.id)}
                      className="h-8 w-8 ml-auto"
                    >
                      <Bookmark className="h-4 w-4" />
                    </Button>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
      )}
    </div>
  );
}
