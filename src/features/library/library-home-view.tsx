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
import { useLocale } from "@/i18n/use-locale";

const LIBRARY_ROLES = ["student", "faculty", "admin"] as const;

export function LibraryHomeView() {
  return (
    <RouteGuard route="/library" routeTitle="AI Digital Library" allowedRoles={LIBRARY_ROLES}>
      <LibraryHomeContent />
    </RouteGuard>
  );
}

function LibraryHomeContent() {
  const { t, tf } = useLocale();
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
        eyebrow={t("library.eyebrow")}
        title={t("library.title")}
        description={t("library.desc")}
        actions={
          <>
            <Link href="/library/ai-chat" className={buttonClasses({ variant: "secondary", size: "sm" })}>
              <Bot className="h-4 w-4" /> {t("library.sampleChatBtn")}
            </Link>
            <Button variant="outline" size="sm" onClick={resetLibraryData}>
              <RotateCcw className="h-3.5 w-3.5" /> {t("library.resetBtn")}
            </Button>
          </>
        }
      />

      <Alert variant="warning" title={t("library.alertTitle")}>
        {t("library.alertBody")}
      </Alert>

      <form
        onSubmit={handleSearch}
        className="flex flex-col gap-3 rounded-2xl border border-primary/20 bg-primary p-4 text-white shadow-md sm:flex-row sm:items-center sm:p-6"
      >
        <div className="relative flex-1">
          <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <Input
            type="search"
            aria-label={t("library.searchAria")}
            placeholder={t("library.searchPlaceholder")}
            value={searchQuery}
            onChange={(event) => setSearchQuery(event.target.value)}
            className="h-11 border-white/20 bg-white text-slate-900 pl-10 placeholder:text-slate-500"
          />
        </div>
        <Button type="submit" variant="accent" size="lg" className="font-semibold text-[#102A43] shrink-0">
          {t("library.searchBtn")}
        </Button>
      </form>

      <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard
          label={t("library.kpiCatalogue")}
          value={String(resources.length)}
          caption={t("library.kpiCatalogueCaption")}
          icon={<Library className="h-5 w-5" />}
          tone="navy"
        />
        <StatCard
          label={t("library.kpiBookmarked")}
          value={String(state.bookmarkedResourceIds.length)}
          caption={tf("library.kpiBookmarkedCaption", { count: state.bookmarkedPages.length })}
          icon={<Bookmark className="h-5 w-5" />}
          tone="teal"
        />
        <StatCard
          label={t("library.kpiReadingList")}
          value={String(state.readingListIds.length)}
          caption={t("library.kpiReadingListCaption")}
          icon={<BookOpen className="h-5 w-5" />}
          tone="gold"
        />
        <StatCard
          label={t("library.kpiNotes")}
          value={String(state.pageNotes.length)}
          caption={tf("library.kpiNotesCaption", { count: state.readingHistory.length })}
          icon={<FileText className="h-5 w-5" />}
          tone="navy"
        />
      </section>

      <SectionCard
        title={t("library.featuredTitle")}
        description={t("library.featuredDesc")}
        action={
          <Link href="/library/catalogue" className={buttonClasses({ variant: "link", size: "sm" })}>
            {t("library.browseAll")} <ArrowRight className="h-3.5 w-3.5" />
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
                    {resource.sourceOrigin === "admin_metadata" ? t("library.adminSynced") : resource.language}
                  </Badge>
                </div>
                <CardTitle className="mt-1 text-base leading-snug">{resource.title}</CardTitle>
                <CardDescription className="text-xs">{resource.authorLabel}</CardDescription>
              </CardHeader>
              <CardContent className="space-y-3">
                <p className="text-xs text-muted-foreground leading-relaxed">{resource.summary}</p>
                <div className="flex flex-wrap gap-2">
                  <Link href={`/library/book/${resource.id}`} className={buttonClasses({ variant: "default", size: "sm" })}>
                    {t("library.viewDetails")}
                  </Link>
                  <Link href={`/library/pdf-viewer?id=${resource.id}&page=1`} className={buttonClasses({ variant: "outline", size: "sm" })}>
                    {t("library.openViewer")}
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
