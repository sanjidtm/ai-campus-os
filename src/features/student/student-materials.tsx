"use client";

import * as React from "react";
import { Eye, EyeOff, FileText, Search } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Select } from "@/components/ui/select";
import { DemoModeBanner } from "@/components/shared/demo-mode-banner";
import { EmptyState } from "@/components/shared/empty-state";
import { PageHeader } from "@/components/shared/page-header";
import { RouteGuard } from "@/features/auth/route-guard";
import { usePortalData } from "@/features/portal/portal-data-provider";
import { useLocale } from "@/i18n/use-locale";

export function StudentMaterialsView() {
  return (
    <RouteGuard route="/student/materials" routeTitle="Study Materials" allowedRoles={["student"]}>
      <StudentMaterialsContent />
    </RouteGuard>
  );
}

function StudentMaterialsContent() {
  const { t, tf } = useLocale();
  const { data, getSubjectLabel } = usePortalData();
  const [query, setQuery] = React.useState("");
  const [subjectFilter, setSubjectFilter] = React.useState("all");
  const [openPreviewId, setOpenPreviewId] = React.useState<string | null>(null);

  const filtered = React.useMemo(() => {
    const q = query.trim().toLowerCase();
    return data.materials.filter((item) => {
      const matchesSub = subjectFilter === "all" || item.subjectId === subjectFilter;
      const matchesQuery =
        !q ||
        item.title.toLowerCase().includes(q) ||
        item.summary.toLowerCase().includes(q) ||
        item.type.toLowerCase().includes(q);
      return matchesSub && matchesQuery;
    });
  }, [data.materials, query, subjectFilter]);

  return (
    <div className="flex flex-col gap-6">
      <DemoModeBanner />

      <PageHeader
        eyebrow={t("student.matEyebrow")}
        title={t("student.matTitle")}
        description={t("student.matDesc")}
      />

      <div className="grid gap-3 rounded-xl border border-border bg-surface p-4 sm:grid-cols-12">
        <div className="relative sm:col-span-7">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            type="search"
            aria-label={t("student.matSearchAria")}
            placeholder={t("student.matSearchPlaceholder")}
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            className="pl-9"
          />
        </div>
        <div className="sm:col-span-5">
          <Select
            aria-label={t("student.matFilterAria")}
            value={subjectFilter}
            onChange={(event) => setSubjectFilter(event.target.value)}
          >
            <option value="all">{t("student.allSubjects")}</option>
            {data.subjects.map((sub) => (
              <option key={sub.id} value={sub.id}>
                {sub.code} · {sub.title}
              </option>
            ))}
          </Select>
        </div>
      </div>

      {filtered.length === 0 ? (
        <EmptyState
          icon={<FileText className="h-5 w-5" />}
          title={t("student.matEmptyTitle")}
          description={t("student.matEmptyDesc")}
        />
      ) : (
        <div className="grid gap-4 md:grid-cols-2">
          {filtered.map((item) => {
            const isOpen = openPreviewId === item.id;
            return (
              <Card key={item.id} className="flex flex-col justify-between">
                <CardHeader>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="font-mono text-xs text-secondary">
                      {getSubjectLabel(item.subjectId)}
                    </span>
                    <Badge variant="outline" className="uppercase text-[10px]">
                      {item.type.replace("_", " ")}
                    </Badge>
                  </div>
                  <CardTitle className="mt-1">{item.title}</CardTitle>
                  <CardDescription>
                    {item.moduleLabel} · {tf("student.matUpdated", { date: item.updatedLabel })}
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-3">
                  <p className="text-sm text-muted-foreground">{item.summary}</p>
                  {isOpen ? (
                    <div className="rounded-lg border border-secondary/30 bg-secondary/10 p-3.5 text-xs leading-relaxed text-foreground">
                      {item.previewContent}
                    </div>
                  ) : null}
                  <Button
                    variant={isOpen ? "outline" : "secondary"}
                    size="sm"
                    onClick={() => setOpenPreviewId(isOpen ? null : item.id)}
                  >
                    {isOpen ? (
                      <>
                        <EyeOff className="h-3.5 w-3.5" />
                        {t("student.matHidePreview")}
                      </>
                    ) : (
                      <>
                        <Eye className="h-3.5 w-3.5" />
                        {t("student.matOpenPreview")}
                      </>
                    )}
                  </Button>
                </CardContent>
              </Card>
            );
          })}
        </div>
      )}
    </div>
  );
}
