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
import { useLocale } from "@/i18n/use-locale";

const LIBRARY_ROLES = ["student", "faculty", "admin"] as const;

export function LibraryCatalogueView() {
  return (
    <RouteGuard route="/library/catalogue" routeTitle="Library Catalogue" allowedRoles={LIBRARY_ROLES}>
      <LibraryCatalogueContent />
    </RouteGuard>
  );
}

function LibraryCatalogueContent() {
  const { t, tf } = useLocale();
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
        eyebrow={t("library.catEyebrow")}
        title={t("library.catTitle")}
        description={t("library.catDesc")}
      />

      <div className="grid gap-3 rounded-xl border border-border bg-surface p-4 sm:grid-cols-2 lg:grid-cols-6">
        <div className="relative sm:col-span-2 lg:col-span-2">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            type="search"
            aria-label={t("library.searchAria")}
            placeholder={t("library.catSearchPlaceholder")}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="pl-9"
          />
        </div>
        <Select aria-label={t("student.filterSubAria")} value={subject} onChange={(e) => setSubject(e.target.value)}>
          <option value="all">{t("student.allSubjects")}</option>
          {subjects.map((sub) => (
            <option key={sub} value={sub}>{sub}</option>
          ))}
        </Select>
        <Select aria-label={t("common.semester")} value={semester} onChange={(e) => setSemester(e.target.value)}>
          <option value="all">{t("library.allSemesters")}</option>
          {semesters.map((sem) => (
            <option key={sem} value={sem}>{sem}</option>
          ))}
        </Select>
        <Select aria-label={t("common.type")} value={resourceType} onChange={(e) => setResourceType(e.target.value)}>
          <option value="all">{t("library.allTypes")}</option>
          <option value="pdf">{t("library.typePdf")}</option>
          <option value="notes">{t("library.typeNotes")}</option>
          <option value="reference">{t("library.typeReference")}</option>
          <option value="lab_manual">{t("library.typeLabManual")}</option>
        </Select>
        <Select aria-label={t("common.language")} value={language} onChange={(e) => setLanguage(e.target.value)}>
          <option value="all">{t("library.allLanguages")}</option>
          <option value="English">{t("library.langEnglish")}</option>
          <option value="Malayalam">{t("library.langMalayalam")}</option>
          <option value="Bilingual">{t("library.langBilingual")}</option>
        </Select>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-muted-foreground">
        <span>{tf("library.showingCount", { shown: filtered.length, total: resources.length })}</span>
        <Button variant="ghost" size="sm" onClick={resetFilters}>
          {t("common.resetFilters")}
        </Button>
      </div>

      {filtered.length === 0 ? (
        <EmptyState
          icon={<BookOpen className="h-5 w-5" />}
          title={t("library.emptyTitle")}
          description={t("library.emptyDesc")}
          action={<Button variant="outline" size="sm" onClick={resetFilters}>{t("library.resetAllFilters")}</Button>}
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
                      {t("library.detailsBtn")}
                    </Link>
                    <Link href={`/library/pdf-viewer?id=${item.id}&page=1`} className={buttonClasses({ variant: "outline", size: "sm" })}>
                      {t("library.samplePdfBtn")}
                    </Link>
                    <Button
                      variant={isBookmarked ? "secondary" : "ghost"}
                      size="icon"
                      aria-label={
                        isBookmarked
                          ? tf("library.removeBookmarkAria", { title: item.title })
                          : tf("library.addBookmarkAria", { title: item.title })
                      }
                      onClick={() => toggleBookmarkResource(item.id)}
                      className="h-9 w-9 sm:h-8 sm:w-8 ml-auto"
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
