"use client";

import * as React from "react";
import Link from "next/link";
import { ArrowRight, Calculator, GraduationCap } from "lucide-react";
import { Alert } from "@/components/ui/alert";
import { Badge } from "@/components/ui/badge";
import { buttonClasses } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { PageHeader } from "@/components/shared/page-header";
import { SectionCard } from "@/components/shared/section-card";
import { DEMO_SEMESTER_OUTLINE, PUBLIC_PROGRAMMES } from "@/data/public-demo-data";
import { useLocale } from "@/i18n/use-locale";
import { calculateAttendancePercentage } from "@/lib/attendance";

export function AcademicsView() {
  const { t, tf } = useLocale();
  const samplePresent = 34;
  const sampleConducted = 40;
  const samplePercent = calculateAttendancePercentage(samplePresent, sampleConducted);

  return (
    <div className="mx-auto flex w-full max-w-7xl flex-col gap-8 px-4 py-10 sm:px-6 lg:px-8">
      <PageHeader
        eyebrow={t("academics.eyebrow")}
        title={t("academics.title")}
        description={t("academics.subtitle")}
        actions={
          <Link href="/select-role" className={buttonClasses({ variant: "default" })}>
            {t("academics.previewPortals")} <ArrowRight className="h-4 w-4" />
          </Link>
        }
      />

      <Alert variant="warning" title={t("academics.noticeTitle")}>
        {t("academics.noticeBody")}
      </Alert>

      <section className="grid gap-5 lg:grid-cols-3">
        {PUBLIC_PROGRAMMES.map((programme) => (
          <Card key={programme.id} className="flex flex-col justify-between">
            <CardHeader>
              <div className="flex items-center justify-between gap-2">
                <Badge
                  variant={programme.status === "pilot_placeholder" ? "teal" : "default"}
                >
                  {programme.level}
                </Badge>
                <span className="font-mono text-[11px] text-muted-foreground">
                  {programme.departmentCode}
                </span>
              </div>
              <CardTitle className="mt-2 leading-snug">{programme.title}</CardTitle>
              <CardDescription className="text-xs font-medium text-secondary">
                {programme.durationLabel}
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-3">
              <p className="text-sm text-muted-foreground leading-relaxed">
                {programme.summary}
              </p>
              <ul className="space-y-1.5 text-xs text-foreground list-disc pl-4">
                {programme.highlights.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </CardContent>
          </Card>
        ))}
      </section>

      <SectionCard
        title={t("academics.semTitle")}
        description={t("academics.semDesc")}
        action={<Badge variant="gold">{t("academics.demoOutline")}</Badge>}
      >
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {DEMO_SEMESTER_OUTLINE.map((sem) => (
            <div
              key={sem.semester}
              className="rounded-xl border border-border bg-background/60 p-4 space-y-2"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="font-mono text-xs font-bold text-primary dark:text-sky-200">
                  {sem.label}
                </span>
                <GraduationCap className="h-4 w-4 shrink-0 text-secondary" />
              </div>
              <p className="text-sm font-semibold text-foreground">{sem.theme}</p>
              <ul className="space-y-1 text-xs text-muted-foreground">
                {sem.sampleTopics.map((topic) => (
                  <li key={topic}>• {topic}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </SectionCard>

      <SectionCard
        title={t("academics.formulaTitle")}
        description={t("academics.formulaDesc")}
      >
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div className="flex min-w-0 items-start gap-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-secondary/10 text-secondary">
              <Calculator className="h-5 w-5" />
            </div>
            <div className="min-w-0 space-y-1">
              <p className="font-mono text-sm font-semibold text-foreground break-words">
                Attendance % = (Present Classes / Total Conducted Classes) × 100
              </p>
              <p className="text-xs text-muted-foreground">{t("academics.formulaNote")}</p>
            </div>
          </div>
          <div className="rounded-xl border border-secondary/30 bg-secondary/10 px-4 py-3 text-center shrink-0">
            <p className="text-[11px] font-medium uppercase tracking-wide text-secondary">
              {t("academics.sampleExample")}
            </p>
            <p className="text-xl font-bold text-foreground">{samplePercent}%</p>
            <p className="text-[11px] text-muted-foreground">
              {tf("academics.sampleClasses", {
                present: samplePresent,
                conducted: sampleConducted,
              })}
            </p>
          </div>
        </div>
      </SectionCard>
    </div>
  );
}
