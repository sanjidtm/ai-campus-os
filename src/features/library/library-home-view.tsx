"use client";

import * as React from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ArrowRight,
  Bookmark,
  BookOpen,
  Bot,
  FileText,
  Library,
  RotateCcw,
  Search,
} from "lucide-react";
import { Alert } from "@/components/ui/alert";
import { Badge } from "@/components/ui/badge";
import { Button, buttonClasses } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { DemoModeBanner } from "@/components/shared/demo-mode-banner";
import { PageHeader } from "@/components/shared/page-header";
import { SectionCard } from "@/components/shared/section-card";
import { StatCard } from "@/components/shared/stat-card";
import { RouteGuard } from "@/features/auth/route-guard";
import { useLibraryData } from "@/features/library/library-data-provider";

const LIBRARY_ROLES = ["student", "faculty", "admin"] as const;

export function LibraryHomeView() {
  return (
    <RouteGuard route="/library" routeTitle="AI Digital Library" allowedRoles={LIBRARY_ROLES}>
      <LibraryHomeContent />
    </RouteGuard>
  );
}

function LibraryHomeContent() {
  const router = useRouter();
  const { resources, state, resetLibraryData } = useLibraryData();
  const [searchQuery, setSearchQuery] = React.useState("");

  const handleSearch = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const q = searchQuery.trim();
    router.push(q ? `/library/catalogue?q=${encodeURIComponent(q)}` : "/library/catalogue");
  };

  return (
    <div className="flex flex-col gap-6">
      <DemoModeBanner />

      <PageHeader
        eyebrow="Milestone 6 · AI Digital Library (Demo)"
        title="AI Digital Library"
        description="Browse original sample study guides, inspect the prototype PDF viewer, and try canned keyword-matched AI Q&A with clickable sample citations."
        actions={
          <>
            <Link href="/library/ai-chat" className={buttonClasses({ variant: "secondary", size: "sm" })}>
              <Bot className="h-4 w-4" /> Sample AI Chat
            </Link>
            <Button variant="outline" size="sm" onClick={resetLibraryData}>
              <RotateCcw className="h-3.5 w-3.5" /> Reset Library Demo
            </Button>
          </>
        }
      />

      <Alert variant="warning" title="Original Prototype Content Only">
        This library contains <strong>original fictional sample pages only</strong> — no copyrighted textbooks, external PDFs, live AI, vector search, or RAG backend.
      </Alert>

      <form
        onSubmit={handleSearch}
        className="flex flex-col gap-3 rounded-2xl border border-primary/20 bg-primary p-5 text-white shadow-md sm:flex-row sm:items-center sm:p-6"
      >
        <div className="relative flex-1">
          <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <Input
            type="search"
            aria-label="Search demo library catalogue"
            placeholder="Search sample resources (e.g. Thevenin, DC Machines, Wheatstone)..."
            value={searchQuery}
            onChange={(event) => setSearchQuery(event.target.value)}
            className="h-11 border-white/20 bg-white text-slate-900 pl-10 placeholder:text-slate-500"
          />
        </div>
        <Button type="submit" variant="accent" size="lg" className="font-semibold text-[#102A43]">
          Search Catalogue
        </Button>
      </form>

      <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard
          label="Catalogue Items"
          value={String(resources.length)}
          caption="Includes live Admin metadata rows"
          icon={<Library className="h-5 w-5" />}
          tone="navy"
        />
        <StatCard
          label="Bookmarked"
          value={String(state.bookmarkedResourceIds.length)}
          caption={`${state.bookmarkedPages.length} saved viewer page(s)`}
          icon={<Bookmark className="h-5 w-5" />}
          tone="teal"
        />
        <StatCard
          label="Reading List"
          value={String(state.readingListIds.length)}
          caption="Stored locally in demo state"
          icon={<BookOpen className="h-5 w-5" />}
          tone="gold"
        />
        <StatCard
          label="Viewer Notes"
          value={String(state.pageNotes.length)}
          caption={`${state.readingHistory.length} recently opened`}
          icon={<FileText className="h-5 w-5" />}
          tone="navy"
        />
      </section>

      <SectionCard
        title="Featured Original Sample Resources"
        description="Synced with Central Admin Library Metadata (/admin/library)."
        action={
          <Link href="/library/catalogue" className={buttonClasses({ variant: "link", size: "sm" })}>
            Browse all <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        }
      >
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {resources.slice(0, 6).map((resource) => (
            <Card key={resource.id} className="flex flex-col justify-between">
              <CardHeader>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="font-mono text-xs text-secondary">
                    {resource.subjectCode}
                  </span>
                  <Badge variant={resource.sourceOrigin === "admin_metadata" ? "gold" : "teal"} className="text-[10px]">
                    {resource.sourceOrigin === "admin_metadata" ? "Admin Synced" : resource.language}
                  </Badge>
                </div>
                <CardTitle className="mt-1 text-base leading-snug">{resource.title}</CardTitle>
                <CardDescription className="text-xs">{resource.authorLabel}</CardDescription>
              </CardHeader>
              <CardContent className="space-y-3">
                <p className="text-xs text-muted-foreground leading-relaxed">{resource.summary}</p>
                <div className="flex flex-wrap gap-2">
                  <Link href={`/library/book/${resource.id}`} className={buttonClasses({ variant: "default", size: "sm" })}>
                    View Details
                  </Link>
                  <Link href={`/library/pdf-viewer?id=${resource.id}&page=1`} className={buttonClasses({ variant: "outline", size: "sm" })}>
                    Open Sample Viewer
                  </Link>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </SectionCard>
    </div>
  );
}
