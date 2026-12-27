"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { BrandMark } from "@/components/shared/brand-mark";
import { PublicShell } from "@/components/layout/public-shell";
import { SidebarNav } from "@/components/layout/sidebar-nav";
import { TopHeader } from "@/components/layout/top-header";
import { INSTITUTION_CONFIG } from "@/config/institution";
import { PUBLIC_ROUTE_SET } from "@/config/navigation";
import { SITE_CONFIG } from "@/config/site";
import { useLocale } from "@/i18n/use-locale";
import { cn } from "@/lib/utils";

export function AppShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const [sidebarCollapsed, setSidebarCollapsed] = React.useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = React.useState(false);
  const { t } = useLocale();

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

  // Render dedicated college-website chrome for the 7 Public Website routes.
  if (PUBLIC_ROUTE_SET.has(pathname)) {
    return <PublicShell>{children}</PublicShell>;
  }

  return (
    <div className="flex min-h-screen w-full bg-background text-foreground">
      {/* Desktop persistent left sidebar */}
      <aside
        className={cn(
          "hidden lg:flex lg:flex-col lg:shrink-0 bg-sidebar text-sidebar-foreground border-r border-white/10 transition-[width] duration-200 sticky top-0 h-screen",
          sidebarCollapsed ? "w-20" : "w-68"
        )}
      >
        <div
          className={cn(
            "flex h-16 shrink-0 items-center border-b border-white/10 px-4",
            sidebarCollapsed ? "justify-center" : "gap-3"
          )}
        >
          <Link
            href="/"
            className="flex min-w-0 items-center gap-3 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent rounded-lg"
          >
            <BrandMark className="bg-white/10 ring-white/15" />
            {!sidebarCollapsed ? (
              <div className="min-w-0 leading-tight">
                <p className="truncate text-sm font-bold text-white">
                  {SITE_CONFIG.appName}
                </p>
                <p className="truncate text-[11px] text-sidebar-muted">
                  {INSTITUTION_CONFIG.shortName} · {INSTITUTION_CONFIG.university}
                </p>
              </div>
            ) : null}
          </Link>
        </div>

        <SidebarNav collapsed={sidebarCollapsed} />
      </aside>

      {/* Mobile slide-over drawer */}
      {mobileMenuOpen ? (
        <div
          className="fixed inset-0 z-50 flex lg:hidden"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation"
        >
          <button
            type="button"
            className="fixed inset-0 bg-slate-950/60 backdrop-blur-xs"
            aria-label={t("common.closeMenu")}
            onClick={() => setMobileMenuOpen(false)}
          />
          <aside className="relative z-10 flex h-full w-72 max-w-[85vw] flex-col bg-sidebar text-sidebar-foreground shadow-2xl">
            <div className="flex h-16 shrink-0 items-center justify-between border-b border-white/10 px-4">
              <Link
                href="/"
                onClick={() => setMobileMenuOpen(false)}
                className="flex min-w-0 items-center gap-3"
              >
                <BrandMark className="bg-white/10 ring-white/15" />
                <div className="min-w-0 leading-tight">
                  <p className="truncate text-sm font-bold text-white">
                    {SITE_CONFIG.appName}
                  </p>
                  <p className="truncate text-[11px] text-sidebar-muted">
                    {INSTITUTION_CONFIG.shortName} · {SITE_CONFIG.phaseLabel}
                  </p>
                </div>
              </Link>
              <Button
                variant="ghost"
                size="icon"
                aria-label={t("common.closeMenu")}
                onClick={() => setMobileMenuOpen(false)}
                className="text-sidebar-foreground hover:bg-white/10 hover:text-white"
              >
                <X className="h-4 w-4" />
              </Button>
            </div>
            <SidebarNav onNavigate={() => setMobileMenuOpen(false)} />
          </aside>
        </div>
      ) : null}

      {/* Main content area */}
      <div className="flex min-w-0 flex-1 flex-col">
        <TopHeader
          sidebarCollapsed={sidebarCollapsed}
          onToggleSidebar={() => setSidebarCollapsed((prev) => !prev)}
          onOpenMobileMenu={() => setMobileMenuOpen(true)}
        />

        <main className="mx-auto flex w-full max-w-7xl flex-1 flex-col gap-6 px-4 py-6 sm:px-6 lg:px-8">
          {children}
        </main>

        <footer className="border-t border-border bg-surface/60 px-4 py-4 text-xs text-muted-foreground sm:px-6 lg:px-8">
          <div className="mx-auto flex max-w-7xl flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
            <p>{t("footer.disclaimer")}</p>
            <p className="shrink-0 font-mono text-[11px]">
              v{SITE_CONFIG.version} · {SITE_CONFIG.currentMilestoneLabel}
            </p>
          </div>
        </footer>
      </div>
    </div>
  );
}
