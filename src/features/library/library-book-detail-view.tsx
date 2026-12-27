"use client";

import Link from "next/link";
import {
  ArrowLeft,
  Bookmark,
  BookOpen,
  Bot,
  FileText,
  ListPlus,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button, buttonClasses } from "@/components/ui/button";
import { DemoModeBanner } from "@/components/shared/demo-mode-banner";
import { EmptyState } from "@/components/shared/empty-state";
import { PageHeader } from "@/components/shared/page-header";
import { SectionCard } from "@/components/shared/section-card";
import { RouteGuard } from "@/features/auth/route-guard";
import { useLibraryData } from "@/features/library/library-data-provider";
import { useLocale } from "@/i18n/use-locale";

const LIBRARY_ROLES = ["student", "faculty", "admin"] as const;

export function LibraryBookDetailView({ resourceId }: { resourceId: string }) {
  return (
    <RouteGuard
      route={`/library/book/${resourceId}`}
      routeTitle="Library Resource Detail"
      allowedRoles={LIBRARY_ROLES}
    >
      <LibraryBookDetailContent resourceId={resourceId} />
    </RouteGuard>
  );
}

function LibraryBookDetailContent({ resourceId }: { resourceId: string }) {
  const { t } = useLocale();
  const { getResourceById, state, toggleBookmarkResource, toggleReadingList } =
    useLibraryData();
  const resource = getResourceById(resourceId);

  if (!resource) {
    return (
      <div className="flex flex-col gap-6">
        <DemoModeBanner />
        <EmptyState
          icon={<BookOpen className="h-6 w-6 text-secondary" />}
          title={t("library.detailNotFoundTitle")}
          description={t("library.detailNotFoundDesc")}
          action={
            <Link href="/library/catalogue" className={buttonClasses({ variant: "default", size: "sm" })}>
              <ArrowLeft className="h-4 w-4" /> {t("library.backToCatalogue")}
            </Link>
          }
        />
      </div>
    );
  }

  const isBookmarked = state.bookmarkedResourceIds.includes(resource.id);
  const inReadingList = state.readingListIds.includes(resource.id);

  return (
    <div className="flex flex-col gap-6">
      <DemoModeBanner />

      <div className="flex flex-wrap items-center gap-2">
        <Link href="/library/catalogue" className={buttonClasses({ variant: "ghost", size: "sm" })}>
          <ArrowLeft className="h-4 w-4" /> {t("library.backToCatalogue")}
        </Link>
      </div>

      <PageHeader
        eyebrow={`${resource.subjectCode} · ${resource.language} · ${t("common.fictionalData")}`}
        title={resource.title}
        description={resource.summary}
        actions={
          <>
            <Button
              variant={isBookmarked ? "secondary" : "outline"}
              size="sm"
              onClick={() => toggleBookmarkResource(resource.id)}
            >
              <Bookmark className="h-4 w-4" />
              {isBookmarked ? t("library.bookmarked") : t("library.bookmark")}
            </Button>
            <Button
              variant={inReadingList ? "default" : "outline"}
              size="sm"
              onClick={() => toggleReadingList(resource.id)}
            >
              <ListPlus className="h-4 w-4" />
              {inReadingList ? t("library.inReadingList") : t("library.addReadingList")}
            </Button>
          </>
        }
      />

      <div className="grid gap-6 lg:grid-cols-12">
        <SectionCard title={t("library.metaTitle")} className="lg:col-span-5">
          <dl className="divide-y divide-border rounded-lg border border-border bg-background/60 text-sm">
            <div className="flex flex-wrap justify-between gap-2 px-3.5 py-2.5">
              <dt className="text-muted-foreground">{t("library.authorPlaceholder")}</dt>
              <dd className="text-right font-medium text-foreground">{resource.authorLabel}</dd>
            </div>
            <div className="flex flex-wrap justify-between gap-2 px-3.5 py-2.5">
              <dt className="text-muted-foreground">{t("library.subjectDept")}</dt>
              <dd className="font-mono text-xs text-secondary">
                {resource.subjectCode} · {resource.departmentCode}
              </dd>
            </div>
            <div className="flex flex-wrap justify-between gap-2 px-3.5 py-2.5">
              <dt className="text-muted-foreground">{t("library.semesterType")}</dt>
              <dd className="text-xs text-foreground capitalize">
                {resource.semesterLabel} · {resource.resourceType.replace("_", " ")}
              </dd>
            </div>
            <div className="flex flex-wrap justify-between gap-2 px-3.5 py-2.5">
              <dt className="text-muted-foreground">{t("common.language")}</dt>
              <dd className="text-xs text-foreground">{resource.language}</dd>
            </div>
            <div className="flex flex-wrap justify-between gap-2 px-3.5 py-2.5">
              <dt className="text-muted-foreground">{t("library.demoStatus")}</dt>
              <dd>
                <Badge variant="success">{resource.availabilityLabel}</Badge>
              </dd>
            </div>
          </dl>

          <div className="mt-4 flex flex-wrap gap-2">
            <Link
              href={`/library/pdf-viewer?id=${resource.id}&page=1`}
              className={buttonClasses({ variant: "default" })}
            >
              <FileText className="h-4 w-4" /> {t("library.openPdfViewer")}
            </Link>
            <Link
              href="/library/ai-chat"
              className={buttonClasses({ variant: "secondary" })}
            >
              <Bot className="h-4 w-4" /> {t("library.askSampleChat")}
            </Link>
          </div>
        </SectionCard>

        <SectionCard
          title={t("library.chaptersTitle")}
          description={t("library.chaptersDesc")}
          className="lg:col-span-7"
        >
          <div className="space-y-2.5">
            {resource.pages.map((page) => (
              <Link
                key={page.pageNumber}
                href={`/library/pdf-viewer?id=${resource.id}&page=${page.pageNumber}`}
                className="flex items-center justify-between gap-3 rounded-xl border border-border bg-background/60 p-3.5 text-sm transition-colors hover:border-secondary hover:bg-secondary/5"
              >
                <div className="min-w-0">
                  <p className="font-semibold text-foreground">{page.heading}</p>
                  <p className="truncate text-xs text-muted-foreground">{page.body}</p>
                </div>
                <Badge variant="teal" className="shrink-0 font-mono">
                  p. {page.pageNumber}
                </Badge>
              </Link>
            ))}
          </div>
        </SectionCard>
      </div>
    </div>
  );
}
