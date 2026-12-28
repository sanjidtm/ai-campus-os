"use client";

import Link from "next/link";
import {
  ArrowRight,
  BookOpen,
  CalendarDays,
  CheckCircle2,
  ChevronDown,
  FlaskConical,
  Sparkles,
} from "lucide-react";
import {
  CampusLifeArt,
  CampusQuadHeroArt,
  DiscoverVisualArt,
  EventEditorialThumb,
  LibraryVisualArt,
  ResearchInnovationArt,
  VirtualLabVisualArt,
} from "@/components/public/editorial-artwork";
import {
  AnimatedCounter,
  ParallaxBackdrop,
  Reveal,
} from "@/components/public/editorial-motion";
import { DEMO_EVENTS_AND_NOTICES, PUBLIC_DEPARTMENTS } from "@/data/public-demo-data";
import { useLocale } from "@/i18n/use-locale";

export function HomeView() {
  const { t } = useLocale();
  const latestEvents = DEMO_EVENTS_AND_NOTICES.slice(0, 3);

  const discoverCards = [
    {
      variant: "about" as const,
      tag: t("ed.discover.card1Tag"),
      title: t("ed.discover.card1Title"),
      desc: t("ed.discover.card1Desc"),
      cta: t("ed.discover.card1Cta"),
      href: "/about",
    },
    {
      variant: "dept" as const,
      tag: t("ed.discover.card2Tag"),
      title: t("ed.discover.card2Title"),
      desc: t("ed.discover.card2Desc"),
      cta: t("ed.discover.card2Cta"),
      href: "/departments",
    },
    {
      variant: "faculty" as const,
      tag: t("ed.discover.card3Tag"),
      title: t("ed.discover.card3Title"),
      desc: t("ed.discover.card3Desc"),
      cta: t("ed.discover.card3Cta"),
      href: "/faculty-directory",
    },
  ];

  const researchThemes = [
    { title: t("ed.research.theme1Title"), desc: t("ed.research.theme1Desc") },
    { title: t("ed.research.theme2Title"), desc: t("ed.research.theme2Desc") },
    { title: t("ed.research.theme3Title"), desc: t("ed.research.theme3Desc") },
  ];

  const campusCards = [
    {
      variant: "clubs" as const,
      tag: t("ed.campus.card1Tag"),
      title: t("ed.campus.card1Title"),
      desc: t("ed.campus.card1Desc"),
    },
    {
      variant: "workshops" as const,
      tag: t("ed.campus.card2Tag"),
      title: t("ed.campus.card2Title"),
      desc: t("ed.campus.card2Desc"),
    },
    {
      variant: "community" as const,
      tag: t("ed.campus.card3Tag"),
      title: t("ed.campus.card3Title"),
      desc: t("ed.campus.card3Desc"),
    },
  ];

  const stats = [
    { target: 63, label: t("ed.stats.s1Label"), caption: t("ed.stats.s1Caption") },
    { target: 4, label: t("ed.stats.s2Label"), caption: t("ed.stats.s2Caption") },
    { target: 2, label: t("ed.stats.s3Label"), caption: t("ed.stats.s3Caption") },
    { target: 8, label: t("ed.stats.s4Label"), caption: t("ed.stats.s4Caption") },
  ];

  return (
    <div className="flex flex-col">
      {/* 1. CINEMATIC FULL-SCREEN HERO */}
      <section className="relative flex min-h-[92vh] sm:min-h-screen w-full items-center overflow-hidden bg-[#180B0D] text-white">
        <ParallaxBackdrop className="absolute inset-0">
          <CampusQuadHeroArt />
        </ParallaxBackdrop>

        {/* Rich editorial readability overlay */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#140709]/88 via-[#140709]/58 to-[#140709]/25"
        />
        <div
          aria-hidden="true"
          className="absolute inset-x-0 bottom-0 h-36 bg-gradient-to-t from-[#140709]/90 to-transparent"
        />

        <div className="relative z-10 mx-auto w-full max-w-7xl px-4 pt-28 pb-24 sm:px-6 lg:px-8">
          <div className="max-w-3xl space-y-6">
            <p className="ed-hero-animate inline-flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.2em] text-[#E0B45B]">
              <span className="h-px w-8 bg-[#E0B45B]" aria-hidden="true" />
              <span>{t("ed.hero.eyebrow")}</span>
            </p>

            <h1 className="ed-hero-animate ed-hero-delay-1 font-editorial-serif text-4xl font-semibold tracking-tight text-white sm:text-6xl lg:text-[4.25rem] lg:leading-[1.08] break-words">
              {t("ed.hero.title")}
            </h1>

            <p className="ed-hero-animate ed-hero-delay-2 max-w-2xl text-base leading-relaxed text-[#EFE8DF] sm:text-lg">
              {t("ed.hero.subtitle")}
            </p>

            <div className="ed-hero-animate ed-hero-delay-3 flex flex-wrap items-center gap-4 pt-2">
              <Link
                href="/about"
                className="group inline-flex items-center gap-2 rounded-sm bg-[#8C1515] px-6 py-3.5 text-sm font-semibold text-white shadow-lg transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#A61B1B] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E0B45B]"
              >
                <span>{t("ed.hero.ctaPrimary")}</span>
                <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
              </Link>
              <Link
                href="/academics"
                className="group inline-flex items-center gap-2 rounded-sm border border-white/45 bg-white/10 px-6 py-3.5 text-sm font-semibold text-white backdrop-blur-xs transition-all duration-200 hover:-translate-y-0.5 hover:bg-white/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E0B45B]"
              >
                <span>{t("ed.hero.ctaSecondary")}</span>
                <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
              </Link>
            </div>
          </div>
        </div>

        {/* Bottom Scroll Cue + Artwork Label */}
        <div className="absolute inset-x-0 bottom-6 z-10 mx-auto flex max-w-7xl items-end justify-between px-4 sm:px-6 lg:px-8">
          <a
            href="#introduction"
            className="ed-scroll-cue inline-flex items-center gap-2 text-xs font-medium uppercase tracking-[0.16em] text-white/80 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E0B45B]"
          >
            <ChevronDown className="h-4 w-4 text-[#E0B45B]" />
            <span>{t("ed.hero.scrollCue")}</span>
          </a>
          <p className="hidden text-[11px] text-white/55 sm:block">
            {t("ed.hero.artCaption")}
          </p>
        </div>
      </section>

      {/* 2. UNIVERSITY INTRODUCTION (EDITORIAL SPLIT) */}
      <section id="introduction" className="scroll-mt-24 bg-[var(--ed-canvas)] py-20 sm:py-28">
        <div className="mx-auto grid max-w-7xl gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:items-start lg:px-8">
          <Reveal className="lg:col-span-7 space-y-5">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#8C1515] dark:text-[#F07A7A]">
              {t("ed.intro.eyebrow")}
            </p>
            <h2 className="font-editorial-serif text-3xl font-semibold tracking-tight text-[var(--ed-ink)] sm:text-5xl sm:leading-[1.12]">
              {t("ed.intro.title")}
            </h2>
            <p className="text-lg leading-relaxed text-[var(--ed-ink)]/90">
              {t("ed.intro.lead")}
            </p>
            <p className="text-base leading-relaxed text-[var(--ed-ink-muted)]">
              {t("ed.intro.body")}
            </p>
            <div className="pt-2">
              <Link
                href="/about"
                className="group inline-flex items-center gap-2 border-b-2 border-[#8C1515] pb-1 text-sm font-semibold text-[#8C1515] transition-colors hover:border-[#680F0F] hover:text-[#680F0F] dark:border-[#F07A7A] dark:text-[#F07A7A]"
              >
                <span>{t("ed.intro.cta")}</span>
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>
            </div>
          </Reveal>

          <Reveal delayMs={120} className="lg:col-span-5 lg:pt-12">
            <blockquote className="border-l-4 border-[#8C1515] bg-[var(--ed-surface)] p-7 shadow-sm dark:border-[#D44D4D]">
              <p className="font-editorial-serif text-xl italic leading-relaxed text-[var(--ed-ink)]">
                {t("ed.intro.quote")}
              </p>
              <footer className="mt-4 text-xs font-semibold uppercase tracking-widest text-[var(--ed-ink-muted)]">
                {t("ed.intro.quoteAttribution")}
              </footer>
            </blockquote>
          </Reveal>
        </div>
      </section>

      {/* 3. DISCOVER IET (VISUAL FEATURE CARDS) */}
      <section id="discover" className="border-t border-[var(--ed-rule)] bg-[var(--ed-surface)] py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal className="mb-12 max-w-2xl space-y-3">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#8C1515] dark:text-[#F07A7A]">
              {t("ed.discover.eyebrow")}
            </p>
            <h2 className="font-editorial-serif text-3xl font-semibold tracking-tight text-[var(--ed-ink)] sm:text-4xl">
              {t("ed.discover.title")}
            </h2>
            <p className="text-sm text-[var(--ed-ink-muted)] sm:text-base">
              {t("ed.discover.desc")}
            </p>
          </Reveal>

          <div className="grid gap-8 md:grid-cols-3">
            {discoverCards.map((card, idx) => (
              <Reveal key={card.href} delayMs={idx * 90}>
                <Link
                  href={card.href}
                  className="group flex h-full flex-col overflow-hidden border border-[var(--ed-rule)] bg-[var(--ed-canvas)] transition-all duration-300 hover:-translate-y-1.5 hover:shadow-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8C1515]"
                >
                  <div className="aspect-[5/3] overflow-hidden bg-[#1F1214]">
                    <DiscoverVisualArt variant={card.variant} />
                  </div>
                  <div className="flex flex-1 flex-col p-6">
                    <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#8C1515] dark:text-[#F07A7A]">
                      {card.tag}
                    </p>
                    <h3 className="mt-2 font-editorial-serif text-xl font-semibold text-[var(--ed-ink)]">
                      {card.title}
                    </h3>
                    <p className="mt-2 flex-1 text-sm leading-relaxed text-[var(--ed-ink-muted)]">
                      {card.desc}
                    </p>
                    <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-[#8C1515] dark:text-[#F07A7A]">
                      {card.cta}
                      <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                    </span>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 4. ACADEMIC DEPARTMENTS */}
      <section id="departments" className="border-t border-[var(--ed-rule)] bg-[var(--ed-canvas-alt)] py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal className="mb-12 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div className="max-w-2xl space-y-3">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#8C1515] dark:text-[#F07A7A]">
                {t("ed.depts.eyebrow")}
              </p>
              <h2 className="font-editorial-serif text-3xl font-semibold tracking-tight text-[var(--ed-ink)] sm:text-4xl">
                {t("ed.depts.title")}
              </h2>
              <p className="text-sm text-[var(--ed-ink-muted)] sm:text-base">
                {t("ed.depts.desc")}
              </p>
            </div>
            <Link
              href="/departments"
              className="group inline-flex shrink-0 items-center gap-2 rounded-sm border border-[#8C1515] px-4 py-2.5 text-sm font-semibold text-[#8C1515] transition-colors hover:bg-[#8C1515] hover:text-white dark:border-[#F07A7A] dark:text-[#F07A7A] dark:hover:bg-[#C43B3B] dark:hover:text-white"
            >
              <span>{t("ed.depts.viewAll")}</span>
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </Reveal>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {PUBLIC_DEPARTMENTS.map((dept, idx) => {
              const isPilot = dept.status === "pilot";
              return (
                <Reveal key={dept.id} delayMs={idx * 75}>
                  <Link
                    href="/departments"
                    className={
                      isPilot
                        ? "group flex h-full flex-col justify-between border-t-4 border-[#8C1515] bg-[var(--ed-surface)] p-6 shadow-md transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
                        : "group flex h-full flex-col justify-between border border-[var(--ed-rule)] border-t-4 border-t-[#B8862E]/60 bg-[var(--ed-surface)] p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
                    }
                  >
                    <div>
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="font-mono text-[11px] font-semibold text-[#8C1515] dark:text-[#E0B45B]">
                          {dept.code}
                        </span>
                        <span
                          className={
                            isPilot
                              ? "rounded-sm bg-[#8C1515] px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-white"
                              : "rounded-sm bg-[var(--ed-canvas-alt)] px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-[var(--ed-ink-muted)]"
                          }
                        >
                          {isPilot ? t("ed.depts.pilotTag") : t("ed.depts.plannedTag")}
                        </span>
                      </div>
                      <h3 className="mt-3 font-editorial-serif text-xl font-semibold text-[var(--ed-ink)] leading-snug">
                        {dept.name}
                      </h3>
                      <p className="mt-2.5 text-sm leading-relaxed text-[var(--ed-ink-muted)]">
                        {dept.summary}
                      </p>
                    </div>
                    <span className="mt-6 inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#8C1515] dark:text-[#F07A7A]">
                      {t("ed.depts.learnMore")}
                      <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                    </span>
                  </Link>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* 5. RESEARCH & INNOVATION (DEMO HIGHLIGHT) */}
      <section id="research" className="scroll-mt-24 bg-[#160D0D] py-20 text-[#FAF9F6] sm:py-28">
        <div className="mx-auto grid max-w-7xl gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:items-center lg:px-8">
          <Reveal className="lg:col-span-6 space-y-6">
            <p className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#E0B45B]">
              <Sparkles className="h-3.5 w-3.5" />
              <span>{t("ed.research.eyebrow")}</span>
            </p>
            <h2 className="font-editorial-serif text-3xl font-semibold tracking-tight text-white sm:text-4xl sm:leading-[1.15]">
              {t("ed.research.title")}
            </h2>
            <p className="text-base leading-relaxed text-[#E3DBD0]">
              {t("ed.research.desc")}
            </p>
            <p className="inline-block rounded-sm border border-[#E0B45B]/45 bg-[#E0B45B]/10 px-3 py-1 text-[11px] font-medium text-[#E0B45B]">
              {t("ed.research.badge")}
            </p>
            <div className="space-y-4 border-t border-white/15 pt-6">
              {researchThemes.map((item) => (
                <div key={item.title} className="space-y-1">
                  <h3 className="font-editorial-serif text-lg font-semibold text-white">
                    {item.title}
                  </h3>
                  <p className="text-sm text-[#CFC6BA]">{item.desc}</p>
                </div>
              ))}
            </div>
            <div className="pt-2">
              <Link
                href="/academics"
                className="group inline-flex items-center gap-2 rounded-sm bg-[#8C1515] px-5 py-3 text-sm font-semibold text-white transition-all hover:bg-[#A61B1B]"
              >
                <span>{t("ed.research.cta")}</span>
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>
            </div>
          </Reveal>

          <Reveal delayMs={120} className="lg:col-span-6">
            <div className="overflow-hidden rounded-sm border border-[#E0B45B]/25 shadow-2xl">
              <ResearchInnovationArt />
            </div>
          </Reveal>
        </div>
      </section>

      {/* 6. CAMPUS LIFE (DEMO) */}
      <section id="campus-life" className="scroll-mt-24 bg-[var(--ed-surface)] py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal className="mb-12 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div className="max-w-2xl space-y-3">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#8C1515] dark:text-[#F07A7A]">
                {t("ed.campus.eyebrow")}
              </p>
              <h2 className="font-editorial-serif text-3xl font-semibold tracking-tight text-[var(--ed-ink)] sm:text-4xl">
                {t("ed.campus.title")}
              </h2>
              <p className="text-sm text-[var(--ed-ink-muted)] sm:text-base">
                {t("ed.campus.desc")}
              </p>
            </div>
            <Link
              href="/events"
              className="group inline-flex shrink-0 items-center gap-2 text-sm font-semibold text-[#8C1515] dark:text-[#F07A7A]"
            >
              <span>{t("ed.campus.cta")}</span>
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </Reveal>

          <div className="grid gap-8 md:grid-cols-3">
            {campusCards.map((card, idx) => (
              <Reveal key={card.title} delayMs={idx * 90}>
                <article className="group h-full overflow-hidden border border-[var(--ed-rule)] bg-[var(--ed-canvas)] transition-all duration-300 hover:-translate-y-1 hover:shadow-xl">
                  <div className="aspect-[16/10] overflow-hidden">
                    <CampusLifeArt variant={card.variant} />
                  </div>
                  <div className="p-6 space-y-2">
                    <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#8C1515] dark:text-[#F07A7A]">
                      {card.tag}
                    </p>
                    <h3 className="font-editorial-serif text-xl font-semibold text-[var(--ed-ink)]">
                      {card.title}
                    </h3>
                    <p className="text-sm leading-relaxed text-[var(--ed-ink-muted)]">
                      {card.desc}
                    </p>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 7. ANIMATED PROTOTYPE STATISTICS */}
      <section id="stats" className="bg-[#8C1515] py-16 text-white sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal className="mb-12 max-w-2xl space-y-2">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#F4D285]">
              {t("ed.stats.eyebrow")}
            </p>
            <h2 className="font-editorial-serif text-3xl font-semibold sm:text-4xl">
              {t("ed.stats.title")}
            </h2>
            <p className="text-sm text-white/85">{t("ed.stats.desc")}</p>
          </Reveal>

          <div className="grid grid-cols-2 gap-8 border-t border-white/25 pt-10 lg:grid-cols-4">
            {stats.map((s) => (
              <div key={s.label} className="space-y-1.5">
                <p className="font-editorial-serif text-4xl font-semibold text-[#F4D285] sm:text-6xl">
                  <AnimatedCounter target={s.target} />
                </p>
                <p className="text-sm font-semibold text-white">{s.label}</p>
                <p className="text-xs text-white/75">{s.caption}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 8. LATEST NEWS & EVENTS */}
      <section id="events" className="bg-[var(--ed-canvas)] py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal className="mb-12 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div className="max-w-2xl space-y-3">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#8C1515] dark:text-[#F07A7A]">
                {t("ed.news.eyebrow")}
              </p>
              <h2 className="font-editorial-serif text-3xl font-semibold tracking-tight text-[var(--ed-ink)] sm:text-4xl">
                {t("ed.news.title")}
              </h2>
              <p className="text-sm text-[var(--ed-ink-muted)] sm:text-base">
                {t("ed.news.desc")}
              </p>
            </div>
            <Link
              href="/events"
              className="group inline-flex shrink-0 items-center gap-2 rounded-sm border border-[#8C1515] px-4 py-2.5 text-sm font-semibold text-[#8C1515] transition-colors hover:bg-[#8C1515] hover:text-white dark:border-[#F07A7A] dark:text-[#F07A7A]"
            >
              <span>{t("ed.news.viewAll")}</span>
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </Reveal>

          <div className="grid gap-8 md:grid-cols-3">
            {latestEvents.map((evt, idx) => (
              <Reveal key={evt.id} delayMs={idx * 90}>
                <Link
                  href="/events"
                  className="group flex h-full flex-col overflow-hidden border border-[var(--ed-rule)] bg-[var(--ed-surface)] transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
                >
                  <div className="aspect-[2/1] overflow-hidden">
                    <EventEditorialThumb category={evt.category} />
                  </div>
                  <div className="flex flex-1 flex-col p-6">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#8C1515] dark:text-[#F07A7A]">
                        {evt.category}
                      </span>
                      <span className="rounded-sm bg-[#B8862E]/15 px-2 py-0.5 text-[10px] font-bold uppercase text-[#8A6118] dark:text-[#E0B45B]">
                        {t("badge.demo")}
                      </span>
                    </div>
                    <h3 className="mt-2 font-editorial-serif text-xl font-semibold text-[var(--ed-ink)] leading-snug">
                      {evt.title}
                    </h3>
                    <p className="mt-2 flex items-center gap-1.5 text-xs text-[var(--ed-ink-muted)]">
                      <CalendarDays className="h-3.5 w-3.5 shrink-0" />
                      <span>{evt.dateLabel}</span>
                    </p>
                    <p className="mt-3 flex-1 text-sm leading-relaxed text-[var(--ed-ink-muted)]">
                      {evt.summary}
                    </p>
                    <span className="mt-5 inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#8C1515] dark:text-[#F07A7A]">
                      {t("ed.news.readMore")}
                      <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                    </span>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 9. AI DIGITAL LIBRARY */}
      <section id="ai-library" className="border-t border-[var(--ed-rule)] bg-[var(--ed-surface)] py-20 sm:py-24">
        <div className="mx-auto grid max-w-7xl gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:items-center lg:px-8">
          <Reveal className="lg:col-span-6">
            <div className="overflow-hidden border border-[var(--ed-rule)] shadow-xl">
              <LibraryVisualArt />
            </div>
          </Reveal>

          <Reveal delayMs={110} className="lg:col-span-6 space-y-5">
            <p className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#8C1515] dark:text-[#F07A7A]">
              <BookOpen className="h-4 w-4" />
              <span>{t("ed.library.eyebrow")}</span>
            </p>
            <h2 className="font-editorial-serif text-3xl font-semibold text-[var(--ed-ink)] sm:text-4xl">
              {t("ed.library.title")}
            </h2>
            <p className="text-base leading-relaxed text-[var(--ed-ink-muted)]">
              {t("ed.library.desc")}
            </p>
            <ul className="space-y-2.5 text-sm text-[var(--ed-ink)]">
              {[t("ed.library.point1"), t("ed.library.point2"), t("ed.library.point3")].map((pt) => (
                <li key={pt} className="flex items-start gap-2.5">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#8C1515] dark:text-[#E0B45B]" />
                  <span>{pt}</span>
                </li>
              ))}
            </ul>
            <div className="flex flex-wrap gap-3 pt-2">
              <Link
                href="/library"
                className="group inline-flex items-center gap-2 rounded-sm bg-[#8C1515] px-5 py-3 text-sm font-semibold text-white transition-all hover:bg-[#6E1010]"
              >
                <span>{t("ed.library.ctaPrimary")}</span>
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>
              <Link
                href="/login"
                className="inline-flex items-center gap-2 rounded-sm border border-[var(--ed-rule)] px-5 py-3 text-sm font-semibold text-[var(--ed-ink)] hover:bg-[var(--ed-canvas-alt)]"
              >
                {t("ed.library.ctaSecondary")}
              </Link>
            </div>
            <p className="text-xs text-[var(--ed-ink-muted)]">{t("ed.library.note")}</p>
          </Reveal>
        </div>
      </section>

      {/* 10. AI VIRTUAL LAB */}
      <section id="virtual-lab" className="border-t border-[var(--ed-rule)] bg-[var(--ed-canvas-alt)] py-20 sm:py-24">
        <div className="mx-auto grid max-w-7xl gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:items-center lg:px-8">
          <Reveal className="order-2 lg:order-1 lg:col-span-6 space-y-5">
            <p className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#8C1515] dark:text-[#F07A7A]">
              <FlaskConical className="h-4 w-4" />
              <span>{t("ed.lab.eyebrow")}</span>
            </p>
            <h2 className="font-editorial-serif text-3xl font-semibold text-[var(--ed-ink)] sm:text-4xl">
              {t("ed.lab.title")}
            </h2>
            <p className="text-base leading-relaxed text-[var(--ed-ink-muted)]">
              {t("ed.lab.desc")}
            </p>
            <ul className="space-y-2.5 text-sm text-[var(--ed-ink)]">
              {[t("ed.lab.point1"), t("ed.lab.point2"), t("ed.lab.point3")].map((pt) => (
                <li key={pt} className="flex items-start gap-2.5">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#8C1515] dark:text-[#E0B45B]" />
                  <span>{pt}</span>
                </li>
              ))}
            </ul>
            <div className="flex flex-wrap gap-3 pt-2">
              <Link
                href="/virtual-lab/simulator/ohms-law"
                className="group inline-flex items-center gap-2 rounded-sm bg-[#8C1515] px-5 py-3 text-sm font-semibold text-white transition-all hover:bg-[#6E1010]"
              >
                <span>{t("ed.lab.ctaPrimary")}</span>
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>
              <Link
                href="/virtual-lab/experiments"
                className="inline-flex items-center gap-2 rounded-sm border border-[var(--ed-rule)] px-5 py-3 text-sm font-semibold text-[var(--ed-ink)] hover:bg-[var(--ed-surface)]"
              >
                {t("ed.lab.ctaSecondary")}
              </Link>
            </div>
            <p className="text-xs text-[var(--ed-ink-muted)]">{t("ed.lab.note")}</p>
          </Reveal>

          <Reveal delayMs={110} className="order-1 lg:order-2 lg:col-span-6">
            <div className="overflow-hidden border border-[var(--ed-rule)] shadow-xl">
              <VirtualLabVisualArt />
            </div>
          </Reveal>
        </div>
      </section>

      {/* 11. ADMISSIONS CTA (HONEST PLACEHOLDER NOTICE) */}
      <section id="admissions" className="scroll-mt-24 bg-[#1F1212] py-20 text-white sm:py-24">
        <div className="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
          <Reveal className="space-y-6">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#E0B45B]">
              {t("ed.admissions.eyebrow")}
            </p>
            <h2 className="font-editorial-serif text-3xl font-semibold sm:text-5xl">
              {t("ed.admissions.title")}
            </h2>
            <p className="mx-auto max-w-2xl text-base leading-relaxed text-[#E5DDD3]">
              {t("ed.admissions.desc")}
            </p>
            <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
              <Link
                href="/academics"
                className="group inline-flex items-center gap-2 rounded-sm bg-[#8C1515] px-6 py-3.5 text-sm font-semibold text-white transition-all hover:-translate-y-0.5 hover:bg-[#A61B1B]"
              >
                <span>{t("ed.admissions.ctaPrimary")}</span>
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 rounded-sm border border-white/35 bg-white/10 px-6 py-3.5 text-sm font-semibold text-white transition-all hover:bg-white/20"
              >
                {t("ed.admissions.ctaSecondary")}
              </Link>
            </div>
            <p className="text-xs text-white/65">{t("ed.admissions.disclaimer")}</p>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
