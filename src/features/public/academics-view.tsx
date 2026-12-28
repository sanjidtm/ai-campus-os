"use client";

import * as React from "react";
import Link from "next/link";
import { ArrowRight, Calculator, GraduationCap } from "lucide-react";
import { PageHeroBanner, Reveal } from "@/components/public/editorial-motion";
import { Alert } from "@/components/ui/alert";
import { Badge } from "@/components/ui/badge";
import { DEMO_SEMESTER_OUTLINE, PUBLIC_PROGRAMMES } from "@/data/public-demo-data";
import { useLocale } from "@/i18n/use-locale";
import { calculateAttendancePercentage } from "@/lib/attendance";

export function AcademicsView() {
  const { t, tf } = useLocale();
  const samplePresent = 34;
  const sampleConducted = 40;
  const samplePercent = calculateAttendancePercentage(samplePresent, sampleConducted);

  return (
    <div className="flex flex-col">
      <PageHeroBanner
        eyebrow={t("academics.eyebrow")}
        title={t("academics.title")}
        description={t("academics.subtitle")}
        actions={
          <Link
            href="/select-role"
            className="inline-flex items-center gap-2 rounded-sm bg-[#8C1515] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#A61B1B]"
          >
            <span>{t("academics.previewPortals")}</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        }
      />

      <div className="mx-auto flex w-full max-w-7xl flex-col gap-14 px-4 py-14 sm:px-6 lg:px-8">
        <Reveal>
          <Alert variant="warning" title={t("academics.noticeTitle")}>
            {t("academics.noticeBody")}
          </Alert>
        </Reveal>

        <section className="grid gap-7 lg:grid-cols-3">
          {PUBLIC_PROGRAMMES.map((programme, idx) => (
            <Reveal key={programme.id} delayMs={idx * 85}>
              <article className="flex h-full flex-col justify-between border border-[var(--ed-rule)] border-t-4 border-t-[#8C1515] bg-[var(--ed-surface)] p-7 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg">
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <Badge variant={programme.status === "pilot_placeholder" ? "teal" : "default"}>
                      {programme.level}
                    </Badge>
                    <span className="font-mono text-[11px] text-[var(--ed-ink-muted)]">
                      {programme.departmentCode}
                    </span>
                  </div>
                  <h2 className="mt-4 font-editorial-serif text-2xl font-semibold text-[var(--ed-ink)] leading-snug">
                    {programme.title}
                  </h2>
                  <p className="mt-1 text-xs font-semibold text-[#8C1515] dark:text-[#E0B45B]">
                    {programme.durationLabel}
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-[var(--ed-ink-muted)]">
                    {programme.summary}
                  </p>
                </div>
                <ul className="mt-6 space-y-2 border-t border-[var(--ed-rule)] pt-4 text-xs text-[var(--ed-ink)] list-disc pl-4">
                  {programme.highlights.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            </Reveal>
          ))}
        </section>

        <Reveal className="border-t border-[var(--ed-rule)] pt-14">
          <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
            <div className="max-w-2xl space-y-2">
              <h2 className="font-editorial-serif text-3xl font-semibold text-[var(--ed-ink)]">
                {t("academics.semTitle")}
              </h2>
              <p className="text-sm text-[var(--ed-ink-muted)]">{t("academics.semDesc")}</p>
            </div>
            <Badge variant="gold">{t("academics.demoOutline")}</Badge>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {DEMO_SEMESTER_OUTLINE.map((sem) => (
              <div
                key={sem.semester}
                className="border border-[var(--ed-rule)] bg-[var(--ed-surface)] p-5 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#8C1515]"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-xs font-bold text-[#8C1515] dark:text-[#E0B45B]">
                    {sem.label}
                  </span>
                  <GraduationCap className="h-4 w-4 shrink-0 text-[var(--ed-ink-muted)]" />
                </div>
                <h3 className="mt-2 font-editorial-serif text-lg font-semibold text-[var(--ed-ink)]">
                  {sem.theme}
                </h3>
                <ul className="mt-2 space-y-1 text-xs text-[var(--ed-ink-muted)]">
                  {sem.sampleTopics.map((topic) => (
                    <li key={topic}>• {topic}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </Reveal>

        <Reveal className="border border-[var(--ed-rule)] border-l-4 border-l-[#8C1515] bg-[var(--ed-surface)] p-8">
          <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
            <div className="flex min-w-0 items-start gap-4">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-sm bg-[#8C1515]/10 text-[#8C1515] dark:bg-[#D44D4D]/15 dark:text-[#F07A7A]">
                <Calculator className="h-5 w-5" />
              </div>
              <div className="min-w-0 space-y-1.5">
                <h2 className="font-editorial-serif text-2xl font-semibold text-[var(--ed-ink)]">
                  {t("academics.formulaTitle")}
                </h2>
                <p className="text-sm text-[var(--ed-ink-muted)]">{t("academics.formulaDesc")}</p>
                <p className="font-mono text-sm font-semibold text-[#8C1515] dark:text-[#E0B45B] break-words">
                  Attendance % = (Present Classes / Total Conducted Classes) × 100
                </p>
                <p className="text-xs text-[var(--ed-ink-muted)]">{t("academics.formulaNote")}</p>
              </div>
            </div>
            <div className="shrink-0 rounded-sm border border-[#B8862E]/40 bg-[#B8862E]/10 px-6 py-4 text-center">
              <p className="text-[11px] font-semibold uppercase tracking-widest text-[#8C1515] dark:text-[#E0B45B]">
                {t("academics.sampleExample")}
              </p>
              <p className="font-editorial-serif text-3xl font-semibold text-[var(--ed-ink)]">
                {samplePercent}%
              </p>
              <p className="text-xs text-[var(--ed-ink-muted)]">
                {tf("academics.sampleClasses", {
                  present: samplePresent,
                  conducted: sampleConducted,
                })}
              </p>
            </div>
          </div>
        </Reveal>
      </div>
    </div>
  );
}
