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

const PLATFORM_PRINCIPLES = [
  {
    icon: Target,
    title: "Configurable Pilot First",
    desc: "Department names, codes, courses, semesters, and faculty assignments live in central config files — never hardcoded unverified facts.",
  },
  {
    icon: Layers,
    title: "Single Modular Platform",
    desc: "One Next.js App Router codebase powers public info, 4 role portals, AI Digital Library, and AI Virtual Lab with shared design tokens.",
  },
  {
    icon: ShieldCheck,
    title: "Demo Safety by Default",
    desc: "Phase 1 uses strictly fictional demo records, displays visible DEMO MODE banners, and avoids storing passwords or personal data.",
  },
  {
    icon: Compass,
    title: "Supabase-Ready Architecture",
    desc: "Typed repository/service interfaces prepare Phase 2 migration to Supabase, PostgreSQL, server-side authentication, and RLS policies.",
  },
];

const DELIVERY_PHASES = [
  {
    phase: "Phase 1 (Current)",
    badge: "Active Prototype",
    tone: "gold" as const,
    detail:
      "Interactive frontend prototype across 63 planned main screens in English and Malayalam using fictional demo data only.",
  },
  {
    phase: "Phase 2 (Target)",
    badge: "Backend Migration",
    tone: "teal" as const,
    detail:
      "Verified institutional data, Supabase + PostgreSQL schema, server-side auth, RLS policies, and approved policies.",
  },
  {
    phase: "Future Expansion",
    badge: "AI & Labs",
    tone: "navy" as const,
    detail:
      "Institution-approved RAG indexing over licensed library content and validated academic Virtual Lab integrations.",
  },
];

export function AboutView() {
  const { t } = useLocale();

  return (
    <div className="mx-auto flex w-full max-w-7xl flex-col gap-8 px-4 py-10 sm:px-6 lg:px-8">
      <PageHeader
        eyebrow="About · Phase 1 Prototype"
        title={t("about.title")}
        description={t("about.subtitle")}
        actions={
          <Link href="/architecture" className={buttonClasses({ variant: "outline" })}>
            View Technical Architecture <ArrowRight className="h-4 w-4" />
          </Link>
        }
      />

      <Alert variant="warning" title="Transparency & Official Data Policy">
        This prototype is built for the{" "}
        <strong>
          {INSTITUTION_CONFIG.name}, {INSTITUTION_CONFIG.university}
        </strong>{" "}
        context without inventing official history, rankings, accreditation claims,
        logos, staff names, fees, or academic regulations. Unresolved institutional
        fields are tracked openly in <code>docs/ASSUMPTIONS.md</code>.
      </Alert>

      <section className="grid gap-5 md:grid-cols-2">
        {PLATFORM_PRINCIPLES.map((item) => {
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

      <SectionCard
        title="Phased Delivery Strategy"
        description="Strict scope boundaries keep each milestone verifiable and honest about production readiness."
      >
        <div className="grid gap-4 md:grid-cols-3">
          {DELIVERY_PHASES.map((item) => (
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
          Explore Departments <ArrowRight className="h-4 w-4" />
        </Link>
        <Link href="/faculty-directory" className={buttonClasses({ variant: "outline" })}>
          View Demo Faculty Directory
        </Link>
        <Link href="/login" className={buttonClasses({ variant: "secondary" })}>
          Try Demo Login
        </Link>
      </div>
    </div>
  );
}
