"use client";

import Link from "next/link";
import { ArrowRight, Compass, Layers, ShieldCheck, Target } from "lucide-react";
import { Alert } from "@/components/ui/alert";
import { Badge } from "@/components/ui/badge";
import { buttonClasses } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { PageHeader } from "@/components/shared/page-header";
import { SectionCard } from "@/components/shared/section-card";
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
    <div className="mx-auto flex w-full max-w-7xl flex-col gap-8 px-4 py-10 sm:px-6 lg:px-8">
      <PageHeader
        eyebrow={t("about.eyebrow")}
        title={t("about.title")}
        description={t("about.subtitle")}
        actions={
          <Link href="/architecture" className={buttonClasses({ variant: "outline" })}>
            {t("about.viewArchitecture")} <ArrowRight className="h-4 w-4" />
          </Link>
        }
      />

      <Alert variant="warning" title={t("about.policyTitle")}>
        {tf("about.policyBody", {
          institution: INSTITUTION_CONFIG.name,
          university: INSTITUTION_CONFIG.university,
        })}
      </Alert>

      <section className="grid gap-5 md:grid-cols-2">
        {principles.map((item) => {
          const Icon = item.icon;
          return (
            <Card key={item.title}>
              <CardHeader>
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-primary dark:bg-primary/25 dark:text-sky-200">
                  <Icon className="h-5 w-5" />
                </div>
                <CardTitle className="mt-3">{item.title}</CardTitle>
                <CardDescription className="text-sm leading-relaxed">
                  {item.desc}
                </CardDescription>
              </CardHeader>
            </Card>
          );
        })}
      </section>

      <SectionCard title={t("about.phasesTitle")} description={t("about.phasesDesc")}>
        <div className="grid gap-4 md:grid-cols-3">
          {phases.map((item) => (
            <Card key={item.phase} className="bg-background/60 shadow-none">
              <CardHeader className="pb-2">
                <Badge variant={item.tone} className="w-fit">
                  {item.badge}
                </Badge>
                <CardTitle className="mt-2">{item.phase}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {item.detail}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </SectionCard>

      <div className="flex flex-wrap gap-3">
        <Link href="/departments" className={buttonClasses({ variant: "default" })}>
          {t("about.exploreDepartments")} <ArrowRight className="h-4 w-4" />
        </Link>
        <Link href="/faculty-directory" className={buttonClasses({ variant: "outline" })}>
          {t("about.viewFaculty")}
        </Link>
        <Link href="/login" className={buttonClasses({ variant: "secondary" })}>
          {t("about.tryLogin")}
        </Link>
      </div>
    </div>
  );
}
