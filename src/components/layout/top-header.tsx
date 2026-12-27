"use client";

import * as React from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  LogIn,
  LogOut,
  Menu,
  PanelLeftClose,
  PanelLeftOpen,
  RotateCcw,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button, buttonClasses } from "@/components/ui/button";
import { DemoModeBanner } from "@/components/shared/demo-mode-banner";
import { LanguageToggle } from "@/components/shared/language-toggle";
import { ThemeToggle } from "@/components/shared/theme-toggle";
import { useTheme } from "@/components/shared/theme-provider";
import { useDemoSession } from "@/features/auth/demo-session-provider";
import { useLibraryData } from "@/features/library/library-data-provider";
import { usePortalData } from "@/features/portal/portal-data-provider";
import { useVirtualLab } from "@/features/virtual-lab/virtual-lab-provider";
import { DEFAULT_LOCALE } from "@/i18n/config";
import { useLocale } from "@/i18n/use-locale";

interface TopHeaderProps {
  sidebarCollapsed: boolean;
  onToggleSidebar: () => void;
  onOpenMobileMenu: () => void;
}

export function TopHeader({
  sidebarCollapsed,
  onToggleSidebar,
  onOpenMobileMenu,
}: TopHeaderProps) {
  const router = useRouter();
  const { setTheme } = useTheme();
  const { setLocale, t } = useLocale();
  const { session, signOut, resetDemoSession } = useDemoSession();
  const { resetPortalData } = usePortalData();
  const { resetLibraryData } = useLibraryData();
  const { resetVirtualLabData } = useVirtualLab();
  const [resetMessage, setResetMessage] = React.useState(false);

  const handleReset = React.useCallback(() => {
    resetVirtualLabData();
    resetLibraryData();
    resetPortalData();
    resetDemoSession();
    setTheme("light");
    setLocale(DEFAULT_LOCALE);
    setResetMessage(true);
    window.setTimeout(() => setResetMessage(false), 3000);
  }, [resetDemoSession, resetLibraryData, resetPortalData, resetVirtualLabData, setLocale, setTheme]);

  const handleSignOut = React.useCallback(() => {
    signOut();
    router.push("/login");
  }, [router, signOut]);

  return (
    <header className="sticky top-0 z-30 flex h-16 shrink-0 items-center justify-between gap-2 border-b border-border bg-surface/95 px-4 backdrop-blur supports-[backdrop-filter]:bg-surface/80 sm:gap-3 sm:px-6">
      <div className="flex min-w-0 items-center gap-2.5">
        <Button
          variant="outline"
          size="icon"
          onClick={onOpenMobileMenu}
          aria-label={t("common.openMenu")}
          className="lg:hidden"
        >
          <Menu className="h-4 w-4" />
        </Button>

        <Button
          variant="ghost"
          size="icon"
          onClick={onToggleSidebar}
          aria-label={
            sidebarCollapsed ? t("common.expandSidebar") : t("common.collapseSidebar")
          }
          title={
            sidebarCollapsed ? t("common.expandSidebar") : t("common.collapseSidebar")
          }
          className="hidden lg:inline-flex"
        >
          {sidebarCollapsed ? (
            <PanelLeftOpen className="h-4 w-4" />
          ) : (
            <PanelLeftClose className="h-4 w-4" />
          )}
        </Button>

        <div className="min-w-0">
          <p className="truncate text-sm font-semibold text-foreground">
            {t("common.milestoneLabel")}
          </p>
        </div>

        <div className="hidden xl:block">
          <DemoModeBanner compact />
        </div>
      </div>

      <div className="flex items-center gap-1.5 sm:gap-2">
        {resetMessage ? (
          <span
            role="status"
            className="hidden rounded-md bg-emerald-500/15 px-2.5 py-1 text-xs font-medium text-emerald-700 dark:text-emerald-300 xl:inline-block"
          >
            {t("common.resetConfirmed")}
          </span>
        ) : null}

        {session ? (
          <>
            <Link
              href="/select-role"
              className="hidden sm:inline-flex items-center"
              title={`${t("common.activeRole")}: ${session.email}`}
            >
              <Badge variant="teal" className="capitalize h-7 px-2.5">
                {t(`role.${session.role}`)}
              </Badge>
            </Link>
            <Button
              variant="outline"
              size="sm"
              onClick={handleSignOut}
              className="h-9 px-2.5 text-xs"
              title={t("common.signOut")}
            >
              <LogOut className="h-3.5 w-3.5" />
              <span className="hidden md:inline">{t("common.signOut")}</span>
            </Button>
          </>
        ) : (
          <Link
            href="/login"
            className={buttonClasses({
              variant: "default",
              size: "sm",
              className: "h-9 px-3 text-xs",
            })}
          >
            <LogIn className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">{t("common.signIn")}</span>
          </Link>
        )}

        <Button
          variant="ghost"
          size="sm"
          onClick={handleReset}
          className="hidden md:inline-flex h-9 text-xs text-muted-foreground hover:text-foreground"
          title={t("common.resetPreferences")}
        >
          <RotateCcw className="h-3.5 w-3.5" />
          <span className="hidden lg:inline">{t("common.resetPreferences")}</span>
        </Button>

        <LanguageToggle />
        <ThemeToggle />
      </div>
    </header>
  );
}
