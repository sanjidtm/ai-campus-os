"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  BookOpenCheck,
  Building2,
  FlaskConical,
  Globe,
  GraduationCap,
  LayoutDashboard,
  Library,
  Network,
  Palette,
  ShieldCheck,
  Users,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { ACTIVE_NAV_ITEMS, PLANNED_NAV_ITEMS } from "@/config/navigation";
import { INSTITUTION_CONFIG } from "@/config/institution";
import { useLocale } from "@/i18n/use-locale";
import { cn } from "@/lib/utils";
import type { NavItem } from "@/types";

const NAV_ICONS: Record<NavItem["icon"], React.ComponentType<{ className?: string }>> = {
  LayoutDashboard,
  Palette,
  Network,
  Globe,
  ShieldCheck,
  GraduationCap,
  Users,
  BookOpenCheck,
  Building2,
  Library,
  FlaskConical,
};

interface SidebarNavProps {
  collapsed?: boolean;
  onNavigate?: () => void;
}

export function SidebarNav({ collapsed = false, onNavigate }: SidebarNavProps) {
  const pathname = usePathname();
  const { t } = useLocale();

  return (
    <nav aria-label="Main navigation" className="flex flex-1 flex-col gap-5 overflow-y-auto px-3 py-4">
      <div className="space-y-1">
        {!collapsed ? (
          <p className="px-2.5 pb-1 text-[11px] font-semibold uppercase tracking-wider text-sidebar-muted">
            {t("common.activeSection")}
          </p>
        ) : null}
        {ACTIVE_NAV_ITEMS.map((item) => {
          const Icon = NAV_ICONS[item.icon];
          const isActive =
            item.href === "/" ? pathname === "/" : pathname.startsWith(item.href);

          return (
            <Link
              key={item.id}
              href={item.href}
              onClick={onNavigate}
              title={collapsed ? t(item.labelKey) : undefined}
              className={cn(
                "flex items-center gap-3 rounded-lg px-2.5 py-2 text-sm font-medium transition-colors",
                "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-sidebar",
                collapsed ? "justify-center" : "",
                isActive
                  ? "bg-sidebar-active text-white shadow-sm"
                  : "text-sidebar-foreground/85 hover:bg-white/10 hover:text-white"
              )}
            >
              <Icon
                className={cn(
                  "h-4 w-4 shrink-0",
                  isActive ? "text-accent" : "text-sidebar-muted"
                )}
              />
              {!collapsed ? <span className="truncate">{t(item.labelKey)}</span> : null}
            </Link>
          );
        })}
      </div>

      <div className="space-y-1">
        {!collapsed ? (
          <p className="px-2.5 pb-1 text-[11px] font-semibold uppercase tracking-wider text-sidebar-muted">
            {t("common.plannedSection")}
          </p>
        ) : (
          <div className="mx-2 h-px bg-white/10" />
        )}
        {PLANNED_NAV_ITEMS.map((item) => {
          const Icon = NAV_ICONS[item.icon];

          return (
            <Link
              key={item.id}
              href={item.href}
              onClick={onNavigate}
              title={collapsed ? `${t(item.labelKey)} (${item.badge ?? ""})` : undefined}
              className={cn(
                "flex items-center justify-between gap-2 rounded-lg px-2.5 py-2 text-sm transition-colors",
                "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-sidebar",
                collapsed ? "justify-center" : "",
                "text-sidebar-foreground/65 hover:bg-white/10 hover:text-sidebar-foreground"
              )}
            >
              <span className="flex min-w-0 items-center gap-3">
                <Icon className="h-4 w-4 shrink-0 text-sidebar-muted" />
                {!collapsed ? (
                  <span className="truncate">{t(item.labelKey)}</span>
                ) : null}
              </span>
              {!collapsed && item.badge ? (
                <Badge className="border-white/15 bg-white/10 text-[10px] text-sidebar-foreground/80 px-1.5 py-0">
                  {item.badge}
                </Badge>
              ) : null}
            </Link>
          );
        })}
      </div>

      {!collapsed ? (
        <div className="mt-auto rounded-lg border border-white/10 bg-white/5 p-3 text-xs text-sidebar-foreground/80">
          <p className="font-semibold text-white">{t("common.pilotContext")}</p>
          <p className="mt-0.5 text-sidebar-muted">
            {INSTITUTION_CONFIG.pilotDepartment.name}
          </p>
          <p className="mt-1 font-mono text-[10px] text-accent">
            {INSTITUTION_CONFIG.pilotDepartment.code} · {t("common.configurable")}
          </p>
        </div>
      ) : null}
    </nav>
  );
}
