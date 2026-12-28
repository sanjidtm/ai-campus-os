"use client";

import Link from "next/link";
import { ArrowRight, Compass, Layers, ShieldCheck, Target } from "lucide-react";
import { PageHeroBanner, Reveal } from "@/components/public/editorial-motion";
import { Alert } from "@/components/ui/alert";
import { Badge } from "@/components/ui/badge";
import { INSTITUTION_CONFIG } from "@/config/institution";
import { useLocale } from "@/i18n/use-locale";

export function AboutView() {
  const { t, tf } = useLocale();

  const principles = [
    { icon: Target, title: t("about.principle1Title"), desc: t("about.principle1Desc") },
    { icon: Layers, title: t("about.principle2Title"), desc: t("about.principle2Desc") },
    { icon: ShieldCheck, title: t("about.principle3Title"), desc: t("about.principle3Desc") },
    { icon: Compass, title: t("about.principle4Title"), desc: t("about.principle4Desc") },
  ];

  const phases = [
    {
      phase: t("about.phase1Title"),
      badge: t("about.phase1Badge"),
      tone: "gold" as const,
      detail: t("about.phase1Desc"),
    },
    {
      phase: t("about.phase2Title"),
      badge: t("about.phase2Badge"),
      tone: "teal" as const,
      detail: t("about.phase2Desc"),
    },
    {
      phase: t("about.phase3Title"),
      badge: t("about.phase3Badge"),
      tone: "navy" as const,
      detail: t("about.phase3Desc"),
    },
  ];

  return (
    <div className="flex flex-col">
      <PageHeroBanner
        eyebrow={t("about.eyebrow")}
        title={t("about.title")}
        description={t("about.subtitle")}
        actions={
          <Link
            href="/architecture"
            className="inline-flex items-center gap-2 rounded-sm border border-white/40 bg-white/10 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-white/20"
          >
            <span>{t("about.viewArchitecture")}</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        }
      />

      <div className="mx-auto flex w-full max-w-7xl flex-col gap-16 px-4 py-16 sm:px-6 lg:px-8">
        <Reveal>
          <Alert variant="warning" title={t("about.policyTitle")}>
            {tf("about.policyBody", {
              institution: INSTITUTION_CONFIG.name,
              university: INSTITUTION_CONFIG.university,
            })}
          </Alert>
        </Reveal>

        <section className="grid gap-6 md:grid-cols-2">
          {principles.map((item, idx) => {
            const Icon = item.icon;
            return (
              <Reveal key={item.title} delayMs={idx * 80}>
                <article className="h-full border border-[var(--ed-rule)] border-t-4 border-t-[#8C1515] bg-[var(--ed-surface)] p-8 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg">
                  <div className="flex h-11 w-11 items-center justify-center rounded-sm bg-[#8C1515]/10 text-[#8C1515] dark:bg-[#D44D4D]/15 dark:text-[#F07A7A]">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h2 className="mt-5 font-editorial-serif text-2xl font-semibold text-[var(--ed-ink)]">
                    {item.title}
                  </h2>
                  <p className="mt-2.5 text-sm leading-relaxed text-[var(--ed-ink-muted)]">
                    {item.desc}
                  </p>
                </article>
              </Reveal>
            );
          })}
        </section>

        <Reveal className="border-t border-[var(--ed-rule)] pt-14">
          <div className="mb-10 max-w-2xl space-y-2">
            <h2 className="font-editorial-serif text-3xl font-semibold text-[var(--ed-ink)]">
              {t("about.phasesTitle")}
            </h2>
            <p className="text-sm text-[var(--ed-ink-muted)] sm:text-base">
              {t("about.phasesDesc")}
            </p>
          </div>
          <div className="grid gap-6 md:grid-cols-3">
            {phases.map((item) => (
              <article
                key={item.phase}
                className="flex h-full flex-col justify-between border border-[var(--ed-rule)] bg-[var(--ed-surface)] p-7 shadow-xs transition-all duration-300 hover:-translate-y-1 hover:shadow-md"
              >
                <div>
                  <Badge variant={item.tone} className="w-fit">
                    {item.badge}
                  </Badge>
                  <h3 className="mt-4 font-editorial-serif text-xl font-semibold text-[var(--ed-ink)]">
                    {item.phase}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[var(--ed-ink-muted)]">
                    {item.detail}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </Reveal>

        <Reveal className="flex flex-wrap gap-3 border-t border-[var(--ed-rule)] pt-10">
          <Link
            href="/departments"
            className="inline-flex items-center gap-2 rounded-sm bg-[#8C1515] px-5 py-3 text-sm font-semibold text-white hover:bg-[#6E1010]"
          >
            <span>{t("about.exploreDepartments")}</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
          <Link
            href="/faculty-directory"
            className="inline-flex items-center gap-2 rounded-sm border border-[var(--ed-rule)] bg-[var(--ed-surface)] px-5 py-3 text-sm font-semibold text-[var(--ed-ink)] hover:bg-[var(--ed-canvas-alt)]"
          >
            {t("about.viewFaculty")}
          </Link>
          <Link
            href="/login"
            className="inline-flex items-center gap-2 rounded-sm border border-[#8C1515] px-5 py-3 text-sm font-semibold text-[#8C1515] hover:bg-[#8C1515] hover:text-white dark:border-[#F07A7A] dark:text-[#F07A7A]"
          >
            {t("about.tryLogin")}
          </Link>
        </Reveal>
      </div>
    </div>
  );
}
