"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  ArrowRight,
  ChevronDown,
  Languages,
  LogIn,
  LogOut,
  Menu,
  Moon,
  RotateCcw,
  Sun,
  UserCog,
  X,
} from "lucide-react";
import { IetMonogram } from "@/components/public/iet-monogram";
import { useTheme } from "@/components/shared/theme-provider";
import { INSTITUTION_CONFIG } from "@/config/institution";
import { SITE_CONFIG } from "@/config/site";
import { ROLE_HOME_ROUTES } from "@/data/demo-accounts";
import { useDemoSession } from "@/features/auth/demo-session-provider";
import { useLibraryData } from "@/features/library/library-data-provider";
import { usePortalData } from "@/features/portal/portal-data-provider";
import { useVirtualLab } from "@/features/virtual-lab/virtual-lab-provider";
import { DEFAULT_LOCALE, LOCALE_LABELS } from "@/i18n/config";
import { useLocale } from "@/i18n/use-locale";
import { cn } from "@/lib/utils";

interface DropdownItem {
  label: string;
  href: string;
}

export function PublicShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const { theme, setTheme, toggleTheme } = useTheme();
  const { locale, setLocale, toggleLocale, t, tf } = useLocale();
  const { session, signOut, resetDemoSession } = useDemoSession();
  const { resetPortalData } = usePortalData();
  const { resetLibraryData } = useLibraryData();
  const { resetVirtualLabData } = useVirtualLab();

  const [scrolled, setScrolled] = React.useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = React.useState(false);
  const [openDropdown, setOpenDropdown] = React.useState<string | null>(null);
  const [resetToast, setResetToast] = React.useState(false);

  React.useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 48);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  React.useEffect(() => {
    setMobileMenuOpen(false);
    setOpenDropdown(null);
  }, [pathname]);

  React.useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMobileMenuOpen(false);
        setOpenDropdown(null);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const handleReset = React.useCallback(() => {
    resetVirtualLabData();
    resetLibraryData();
    resetPortalData();
    resetDemoSession();
    setTheme("light");
    setLocale(DEFAULT_LOCALE);
    setMobileMenuOpen(false);
    setResetToast(true);
    window.setTimeout(() => setResetToast(false), 3200);
  }, [resetDemoSession, resetLibraryData, resetPortalData, resetVirtualLabData, setLocale, setTheme]);

  const handleSignOut = React.useCallback(() => {
    signOut();
    setMobileMenuOpen(false);
    router.push("/");
  }, [router, signOut]);

  const academicsDropdown: DropdownItem[] = [
    { label: t("ed.nav.exploreAcademics"), href: "/academics" },
    { label: t("ed.nav.exploreResearch"), href: "/#research" },
    { label: t("ed.nav.exploreLibrary"), href: "/library" },
    { label: t("ed.nav.exploreLab"), href: "/virtual-lab" },
    { label: t("ed.nav.admissionsCta"), href: "/#admissions" },
  ];

  const eventsDropdown: DropdownItem[] = [
    { label: t("ed.nav.latestEvents"), href: "/events" },
    { label: t("ed.nav.campusLife"), href: "/#campus-life" },
  ];

  const nextLocale = locale === "en" ? "ml" : "en";
  const langAria = tf("common.switchLanguageAria", {
    language: LOCALE_LABELS[nextLocale].native,
  });
  const themeAria =
    theme === "dark" ? t("common.switchThemeLight") : t("common.switchThemeDark");

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`);

  const linkClass = (href: string) =>
    cn(
      "inline-flex items-center gap-1 rounded-sm px-2.5 py-1.5 text-[13px] font-medium whitespace-nowrap transition-colors",
      "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E0B45B]",
      scrolled
        ? isActive(href)
          ? "text-[#8C1515] dark:text-[#F07A7A] underline underline-offset-8 decoration-2"
          : "text-[#1F1C18]/85 hover:text-[#8C1515] dark:text-[#F5F2EC]/85 dark:hover:text-[#F07A7A]"
        : isActive(href)
          ? "text-white underline underline-offset-8 decoration-2 decoration-[#E0B45B]"
          : "text-white/90 hover:text-white"
    );

  return (
    <div className="public-editorial flex min-h-screen w-full flex-col overflow-x-clip">
      <a
        href="#public-main"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60] focus:rounded-md focus:bg-[#8C1515] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
      >
        {t("ed.nav.skipToContent")}
      </a>

      {/* Fixed University Navigation: Transparent over Hero -> Frosted Solid on Scroll */}
      <header
        className={cn(
          "fixed inset-x-0 top-0 z-40 transition-all duration-300",
          scrolled
            ? "border-b border-[var(--ed-rule)] bg-[#FAF9F6]/95 shadow-sm backdrop-blur-md dark:bg-[#12100E]/95"
            : "border-b border-white/10 bg-gradient-to-b from-[#140709]/85 via-[#140709]/50 to-transparent"
        )}
      >
        {/* Slim Utility Top Bar */}
        <div
          className={cn(
            "border-b transition-colors",
            scrolled
              ? "border-[var(--ed-rule)]/70 bg-[#8C1515] text-white"
              : "border-white/10 bg-[#140709]/50 text-white/90"
          )}
        >
          <div className="mx-auto flex h-8 max-w-7xl items-center justify-between gap-2 px-4 text-[11px] sm:px-6 lg:px-8">
            <div className="flex min-w-0 items-center gap-2">
              <span className="shrink-0 rounded-sm bg-[#E0B45B] px-1.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-[#1C1408]">
                {t("common.demoMode")}
              </span>
              <span className="truncate text-white/90">{t("ed.nav.utilityDemo")}</span>
            </div>

            <div className="flex shrink-0 items-center gap-2 sm:gap-3">
              <button
                type="button"
                onClick={toggleLocale}
                aria-label={langAria}
                title={langAria}
                className="inline-flex items-center gap-1 rounded px-1.5 py-0.5 font-medium text-white/95 hover:bg-white/15 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E0B45B] cursor-pointer"
              >
                <Languages className="h-3.5 w-3.5 text-[#E0B45B]" />
                <span>{LOCALE_LABELS[locale].native}</span>
              </button>
              <button
                type="button"
                onClick={toggleTheme}
                aria-label={themeAria}
                title={themeAria}
                className="inline-flex h-6 w-6 items-center justify-center rounded text-white/95 hover:bg-white/15 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E0B45B] cursor-pointer"
              >
                {theme === "dark" ? (
                  <Sun className="h-3.5 w-3.5 text-[#E0B45B]" />
                ) : (
                  <Moon className="h-3.5 w-3.5" />
                )}
              </button>
              <Link
                href="/architecture"
                className="hidden md:inline text-white/80 underline-offset-4 hover:text-white hover:underline whitespace-nowrap"
              >
                {t("footer.planLink")}
              </Link>
            </div>
          </div>
        </div>

        {/* Main Navigation Bar */}
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-3 px-4 sm:px-6 lg:px-8">
          <Link
            href="/"
            className="flex shrink-0 items-center gap-2.5 rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E0B45B]"
          >
            <IetMonogram inverted={!scrolled} />
            <div className="leading-tight">
              <p
                className={cn(
                  "font-editorial-serif text-base font-semibold tracking-tight whitespace-nowrap sm:text-lg transition-colors",
                  scrolled ? "text-[#1F1C18] dark:text-[#F5F2EC]" : "text-white"
                )}
              >
                IET · {SITE_CONFIG.appName}
              </p>
              <p
                className={cn(
                  "hidden text-[11px] whitespace-nowrap sm:block transition-colors",
                  scrolled ? "text-[#5C554C] dark:text-[#BEB7AD]" : "text-white/75"
                )}
              >
                {INSTITUTION_CONFIG.university}
              </p>
            </div>
          </Link>

          {/* Desktop Navigation (xl+ prevents Malayalam overlap at 1024px) */}
          <nav
            aria-label={t("common.publicNavAria")}
            className="hidden items-center gap-0.5 xl:flex"
          >
            <Link href="/about" aria-current={isActive("/about") ? "page" : undefined} className={linkClass("/about")}>
              {t("publicNav.about")}
            </Link>

            {/* Academics dropdown */}
            <div
              className="relative"
              onMouseEnter={() => setOpenDropdown("academics")}
              onMouseLeave={() => setOpenDropdown(null)}
            >
              <div className="inline-flex items-center">
                <Link
                  href="/academics"
                  aria-current={isActive("/academics") ? "page" : undefined}
                  className={linkClass("/academics")}
                >
                  {t("publicNav.academics")}
                </Link>
                <button
                  type="button"
                  aria-label={tf("ed.nav.openDropdown", { label: t("publicNav.academics") })}
                  aria-expanded={openDropdown === "academics"}
                  onClick={() =>
                    setOpenDropdown((prev) => (prev === "academics" ? null : "academics"))
                  }
                  className={cn(
                    "p-1 rounded-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E0B45B] cursor-pointer",
                    scrolled ? "text-[#5C554C] dark:text-[#BEB7AD]" : "text-white/80 hover:text-white"
                  )}
                >
                  <ChevronDown
                    className={cn(
                      "h-3.5 w-3.5 transition-transform duration-200",
                      openDropdown === "academics" ? "rotate-180" : ""
                    )}
                  />
                </button>
              </div>
              {openDropdown === "academics" ? (
                <div className="absolute left-0 top-full pt-2 w-64">
                  <div className="rounded-lg border border-[var(--ed-rule)] bg-[var(--ed-surface)] p-2 shadow-xl">
                    {academicsDropdown.map((item) => (
                      <Link
                        key={item.href}
                        href={item.href}
                        onClick={() => setOpenDropdown(null)}
                        className="block rounded-md px-3 py-2 text-xs font-medium text-[var(--ed-ink)] transition-colors hover:bg-[var(--ed-cardinal-soft)] hover:text-[#8C1515] dark:hover:text-[#F07A7A]"
                      >
                        {item.label}
                      </Link>
                    ))}
                  </div>
                </div>
              ) : null}
            </div>

            <Link
              href="/departments"
              aria-current={isActive("/departments") ? "page" : undefined}
              className={linkClass("/departments")}
            >
              {t("publicNav.departments")}
            </Link>

            <Link
              href="/faculty-directory"
              aria-current={isActive("/faculty-directory") ? "page" : undefined}
              className={linkClass("/faculty-directory")}
            >
              {t("ed.nav.facultyDirectory")}
            </Link>

            {/* News & Events dropdown */}
            <div
              className="relative"
              onMouseEnter={() => setOpenDropdown("events")}
              onMouseLeave={() => setOpenDropdown(null)}
            >
              <div className="inline-flex items-center">
                <Link
                  href="/events"
                  aria-current={isActive("/events") ? "page" : undefined}
                  className={linkClass("/events")}
                >
                  {t("ed.nav.newsEvents")}
                </Link>
                <button
                  type="button"
                  aria-label={tf("ed.nav.openDropdown", { label: t("ed.nav.newsEvents") })}
                  aria-expanded={openDropdown === "events"}
                  onClick={() =>
                    setOpenDropdown((prev) => (prev === "events" ? null : "events"))
                  }
                  className={cn(
                    "p-1 rounded-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E0B45B] cursor-pointer",
                    scrolled ? "text-[#5C554C] dark:text-[#BEB7AD]" : "text-white/80 hover:text-white"
                  )}
                >
                  <ChevronDown
                    className={cn(
                      "h-3.5 w-3.5 transition-transform duration-200",
                      openDropdown === "events" ? "rotate-180" : ""
                    )}
                  />
                </button>
              </div>
              {openDropdown === "events" ? (
                <div className="absolute left-0 top-full pt-2 w-56">
                  <div className="rounded-lg border border-[var(--ed-rule)] bg-[var(--ed-surface)] p-2 shadow-xl">
                    {eventsDropdown.map((item) => (
                      <Link
                        key={item.href}
                        href={item.href}
                        onClick={() => setOpenDropdown(null)}
                        className="block rounded-md px-3 py-2 text-xs font-medium text-[var(--ed-ink)] transition-colors hover:bg-[var(--ed-cardinal-soft)] hover:text-[#8C1515] dark:hover:text-[#F07A7A]"
                      >
                        {item.label}
                      </Link>
                    ))}
                  </div>
                </div>
              ) : null}
            </div>

            <Link
              href="/contact"
              aria-current={isActive("/contact") ? "page" : undefined}
              className={linkClass("/contact")}
            >
              {t("publicNav.contact")}
            </Link>
          </nav>

          {/* Right Auth Action + Mobile Toggle */}
          <div className="flex shrink-0 items-center gap-2">
            {session ? (
              <>
                <Link
                  href={ROLE_HOME_ROUTES[session.role]}
                  className={cn(
                    "hidden sm:inline-flex items-center gap-1.5 rounded-sm px-3.5 py-2 text-xs font-semibold whitespace-nowrap transition-all",
                    "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E0B45B]",
                    scrolled
                      ? "bg-[#8C1515] text-white hover:bg-[#6E1010]"
                      : "bg-white text-[#1C1408] hover:bg-[#FAF5EB]"
                  )}
                >
                  <span>{t(`role.${session.role}`)}</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
                <button
                  type="button"
                  onClick={handleSignOut}
                  aria-label={t("common.signOut")}
                  title={t("common.signOut")}
                  className={cn(
                    "hidden sm:inline-flex h-9 w-9 items-center justify-center rounded-sm border transition-colors cursor-pointer",
                    "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E0B45B]",
                    scrolled
                      ? "border-[var(--ed-rule)] text-[var(--ed-ink)] hover:bg-[var(--ed-canvas-alt)]"
                      : "border-white/30 text-white hover:bg-white/15"
                  )}
                >
                  <LogOut className="h-4 w-4" />
                </button>
              </>
            ) : (
              <Link
                href="/login"
                className={cn(
                  "hidden sm:inline-flex items-center gap-1.5 rounded-sm px-3.5 py-2 text-xs font-semibold whitespace-nowrap transition-all",
                  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E0B45B]",
                  scrolled
                    ? "bg-[#8C1515] text-white hover:bg-[#6E1010]"
                    : "border border-[#E0B45B]/75 bg-[#8C1515]/90 text-white hover:bg-[#8C1515]"
                )}
              >
                <LogIn className="h-3.5 w-3.5" />
                <span>{t("ed.nav.portalLogin")}</span>
              </Link>
            )}

            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              aria-label={t("common.openMenu")}
              aria-expanded={mobileMenuOpen}
              className={cn(
                "inline-flex h-10 w-10 items-center justify-center rounded-sm border transition-colors xl:hidden cursor-pointer",
                "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E0B45B]",
                scrolled
                  ? "border-[var(--ed-rule)] text-[var(--ed-ink)] hover:bg-[var(--ed-canvas-alt)]"
                  : "border-white/35 text-white hover:bg-white/15"
              )}
            >
              <Menu className="h-5 w-5" />
            </button>
          </div>
        </div>
      </header>

      {/* Animated Mobile / Tablet Slide-Over Drawer */}
      <div
        className={cn(
          "fixed inset-0 z-50 flex justify-end xl:hidden transition-opacity duration-300",
          mobileMenuOpen ? "pointer-events-auto opacity-100" : "pointer-events-none opacity-0"
        )}
        role="dialog"
        aria-modal="true"
        aria-hidden={!mobileMenuOpen}
        aria-label={t("common.publicMobileNavAria")}
      >
        <button
          type="button"
          className="fixed inset-0 bg-black/65 backdrop-blur-xs"
          aria-label={t("common.closeMenu")}
          onClick={() => setMobileMenuOpen(false)}
          tabIndex={mobileMenuOpen ? 0 : -1}
        />
        <div
          className={cn(
            "relative z-10 flex h-full w-80 max-w-[88vw] flex-col bg-[var(--ed-surface)] text-[var(--ed-ink)] shadow-2xl transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]",
            mobileMenuOpen ? "translate-x-0" : "translate-x-full"
          )}
        >
          <div className="flex h-16 items-center justify-between border-b border-[var(--ed-rule)] px-4">
            <div className="flex items-center gap-2.5">
              <IetMonogram />
              <span className="font-editorial-serif text-base font-semibold">
                IET · {SITE_CONFIG.appName}
              </span>
            </div>
            <button
              type="button"
              onClick={() => setMobileMenuOpen(false)}
              aria-label={t("common.closeMenu")}
              className="inline-flex h-9 w-9 items-center justify-center rounded-sm border border-[var(--ed-rule)] hover:bg-[var(--ed-canvas-alt)] cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          <nav
            aria-label={t("common.mobilePublicLinksAria")}
            className="flex-1 overflow-y-auto px-4 py-5 space-y-1"
          >
            {[
              { href: "/", label: t("publicNav.home") },
              { href: "/about", label: t("publicNav.about") },
              { href: "/academics", label: t("publicNav.academics") },
              { href: "/departments", label: t("publicNav.departments") },
              { href: "/faculty-directory", label: t("ed.nav.facultyDirectory") },
              { href: "/events", label: t("ed.nav.newsEvents") },
              { href: "/contact", label: t("publicNav.contact") },
            ].map((item) => (
              <Link
                key={item.href}
                href={item.href}
                aria-current={isActive(item.href) ? "page" : undefined}
                onClick={() => setMobileMenuOpen(false)}
                className={cn(
                  "flex items-center justify-between rounded-sm px-3.5 py-2.5 text-sm font-medium transition-colors",
                  isActive(item.href)
                    ? "bg-[#8C1515] text-white"
                    : "hover:bg-[var(--ed-canvas-alt)] hover:text-[#8C1515] dark:hover:text-[#F07A7A]"
                )}
              >
                <span>{item.label}</span>
                <ArrowRight className="h-3.5 w-3.5 opacity-60" />
              </Link>
            ))}

            <div className="my-4 h-px bg-[var(--ed-rule)]" />
            <p className="px-3.5 pb-1 text-[11px] font-semibold uppercase tracking-widest text-[var(--ed-ink-muted)]">
              {t("ed.footer.colAcademics")}
            </p>
            {[
              { href: "/#research", label: t("ed.footer.researchLink") },
              { href: "/#campus-life", label: t("ed.footer.campusLifeLink") },
              { href: "/#admissions", label: t("ed.footer.admissionsLink") },
              { href: "/library", label: t("ed.footer.aiLibraryLink") },
              { href: "/virtual-lab", label: t("ed.footer.virtualLabLink") },
            ].map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileMenuOpen(false)}
                className="block rounded-sm px-3.5 py-2 text-xs font-medium text-[var(--ed-ink-muted)] hover:bg-[var(--ed-canvas-alt)] hover:text-[var(--ed-ink)]"
              >
                {item.label}
              </Link>
            ))}

            <div className="my-4 h-px bg-[var(--ed-rule)]" />
            {session ? (
              <div className="space-y-2">
                <Link
                  href={ROLE_HOME_ROUTES[session.role]}
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex w-full items-center justify-between rounded-sm bg-[#8C1515] px-4 py-2.5 text-sm font-semibold text-white"
                >
                  <span>{tf("footer.openPortalLabel", { role: t(`role.${session.role}`) })}</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <button
                  type="button"
                  onClick={handleSignOut}
                  className="flex w-full items-center justify-center gap-2 rounded-sm border border-[var(--ed-rule)] px-4 py-2 text-sm font-medium hover:bg-[var(--ed-canvas-alt)] cursor-pointer"
                >
                  <LogOut className="h-4 w-4" />
                  {t("common.signOut")}
                </button>
              </div>
            ) : (
              <div className="space-y-2">
                <Link
                  href="/login"
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex w-full items-center justify-center gap-2 rounded-sm bg-[#8C1515] px-4 py-2.5 text-sm font-semibold text-white"
                >
                  <LogIn className="h-4 w-4" />
                  {t("ed.nav.portalLogin")}
                </Link>
                <Link
                  href="/select-role"
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex w-full items-center justify-center gap-2 rounded-sm border border-[var(--ed-rule)] px-4 py-2 text-sm font-medium hover:bg-[var(--ed-canvas-alt)]"
                >
                  <UserCog className="h-4 w-4" />
                  {t("common.switchRole")}
                </Link>
              </div>
            )}

            <div className="pt-4">
              <button
                type="button"
                onClick={handleReset}
                className="flex w-full items-center justify-center gap-2 rounded-sm border border-[var(--ed-rule)] px-4 py-2 text-xs font-medium text-[var(--ed-ink-muted)] hover:bg-[var(--ed-canvas-alt)] hover:text-[var(--ed-ink)] cursor-pointer"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                {t("common.resetPreferences")}
              </button>
            </div>
          </nav>
        </div>
      </div>

      <main id="public-main" className="flex-1">
        {children}
      </main>

      {/* Comprehensive University Editorial Footer */}
      <footer className="border-t-4 border-[#8C1515] bg-[#1A1312] text-[#E6DFD6]">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:grid-cols-2 sm:px-6 lg:grid-cols-5 lg:px-8">
          <div className="space-y-4 sm:col-span-2 lg:col-span-2">
            <div className="flex items-center gap-3">
              <IetMonogram inverted className="h-11 w-11" />
              <div className="leading-tight">
                <p className="font-editorial-serif text-lg font-semibold text-white">
                  {INSTITUTION_CONFIG.name}
                </p>
                <p className="text-xs text-[#E0B45B]">
                  {INSTITUTION_CONFIG.university} · {t("ed.nav.placeholderMark")}
                </p>
              </div>
            </div>
            <p className="max-w-md text-xs leading-relaxed text-[#CFC6BA]">
              {t("ed.footer.tagline")}
            </p>
            <p className="inline-flex items-center gap-2 rounded-sm border border-[#E0B45B]/35 bg-white/5 px-2.5 py-1 font-mono text-[11px] text-[#E0B45B]">
              {INSTITUTION_CONFIG.pilotDepartment.code} · {t("common.demoMode")}
            </p>
          </div>

          <div className="space-y-3">
            <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#E0B45B]">
              {t("ed.footer.colExplore")}
            </p>
            <ul className="space-y-2 text-xs">
              <li><Link href="/about" className="hover:text-white transition-colors">{t("publicNav.about")}</Link></li>
              <li><Link href="/departments" className="hover:text-white transition-colors">{t("publicNav.departments")}</Link></li>
              <li><Link href="/faculty-directory" className="hover:text-white transition-colors">{t("ed.nav.facultyDirectory")}</Link></li>
              <li><Link href="/events" className="hover:text-white transition-colors">{t("ed.nav.newsEvents")}</Link></li>
              <li><Link href="/contact" className="hover:text-white transition-colors">{t("publicNav.contact")}</Link></li>
            </ul>
          </div>

          <div className="space-y-3">
            <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#E0B45B]">
              {t("ed.footer.colAcademics")}
            </p>
            <ul className="space-y-2 text-xs">
              <li><Link href="/academics" className="hover:text-white transition-colors">{t("publicNav.academics")}</Link></li>
              <li><Link href="/#research" className="hover:text-white transition-colors">{t("ed.footer.researchLink")}</Link></li>
              <li><Link href="/#campus-life" className="hover:text-white transition-colors">{t("ed.footer.campusLifeLink")}</Link></li>
              <li><Link href="/#admissions" className="hover:text-white transition-colors">{t("ed.footer.admissionsLink")}</Link></li>
              <li><Link href="/library" className="hover:text-white transition-colors">{t("ed.footer.aiLibraryLink")}</Link></li>
              <li><Link href="/virtual-lab" className="hover:text-white transition-colors">{t("ed.footer.virtualLabLink")}</Link></li>
            </ul>
          </div>

          <div className="space-y-3">
            <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#E0B45B]">
              {t("ed.footer.colCampusOs")}
            </p>
            <ul className="space-y-2 text-xs">
              <li><Link href="/login" className="hover:text-white transition-colors">{t("ed.nav.portalLogin")}</Link></li>
              <li><Link href="/select-role" className="hover:text-white transition-colors">{t("auth.selectDemoRole")}</Link></li>
              <li><Link href="/student" className="hover:text-white transition-colors">{t("footer.studentPortal")}</Link></li>
              <li><Link href="/parent" className="hover:text-white transition-colors">{t("ed.footer.parentPortal")}</Link></li>
              <li><Link href="/faculty" className="hover:text-white transition-colors">{t("footer.facultyPortal")}</Link></li>
              <li><Link href="/admin" className="hover:text-white transition-colors">{t("footer.adminPortal")}</Link></li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/10 bg-[#140E0D]">
          <div className="mx-auto flex max-w-7xl flex-col gap-4 px-4 py-5 sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
            <div className="space-y-1 text-[11px] text-[#BFB5A8]">
              <p>{t("ed.footer.originNote")}</p>
              <p>{t("footer.disclaimer")}</p>
            </div>
            <div className="flex flex-wrap items-center gap-2 shrink-0">
              <Link
                href="/architecture"
                className="rounded-sm border border-white/15 px-2.5 py-1.5 text-[11px] text-white/85 hover:bg-white/10"
              >
                {t("footer.planLink")}
              </Link>
              <Link
                href="/design-system"
                className="rounded-sm border border-white/15 px-2.5 py-1.5 text-[11px] text-white/85 hover:bg-white/10"
              >
                {t("footer.designSystemLink")}
              </Link>
              <button
                type="button"
                onClick={handleReset}
                className="inline-flex items-center gap-1.5 rounded-sm border border-[#E0B45B]/45 bg-[#8C1515]/50 px-2.5 py-1.5 text-[11px] font-medium text-white hover:bg-[#8C1515] cursor-pointer"
              >
                <RotateCcw className="h-3 w-3" />
                {t("common.resetPreferences")}
              </button>
              {resetToast ? (
                <span role="status" className="text-[11px] text-[#E0B45B]">
                  {t("common.resetConfirmed")}
                </span>
              ) : null}
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
