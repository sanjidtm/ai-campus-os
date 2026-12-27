"use client";

import Link from "next/link";
import {
  ArrowRight,
  BookOpen,
  Building2,
  CalendarDays,
  Cpu,
  FlaskConical,
  GraduationCap,
  Library,
  LogIn,
  ShieldCheck,
  UserCog,
  Users,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { buttonClasses } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { CampusHeroVisual } from "@/components/shared/campus-hero-visual";
import { INSTITUTION_CONFIG } from "@/config/institution";
import { DEMO_EVENTS_AND_NOTICES, DEMO_PLATFORM_STATS, PUBLIC_DEPARTMENTS } from "@/data/public-demo-data";
import { useLocale } from "@/i18n/use-locale";

const ECOSYSTEM_PILLARS = [
  {
    icon: GraduationCap,
    title: "Student Portal",
    tag: "M4 Planned",
    desc: "Attendance, timetable, assignments, exams, results, leave requests, and demo AI assistant.",
    href: "/student",
  },
  {
    icon: Users,
    title: "Parent Portal",
    tag: "M4 Planned",
    desc: "Focused view limited strictly to the single linked fictional student's progress and notices.",
    href: "/parent",
  },
  {
    icon: BookOpen,
    title: "Faculty Portal",
    tag: "M5 Planned",
    desc: "Assigned classes, attendance marking, material sharing, marks entry, and teaching assistant demo.",
    href: "/faculty",
  },
  {
    icon: Building2,
    title: "Central Admin",
    tag: "M5 Planned",
    desc: "Configurable pilot department setup, users, courses, exams, settings, and demo CRUD.",
    href: "/admin",
  },
  {
    icon: Library,
    title: "AI Digital Library",
    tag: "M6 Planned",
    desc: "Resource browser, sample PDF viewer, saved items, and clearly labelled sample AI citations.",
    href: "/library",
  },
  {
    icon: FlaskConical,
    title: "AI Virtual Lab",
    tag: "M7 Planned",
    desc: "Experiment catalogue and a calculated Ohm's Law simulator (I = V / R) with validation.",
    href: "/virtual-lab",
  },
];

export function HomeView() {
  const { t } = useLocale();
  const pilotDepartment = PUBLIC_DEPARTMENTS[0];
  const recentEvents = DEMO_EVENTS_AND_NOTICES.slice(0, 3);

  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#102A43] via-[#12334F] to-[#1D5650] text-white">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 py-14 sm:px-6 sm:py-20 lg:grid-cols-12 lg:px-8">
          <div className="space-y-6 lg:col-span-7">
            <div className="flex flex-wrap items-center gap-2">
              <Badge className="border-accent/60 bg-accent/20 text-[#F4D285] px-3 py-1">
                {t("home.eyebrow")}
              </Badge>
              <Badge className="border-white/25 bg-white/10 text-sky-100">
                {INSTITUTION_CONFIG.shortName} · {INSTITUTION_CONFIG.university}
              </Badge>
            </div>

            <h1 className="text-3xl font-bold tracking-tight text-white sm:text-5xl sm:leading-[1.12]">
              {t("home.title")}
            </h1>

            <p className="max-w-2xl text-base leading-relaxed text-sky-100/90 sm:text-lg">
              {t("home.subtitle")}
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <Link
                href="/login"
                className={buttonClasses({
                  variant: "accent",
                  size: "lg",
                  className: "font-semibold text-[#102A43]",
                })}
              >
                <LogIn className="h-4 w-4" />
                {t("home.ctaLogin")}
              </Link>
              <Link
                href="/select-role"
                className={buttonClasses({
                  variant: "outline",
                  size: "lg",
                  className: "border-white/30 bg-white/10 text-white hover:bg-white/20",
                })}
              >
                <UserCog className="h-4 w-4" />
                {t("home.ctaRole")}
              </Link>
              <Link
                href="/departments"
                className={buttonClasses({
                  variant: "ghost",
                  size: "lg",
                  className: "text-sky-100 hover:bg-white/10 hover:text-white",
                })}
              >
                {t("home.ctaDepartments")}
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>

            <p className="flex items-center gap-2 text-xs text-sky-200/80">
              <ShieldCheck className="h-4 w-4 shrink-0 text-[#F4D285]" />
              Prototype DEMO MODE — fictional sample data only. No real institutional records or rankings.
            </p>
          </div>

          <div className="lg:col-span-5">
            <CampusHeroVisual />
          </div>
        </div>
      </section>

      {/* Transparent Platform Metrics Strip */}
      <section aria-label="Prototype scope metrics" className="border-b border-border bg-surface">
        <div className="mx-auto grid max-w-7xl grid-cols-2 gap-6 px-4 py-8 sm:px-6 lg:grid-cols-4 lg:px-8">
          {DEMO_PLATFORM_STATS.map((stat) => (
            <div key={stat.id} className="space-y-1">
              <p className="text-2xl font-bold tracking-tight text-primary dark:text-sky-200 sm:text-3xl">
                {stat.value}
              </p>
              <p className="text-sm font-semibold text-foreground">{stat.label}</p>
              <p className="text-xs text-muted-foreground">{stat.caption}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Unified Campus Ecosystem Pillars */}
      <section className="mx-auto w-full max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="max-w-2xl space-y-2 mb-8">
          <Badge variant="teal">Modular Architecture</Badge>
          <h2 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
            {t("home.pillarsTitle")}
          </h2>
          <p className="text-sm text-muted-foreground sm:text-base">
            {t("home.pillarsSubtitle")}
          </p>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {ECOSYSTEM_PILLARS.map((pillar) => {
            const Icon = pillar.icon;
            return (
              <Card
                key={pillar.title}
                className="flex flex-col justify-between transition-shadow hover:shadow-md"
              >
                <CardHeader>
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-primary dark:bg-primary/25 dark:text-sky-200">
                      <Icon className="h-5 w-5" />
                    </div>
                    <Badge variant="outline" className="text-[11px]">
                      {pillar.tag}
                    </Badge>
                  </div>
                  <CardTitle className="mt-3">{pillar.title}</CardTitle>
                  <CardDescription>{pillar.desc}</CardDescription>
                </CardHeader>
                <CardContent className="pt-0">
                  <Link
                    href={pillar.href}
                    className={buttonClasses({ variant: "link", size: "sm" })}
                  >
                    Open guarded shell <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </section>

      {/* Pilot Department Spotlight */}
      {pilotDepartment ? (
        <section className="border-y border-border bg-muted/40">
          <div className="mx-auto grid max-w-7xl items-center gap-8 px-4 py-14 sm:px-6 lg:grid-cols-12 lg:px-8">
            <div className="space-y-4 lg:col-span-6">
              <Badge variant="gold">
                {t("home.pilotTitle")} · {pilotDepartment.code}
              </Badge>
              <h2 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
                {pilotDepartment.name}
              </h2>
              <p className="text-sm text-muted-foreground sm:text-base leading-relaxed">
                {pilotDepartment.summary}
              </p>
              <div className="flex flex-wrap gap-3 pt-1">
                <Link href="/departments" className={buttonClasses({ variant: "default" })}>
                  Explore Pilot Scope <ArrowRight className="h-4 w-4" />
                </Link>
                <Link href="/academics" className={buttonClasses({ variant: "outline" })}>
                  View Academics Outline
                </Link>
              </div>
            </div>

            <div className="grid gap-3 sm:grid-cols-2 lg:col-span-6">
              {pilotDepartment.focusAreas.map((area) => (
                <div
                  key={area}
                  className="flex items-start gap-3 rounded-xl border border-border bg-surface p-4 shadow-sm"
                >
                  <Cpu className="mt-0.5 h-4 w-4 shrink-0 text-secondary" />
                  <p className="text-sm font-medium text-foreground">{area}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      ) : null}

      {/* Recent Demo Events & Notices */}
      <section className="mx-auto w-full max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="mb-8 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div className="space-y-1.5">
            <Badge variant="navy">Demo Feed</Badge>
            <h2 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
              {t("home.eventsTitle")}
            </h2>
            <p className="text-sm text-muted-foreground">{t("home.eventsSubtitle")}</p>
          </div>
          <Link href="/events" className={buttonClasses({ variant: "outline", size: "sm" })}>
            {t("home.viewAllEvents")} <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        <div className="grid gap-5 md:grid-cols-3">
          {recentEvents.map((item) => (
            <Card key={item.id} className="flex flex-col justify-between">
              <CardHeader>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <Badge variant="teal" className="capitalize">
                    {item.category}
                  </Badge>
                  <Badge variant="gold" className="text-[10px]">
                    DEMO
                  </Badge>
                </div>
                <CardTitle className="mt-2 leading-snug">{item.title}</CardTitle>
                <CardDescription className="flex items-center gap-1.5 text-xs">
                  <CalendarDays className="h-3.5 w-3.5" />
                  {item.dateLabel}
                </CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {item.summary}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* Bottom CTA Band */}
      <section className="mx-auto mb-14 w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-start justify-between gap-6 rounded-2xl border border-primary/20 bg-primary px-6 py-10 text-white shadow-lg sm:px-10 md:flex-row md:items-center">
          <div className="max-w-xl space-y-2">
            <h2 className="text-xl font-bold sm:text-2xl">
              Explore the role-aware campus shells in DEMO MODE
            </h2>
            <p className="text-sm text-sky-100/85">
              Sign in with fictional `@demo.edu` identities to preview Student, Parent,
              Faculty, Admin, AI Library, and Virtual Lab routing.
            </p>
          </div>
          <div className="flex flex-wrap gap-3 shrink-0">
            <Link
              href="/select-role"
              className={buttonClasses({
                variant: "accent",
                className: "font-semibold text-[#102A43]",
              })}
            >
              {t("home.ctaRole")}
            </Link>
            <Link
              href="/contact"
              className={buttonClasses({
                variant: "outline",
                className: "border-white/30 bg-white/10 text-white hover:bg-white/20",
              })}
            >
              Demo Enquiry Form
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
