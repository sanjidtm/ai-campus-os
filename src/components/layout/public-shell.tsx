"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  ArrowRight,
  LogIn,
  LogOut,
  Menu,
  RotateCcw,
  UserCog,
  X,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button, buttonClasses } from "@/components/ui/button";
import { BrandMark } from "@/components/shared/brand-mark";
import { LanguageToggle } from "@/components/shared/language-toggle";
import { ThemeToggle } from "@/components/shared/theme-toggle";
import { useTheme } from "@/components/shared/theme-provider";
import { INSTITUTION_CONFIG } from "@/config/institution";
import { PUBLIC_NAV_ITEMS } from "@/config/navigation";
import { SITE_CONFIG } from "@/config/site";
import { ROLE_HOME_ROUTES } from "@/data/demo-accounts";
import { useDemoSession } from "@/features/auth/demo-session-provider";
import { useLibraryData } from "@/features/library/library-data-provider";
import { usePortalData } from "@/features/portal/portal-data-provider";
import { useVirtualLab } from "@/features/virtual-lab/virtual-lab-provider";
import { DEFAULT_LOCALE } from "@/i18n/config";
import { useLocale } from "@/i18n/use-locale";
import { cn } from "@/lib/utils";

export function PublicShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const { setTheme } = useTheme();
  const { setLocale, t, tf } = useLocale();
  const { session, signOut, resetDemoSession } = useDemoSession();
  const { resetPortalData } = usePortalData();
  const { resetLibraryData } = useLibraryData();
  const { resetVirtualLabData } = useVirtualLab();
  const [mobileMenuOpen, setMobileMenuOpen] = React.useState(false);
  const [resetToast, setResetToast] = React.useState(false);

  React.useEffect(() => {
    if (!mobileMenuOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [mobileMenuOpen]);

  const handleReset = React.useCallback(() => {
    resetVirtualLabData();
    resetLibraryData();
    resetPortalData();
    resetDemoSession();
    setTheme("light");
    setLocale(DEFAULT_LOCALE);
    setResetToast(true);
    window.setTimeout(() => setResetToast(false), 3000);
  }, [resetDemoSession, resetLibraryData, resetPortalData, resetVirtualLabData, setLocale, setTheme]);

  const handleSignOut = React.useCallback(() => {
    signOut();
    setMobileMenuOpen(false);
    router.push("/");
  }, [router, signOut]);

  return (
    <div className="flex min-h-screen w-full flex-col overflow-x-clip bg-background text-foreground">
      {/* Slim Demo Mode notice strip */}
      <div className="border-b border-accent/35 bg-primary text-white">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-2 px-4 py-1.5 text-[11px] sm:px-6 lg:px-8">
          <div className="flex min-w-0 items-center gap-2">
            <Badge
              variant="gold"
              className="border-accent/60 bg-accent text-[#102A43] px-2 py-0 text-[10px] font-bold uppercase tracking-wide"
            >
              {t("common.demoMode")}
            </Badge>
            <span className="truncate text-sky-100/90">{t("common.demoNotice")}</span>
          </div>
          <div className="hidden items-center gap-3 md:flex">
            <Link
              href="/architecture"
              className="text-sky-100/80 underline-offset-4 hover:text-white hover:underline whitespace-nowrap"
            >
              {t("footer.planLink")}
            </Link>
            <Link
              href="/design-system"
              className="text-sky-100/80 underline-offset-4 hover:text-white hover:underline whitespace-nowrap"
            >
              {t("footer.designSystemLink")}
            </Link>
          </div>
        </div>
      </div>

      {/* Main Sticky Public Navbar */}
      <header className="sticky top-0 z-30 border-b border-border bg-surface/95 backdrop-blur supports-[backdrop-filter]:bg-surface/85">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-3 px-4 sm:px-6 lg:px-8">
          <Link
            href="/"
            className="flex shrink-0 items-center gap-2.5 rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
          >
            <BrandMark />
            <div className="min-w-0 leading-tight">
              <p className="truncate text-sm font-bold text-foreground sm:text-base whitespace-nowrap">
                {SITE_CONFIG.appName}
              </p>
              <p className="hidden truncate text-[11px] text-muted-foreground sm:block whitespace-nowrap">
                {INSTITUTION_CONFIG.shortName} · {INSTITUTION_CONFIG.university}
              </p>
            </div>
          </Link>

          <nav
            aria-label={t("common.publicNavAria")}
            className="hidden min-w-0 items-center gap-0.5 xl:flex"
          >
            {PUBLIC_NAV_ITEMS.map((item) => {
              const isActive =
                item.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(item.href);

              return (
                <Link
                  key={item.id}
                  href={item.href}
                  aria-current={isActive ? "page" : undefined}
                  className={cn(
                    "rounded-lg px-2.5 py-2 text-[13px] font-medium transition-colors whitespace-nowrap",
                    "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-surface",
                    isActive
                      ? "bg-primary/10 text-primary dark:bg-primary/25 dark:text-sky-100"
                      : "text-muted-foreground hover:bg-muted hover:text-foreground"
                  )}
                >
                  {t(item.labelKey)}
                </Link>
              );
            })}
          </nav>

          <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
            <LanguageToggle />
            <ThemeToggle />

            {session ? (
              <>
                <Link
                  href={ROLE_HOME_ROUTES[session.role]}
                  className={buttonClasses({
                    variant: "secondary",
                    size: "sm",
                    className: "hidden sm:inline-flex h-9 px-3 text-xs",
                  })}
                >
                  <span className="capitalize">{t(`role.${session.role}`)}</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={handleSignOut}
                  aria-label={t("common.signOut")}
                  title={t("common.signOut")}
                  className="hidden sm:inline-flex"
                >
                  <LogOut className="h-4 w-4" />
                </Button>
              </>
            ) : (
              <>
                <Link
                  href="/select-role"
                  className={buttonClasses({
                    variant: "outline",
                    size: "sm",
                    className: "hidden 2xl:inline-flex h-9 px-3 text-xs",
                  })}
                >
                  <UserCog className="h-3.5 w-3.5" />
                  {t("common.switchRole")}
                </Link>
                <Link
                  href="/login"
                  className={buttonClasses({
                    variant: "default",
                    size: "sm",
                    className: "hidden sm:inline-flex h-9 px-3 text-xs",
                  })}
                >
                  <LogIn className="h-3.5 w-3.5" />
                  {t("common.signIn")}
                </Link>
              </>
            )}

            <Button
              variant="outline"
              size="icon"
              onClick={() => setMobileMenuOpen(true)}
              aria-label={t("common.openMenu")}
              className="xl:hidden"
            >
              <Menu className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer */}
      {mobileMenuOpen ? (
        <div
          className="fixed inset-0 z-50 flex justify-end xl:hidden"
          role="dialog"
          aria-modal="true"
          aria-label={t("common.publicMobileNavAria")}
        >
          <button
            type="button"
            className="fixed inset-0 bg-slate-950/60 backdrop-blur-xs"
            aria-label={t("common.closeMenu")}
            onClick={() => setMobileMenuOpen(false)}
          />
          <div className="relative z-10 flex h-full w-80 max-w-[88vw] flex-col bg-surface shadow-2xl">
            <div className="flex h-16 items-center justify-between border-b border-border px-4">
              <div className="flex items-center gap-2.5">
                <BrandMark />
                <span className="text-sm font-bold text-foreground">
                  {SITE_CONFIG.appName}
                </span>
              </div>
              <Button
                variant="ghost"
                size="icon"
                aria-label={t("common.closeMenu")}
                onClick={() => setMobileMenuOpen(false)}
              >
                <X className="h-4 w-4" />
              </Button>
            </div>

            <nav aria-label={t("common.mobilePublicLinksAria")} className="flex-1 space-y-1 overflow-y-auto p-4">
              {PUBLIC_NAV_ITEMS.map((item) => {
                const isActive =
                  item.href === "/"
                    ? pathname === "/"
                    : pathname.startsWith(item.href);

                return (
                  <Link
                    key={item.id}
                    href={item.href}
                    aria-current={isActive ? "page" : undefined}
                    onClick={() => setMobileMenuOpen(false)}
                    className={cn(
                      "flex items-center rounded-lg px-3.5 py-2.5 text-sm font-medium transition-colors",
                      isActive
                        ? "bg-primary text-white"
                        : "text-foreground hover:bg-muted"
                    )}
                  >
                    {t(item.labelKey)}
                  </Link>
                );
              })}

              <div className="my-4 h-px bg-border" />

              {session ? (
                <div className="space-y-2">
                  <Link
                    href={ROLE_HOME_ROUTES[session.role]}
                    onClick={() => setMobileMenuOpen(false)}
                    className={buttonClasses({
                      variant: "secondary",
                      className: "w-full justify-between",
                    })}
                  >
                    <span>
                      {tf("footer.openPortalLabel", { role: t(`role.${session.role}`) })}
                    </span>
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                  <Button
                    variant="outline"
                    className="w-full"
                    onClick={handleSignOut}
                  >
                    <LogOut className="h-4 w-4" />
                    {t("common.signOut")}
                  </Button>
                </div>
              ) : (
                <div className="space-y-2">
                  <Link
                    href="/login"
                    onClick={() => setMobileMenuOpen(false)}
                    className={buttonClasses({ variant: "default", className: "w-full" })}
                  >
                    <LogIn className="h-4 w-4" />
                    {t("common.signIn")}
                  </Link>
                  <Link
                    href="/select-role"
                    onClick={() => setMobileMenuOpen(false)}
                    className={buttonClasses({ variant: "outline", className: "w-full" })}
                  >
                    <UserCog className="h-4 w-4" />
                    {t("common.switchRole")}
                  </Link>
                </div>
              )}

              <div className="pt-4 space-y-1 text-xs">
                <Link
                  href="/architecture"
                  onClick={() => setMobileMenuOpen(false)}
                  className="block rounded-md px-3 py-1.5 text-muted-foreground hover:bg-muted hover:text-foreground"
                >
                  {t("footer.archPlanLink")}
                </Link>
                <Link
                  href="/design-system"
                  onClick={() => setMobileMenuOpen(false)}
                  className="block rounded-md px-3 py-1.5 text-muted-foreground hover:bg-muted hover:text-foreground"
                >
                  {t("footer.designSystemShowcase")}
                </Link>
                <div className="pt-2">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={handleReset}
                    className="w-full"
                  >
                    <RotateCcw className="h-3.5 w-3.5" />
                    {t("common.resetPreferences")}
                  </Button>
                </div>
              </div>
            </nav>
          </div>
        </div>
      ) : null}

      <main className="flex-1">{children}</main>

      {/* Rich Public Footer */}
      <footer className="border-t border-border bg-primary text-sky-100">
        <div className="mx-auto grid max-w-7xl gap-8 px-4 py-12 sm:grid-cols-2 sm:px-6 lg:grid-cols-4 lg:px-8">
          <div className="space-y-3 sm:col-span-2 lg:col-span-1">
            <div className="flex items-center gap-2.5">
              <BrandMark className="bg-white/10 ring-white/20" />
              <div className="leading-tight">
                <p className="text-sm font-bold text-white">{SITE_CONFIG.appName}</p>
                <p className="text-[11px] text-sky-200/80">
                  {INSTITUTION_CONFIG.shortName} · {SITE_CONFIG.phaseLabel}
                </p>
              </div>
            </div>
            <p className="text-xs leading-relaxed text-sky-100/80">
              {INSTITUTION_CONFIG.name}, {INSTITUTION_CONFIG.university}. {t("footer.pilotPrefix")}{" "}
              <span className="font-mono text-[#F4D285]">
                {INSTITUTION_CONFIG.pilotDepartment.code}
              </span>
              .
            </p>
          </div>

          <div className="space-y-2.5">
            <p className="text-xs font-semibold uppercase tracking-wider text-white">
              {t("footer.publicWebsite")}
            </p>
            <ul className="space-y-1.5 text-xs">
              {PUBLIC_NAV_ITEMS.map((item) => (
                <li key={item.id}>
                  <Link
                    href={item.href}
                    className="text-sky-100/80 transition-colors hover:text-white"
                  >
                    {t(item.labelKey)}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-2.5">
            <p className="text-xs font-semibold uppercase tracking-wider text-white">
              {t("footer.demoPortalsAuth")}
            </p>
            <ul className="space-y-1.5 text-xs">
              <li>
                <Link href="/login" className="text-sky-100/80 hover:text-white">
                  {t("nav.login")}
                </Link>
              </li>
              <li>
                <Link href="/select-role" className="text-sky-100/80 hover:text-white">
                  {t("auth.selectDemoRole")}
                </Link>
              </li>
              <li>
                <Link href="/student" className="text-sky-100/80 hover:text-white">
                  {t("footer.studentPortal")}
                </Link>
              </li>
              <li>
                <Link href="/faculty" className="text-sky-100/80 hover:text-white">
                  {t("footer.facultyPortal")}
                </Link>
              </li>
              <li>
                <Link href="/admin" className="text-sky-100/80 hover:text-white">
                  {t("footer.adminPortal")}
                </Link>
              </li>
            </ul>
          </div>

          <div className="space-y-2.5">
            <p className="text-xs font-semibold uppercase tracking-wider text-white">
              {t("footer.foundationControls")}
            </p>
            <ul className="space-y-1.5 text-xs">
              <li>
                <Link href="/design-system" className="text-sky-100/80 hover:text-white">
                  {t("footer.designSystemLink")}
                </Link>
              </li>
              <li>
                <Link href="/architecture" className="text-sky-100/80 hover:text-white">
                  {t("footer.archPlanLink")}
                </Link>
              </li>
            </ul>
            <div className="pt-2 flex flex-wrap items-center gap-2">
              <Button
                variant="outline"
                size="sm"
                onClick={handleReset}
                className="h-8 border-white/25 bg-white/10 text-xs text-white hover:bg-white/20"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                {t("common.resetPreferences")}
              </Button>
              {resetToast ? (
                <span role="status" className="text-[11px] text-[#F4D285]">
                  {t("common.resetConfirmed")}
                </span>
              ) : null}
            </div>
          </div>
        </div>

        <div className="border-t border-white/10">
          <div className="mx-auto flex max-w-7xl flex-col gap-2 px-4 py-4 text-[11px] text-sky-200/80 sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
            <p>{t("footer.disclaimer")}</p>
            <p className="shrink-0 font-mono">
              v{SITE_CONFIG.version} · {t("common.milestoneLabel")}
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
