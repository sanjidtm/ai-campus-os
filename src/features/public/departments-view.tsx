"use client";

import * as React from "react";
import Link from "next/link";
import { ArrowRight, Building2, CheckCircle2, Cpu } from "lucide-react";
import { PageHeroBanner, Reveal } from "@/components/public/editorial-motion";
import { Alert } from "@/components/ui/alert";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { INSTITUTION_CONFIG } from "@/config/institution";
import { PUBLIC_DEPARTMENTS } from "@/data/public-demo-data";
import { useLocale } from "@/i18n/use-locale";

type DeptFilter = "all" | "pilot" | "planned";

export function DepartmentsView() {
  const { t, tf } = useLocale();
  const [filter, setFilter] = React.useState<DeptFilter>("all");

  const filtered = PUBLIC_DEPARTMENTS.filter((dept) =>
    filter === "all" ? true : dept.status === filter
  );

  return (
    <div className="flex flex-col">
      <PageHeroBanner
        eyebrow={`${t("common.pilotContext")} · ${INSTITUTION_CONFIG.pilotDepartment.code}`}
        title={t("departments.title")}
        description={t("departments.subtitle")}
      />

      <div className="mx-auto flex w-full max-w-7xl flex-col gap-10 px-4 py-14 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-4 border-b border-[var(--ed-rule)] pb-6 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-wrap gap-2" role="group" aria-label={t("departments.filterAria")}>
            {(
              [
                { id: "all", label: t("departments.filterAll") },
                { id: "pilot", label: t("departments.filterPilot") },
                { id: "planned", label: t("departments.filterPlanned") },
              ] as const
            ).map((option) => (
              <Button
                key={option.id}
                variant={filter === option.id ? "default" : "outline"}
                size="sm"
                onClick={() => setFilter(option.id)}
                className="rounded-sm"
              >
                {option.label}
              </Button>
            ))}
          </div>
          <p className="font-mono text-xs text-[var(--ed-ink-muted)]">
            {filtered.length} / {PUBLIC_DEPARTMENTS.length}
          </p>
        </div>

        <Reveal>
          <Alert variant="info" title={t("departments.noticeTitle")}>
            {tf("departments.noticeBody", { code: INSTITUTION_CONFIG.pilotDepartment.code })}
          </Alert>
        </Reveal>

        <div className="grid gap-8 md:grid-cols-2">
          {filtered.map((dept, idx) => {
            const isPilot = dept.status === "pilot";
            return (
              <Reveal key={dept.id} delayMs={idx * 80}>
                <article
                  className={
                    isPilot
                      ? "flex h-full flex-col justify-between border border-[var(--ed-rule)] border-t-4 border-t-[#8C1515] bg-[var(--ed-surface)] p-8 shadow-md transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
                      : "flex h-full flex-col justify-between border border-[var(--ed-rule)] border-t-4 border-t-[#B8862E]/60 bg-[var(--ed-surface)] p-8 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
                  }
                >
                  <div>
                    <div className="flex flex-wrap items-start justify-between gap-3">
                      <div className="flex min-w-0 items-center gap-3">
                        <div
                          className={
                            isPilot
                              ? "flex h-12 w-12 shrink-0 items-center justify-center rounded-sm bg-[#8C1515] text-white"
                              : "flex h-12 w-12 shrink-0 items-center justify-center rounded-sm bg-[var(--ed-canvas-alt)] text-[var(--ed-ink-muted)]"
                          }
                        >
                          {isPilot ? <Cpu className="h-5 w-5" /> : <Building2 className="h-5 w-5" />}
                        </div>
                        <div className="min-w-0">
                          <h2 className="font-editorial-serif text-2xl font-semibold text-[var(--ed-ink)]">
                            {dept.name}
                          </h2>
                          <p className="font-mono text-xs text-[#8C1515] dark:text-[#E0B45B]">
                            {dept.code}
                          </p>
                        </div>
                      </div>
                      <Badge variant={isPilot ? "gold" : "default"}>
                        {isPilot ? t("status.pilot") : t("status.planned")}
                      </Badge>
                    </div>
                    <p className="mt-4 text-sm leading-relaxed text-[var(--ed-ink-muted)]">
                      {dept.summary}
                    </p>

                    <div className="mt-6 border-t border-[var(--ed-rule)] pt-5">
                      <p className="mb-3 text-[11px] font-semibold uppercase tracking-[0.16em] text-[var(--ed-ink-muted)]">
                        {t("departments.sampleFocusAreas")}
                      </p>
                      <ul className="space-y-2">
                        {dept.focusAreas.map((area) => (
                          <li key={area} className="flex items-center gap-2 text-sm text-[var(--ed-ink)]">
                            <CheckCircle2
                              className={
                                isPilot
                                  ? "h-4 w-4 shrink-0 text-[#8C1515] dark:text-[#E0B45B]"
                                  : "h-4 w-4 shrink-0 text-[var(--ed-ink-muted)]"
                              }
                            />
                            <span>{area}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div className="mt-7 border-t border-[var(--ed-rule)] pt-5">
                    {isPilot ? (
                      <div className="flex flex-wrap gap-3">
                        <Link
                          href="/academics"
                          className="inline-flex items-center gap-2 rounded-sm bg-[#8C1515] px-4 py-2 text-xs font-semibold text-white hover:bg-[#6E1010]"
                        >
                          <span>{t("departments.academicsOutline")}</span>
                          <ArrowRight className="h-3.5 w-3.5" />
                        </Link>
                        <Link
                          href="/faculty-directory"
                          className="inline-flex items-center gap-2 rounded-sm border border-[var(--ed-rule)] px-4 py-2 text-xs font-semibold text-[var(--ed-ink)] hover:bg-[var(--ed-canvas-alt)]"
                        >
                          {t("departments.demoFaculty")}
                        </Link>
                      </div>
                    ) : (
                      <span className="text-xs text-[var(--ed-ink-muted)]">
                        {t("departments.futureNote")}
                      </span>
                    )}
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </div>
  );
}
