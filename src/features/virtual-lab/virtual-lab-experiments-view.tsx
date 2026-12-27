"use client";

import * as React from "react";
import Link from "next/link";
import { Lock, Play, Search } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button, buttonClasses } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Select } from "@/components/ui/select";
import { DemoModeBanner } from "@/components/shared/demo-mode-banner";
import { EmptyState } from "@/components/shared/empty-state";
import { PageHeader } from "@/components/shared/page-header";
import { RouteGuard } from "@/features/auth/route-guard";
import { useVirtualLab } from "@/features/virtual-lab/virtual-lab-provider";
import { useLocale } from "@/i18n/use-locale";

const LAB_ROLES = ["student", "faculty", "admin"] as const;

export function VirtualLabExperimentsView() {
  return (
    <RouteGuard route="/virtual-lab/experiments" routeTitle="Experiment Catalogue" allowedRoles={LAB_ROLES}>
      <VirtualLabExperimentsContent />
    </RouteGuard>
  );
}

function VirtualLabExperimentsContent() {
  const { t } = useLocale();
  const { experiments } = useVirtualLab();
  const [query, setQuery] = React.useState("");
  const [subject, setSubject] = React.useState("all");
  const [semester, setSemester] = React.useState("all");
  const [difficulty, setDifficulty] = React.useState("all");
  const [status, setStatus] = React.useState("all");

  const subjects = React.useMemo(() => Array.from(new Set(experiments.map((e) => e.subjectCode))), [experiments]);
  const semesters = React.useMemo(() => Array.from(new Set(experiments.map((e) => e.semesterLabel))), [experiments]);

  const diffLabel = (d: "beginner" | "intermediate" | "advanced") =>
    d === "beginner" ? t("status.beginner") : d === "intermediate" ? t("status.intermediate") : t("status.advanced");

  const filtered = React.useMemo(() => {
    const q = query.trim().toLowerCase();
    return experiments.filter((exp) => {
      if (subject !== "all" && exp.subjectCode !== subject) return false;
      if (semester !== "all" && exp.semesterLabel !== semester) return false;
      if (difficulty !== "all" && exp.difficulty !== difficulty) return false;
      if (status !== "all" && exp.availability !== status) return false;
      return (
        !q ||
        exp.title.toLowerCase().includes(q) ||
        exp.summary.toLowerCase().includes(q) ||
        exp.category.toLowerCase().includes(q) ||
        exp.subjectCode.toLowerCase().includes(q)
      );
    });
  }, [difficulty, experiments, query, semester, status, subject]);

  const reset = () => {
    setQuery(""); setSubject("all"); setSemester("all"); setDifficulty("all"); setStatus("all");
  };

  return (
    <div className="flex flex-col gap-6">
      <DemoModeBanner />
      <PageHeader
        eyebrow={t("lab.catEyebrow")}
        title={t("lab.catTitle")}
        description={t("lab.catDesc")}
      />

      <div className="grid gap-3 rounded-xl border border-border bg-surface p-4 sm:grid-cols-2 lg:grid-cols-6">
        <div className="relative sm:col-span-2 lg:col-span-2">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input type="search" aria-label={t("lab.catSearchAria")} placeholder={t("lab.catSearchPlaceholder")} value={query} onChange={(e) => setQuery(e.target.value)} className="pl-9" />
        </div>
        <Select aria-label={t("student.filterSubAria")} value={subject} onChange={(e) => setSubject(e.target.value)}>
          <option value="all">{t("student.allSubjects")}</option>
          {subjects.map((s) => <option key={s} value={s}>{s}</option>)}
        </Select>
        <Select aria-label={t("common.semester")} value={semester} onChange={(e) => setSemester(e.target.value)}>
          <option value="all">{t("library.allSemesters")}</option>
          {semesters.map((s) => <option key={s} value={s}>{s}</option>)}
        </Select>
        <Select aria-label={t("lab.catAllLevels")} value={difficulty} onChange={(e) => setDifficulty(e.target.value)}>
          <option value="all">{t("lab.catAllLevels")}</option>
          <option value="beginner">{t("status.beginner")}</option>
          <option value="intermediate">{t("status.intermediate")}</option>
          <option value="advanced">{t("status.advanced")}</option>
        </Select>
        <Select aria-label={t("lab.catAllStatuses")} value={status} onChange={(e) => setStatus(e.target.value)}>
          <option value="all">{t("lab.catAllStatuses")}</option>
          <option value="simulator_ready">{t("lab.catLiveSim")}</option>
          <option value="instructions_only">{t("common.previewOnly")}</option>
        </Select>
      </div>

      {filtered.length === 0 ? (
        <EmptyState
          icon={<Search className="h-5 w-5" />}
          title={t("lab.catEmptyTitle")}
          description={t("lab.catEmptyDesc")}
          action={<Button variant="outline" size="sm" onClick={reset}>{t("common.resetFilters")}</Button>}
        />
      ) : (
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((exp) => {
            const isLive = exp.availability === "simulator_ready" && exp.simulatorRoute;
            return (
              <Card key={exp.id} className="flex flex-col justify-between">
                <CardHeader>
                  <div className="flex flex-wrap items-center justify-between gap-1.5">
                    <span className="font-mono text-xs text-secondary">{exp.subjectCode}</span>
                    <div className="flex flex-wrap gap-1">
                      <Badge variant="outline" className="text-[10px]">{diffLabel(exp.difficulty)}</Badge>
                      <Badge variant={isLive ? "success" : "gold"} className="text-[10px]">
                        {isLive ? t("lab.catWorkingSim") : t("common.previewOnly")}
                      </Badge>
                    </div>
                  </div>
                  <CardTitle className="mt-2 text-base">{exp.title}</CardTitle>
                  <CardDescription className="text-xs">
                    {exp.category} · {exp.semesterLabel}
                    {exp.sourceOrigin === "admin_metadata" ? ` · ${t("library.adminSynced")}` : ""}
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-3">
                  <p className="text-xs text-muted-foreground leading-relaxed">{exp.summary}</p>
                  <div className="flex flex-wrap gap-2">
                    <Link href={`/virtual-lab/experiment/${exp.id}`} className={buttonClasses({ variant: "outline", size: "sm" })}>
                      {t("lab.catInstructionsBtn")}
                    </Link>
                    {isLive ? (
                      <Link href={exp.simulatorRoute!} className={buttonClasses({ variant: "secondary", size: "sm" })}>
                        <Play className="h-3.5 w-3.5" /> {t("lab.catLaunchBtn")}
                      </Link>
                    ) : (
                      <Button size="sm" variant="ghost" disabled title={t("lab.catUnavailableTitle")}>
                        <Lock className="h-3.5 w-3.5" /> {t("common.previewOnly")}
                      </Button>
                    )}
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
