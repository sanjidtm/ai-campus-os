"use client";

import * as React from "react";
import { Menu, PanelLeftClose, PanelLeftOpen, RotateCcw } from "lucide-react";
import { Button } from "@/components/ui/button";
import { DemoModeBanner } from "@/components/shared/demo-mode-banner";
import { LanguageToggle } from "@/components/shared/language-toggle";
import { ThemeToggle } from "@/components/shared/theme-toggle";
import { useTheme } from "@/components/shared/theme-provider";
import { DEFAULT_LOCALE } from "@/i18n/config";
import { useLocale } from "@/i18n/use-locale";
import { resetDemoPreferences } from "@/services/demo-storage";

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
  const { setTheme } = useTheme();
  const { setLocale, t } = useLocale();
  const [resetMessage, setResetMessage] = React.useState(false);

  const handleReset = React.useCallback(() => {
    resetDemoPreferences();
    setTheme("light");
    setLocale(DEFAULT_LOCALE);
    setResetMessage(true);
    window.setTimeout(() => setResetMessage(false), 3000);
  }, [setLocale, setTheme]);

  return (
    <header className="sticky top-0 z-30 flex h-16 shrink-0 items-center justify-between gap-3 border-b border-border bg-surface/95 px-4 backdrop-blur supports-[backdrop-filter]:bg-surface/80 sm:px-6">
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

        <div className="hidden md:block">
          <DemoModeBanner compact />
        </div>
      </div>

      <div className="flex items-center gap-2">
        {resetMessage ? (
          <span
            role="status"
            className="hidden rounded-md bg-emerald-500/15 px-2.5 py-1 text-xs font-medium text-emerald-700 dark:text-emerald-300 xl:inline-block"
          >
            {t("common.resetConfirmed")}
          </span>
        ) : null}

        <Button
          variant="ghost"
          size="sm"
          onClick={handleReset}
          className="hidden sm:inline-flex h-9 text-xs text-muted-foreground hover:text-foreground"
          title={t("common.resetPreferences")}
        >
          <RotateCcw className="h-3.5 w-3.5" />
          <span className="hidden md:inline">{t("common.resetPreferences")}</span>
        </Button>

        <LanguageToggle />
        <ThemeToggle />
      </div>
    </header>
  );
}
