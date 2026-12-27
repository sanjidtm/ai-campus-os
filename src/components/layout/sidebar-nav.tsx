"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Award,
  BarChart3,
  Bell,
  Bookmark,
  BookOpen,
  BookOpenCheck,
  Bot,
  Building2,
  CalendarCheck,
  CalendarDays,
  CalendarOff,
  ClipboardList,
  FileText,
  FlaskConical,
  Globe,
  GraduationCap,
  KeyRound,
  LayoutDashboard,
  Library,
  LogIn,
  MessageSquare,
  Network,
  Palette,
  RefreshCcw,
  Settings,
  ShieldCheck,
  User,
  UserCog,
  Users,
  Wallet,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import {
  ACTIVE_NAV_ITEMS,
  AUTH_NAV_ITEMS,
  getRoleNavItems,
  PLANNED_NAV_ITEMS,
} from "@/config/navigation";
import { INSTITUTION_CONFIG } from "@/config/institution";
import { useDemoSession } from "@/features/auth/demo-session-provider";
import { useLocale } from "@/i18n/use-locale";
import { cn } from "@/lib/utils";
import type { NavIconName, NavItem } from "@/types";

const NAV_ICONS: Record<NavIconName, React.ComponentType<{ className?: string }>> = {
  LayoutDashboard,
  Palette,
  Network,
  LogIn,
  UserCog,
  KeyRound,
  RefreshCcw,
  Globe,
  ShieldCheck,
  GraduationCap,
  Users,
  BookOpenCheck,
  Building2,
  Library,
  FlaskConical,
  User,
  CalendarCheck,
  CalendarDays,
  BookOpen,
  ClipboardList,
  FileText,
  Award,
  CalendarOff,
  Bell,
  Bot,
  Wallet,
  MessageSquare,
  BarChart3,
  Settings,
  Bookmark,
};

interface SidebarNavProps {
  collapsed?: boolean;
  onNavigate?: () => void;
}

export function SidebarNav({ collapsed = false, onNavigate }: SidebarNavProps) {
  const pathname = usePathname();
  const { session } = useDemoSession();
  const { t } = useLocale();

  const roleNavItems = session ? getRoleNavItems(session.role) : [];

  const translateBadge = (badge: string) => {
    if (badge === "Demo") return t("badge.demo");
    if (badge === "Live") return t("badge.live");
    if (badge === "Meta") return t("badge.meta");
    return badge;
  };

  const renderLink = (item: NavItem, muted = false) => {
    const Icon = NAV_ICONS[item.icon];
    const isActive = item.exactMatch
      ? pathname === item.href
      : !item.href.includes("#") &&
        (pathname === item.href || pathname.startsWith(`${item.href}/`));
    const badgeText = item.badge ? translateBadge(item.badge) : null;

    return (
      <Link
        key={item.id}
        href={item.href}
        onClick={onNavigate}
        aria-current={isActive ? "page" : undefined}
        title={
          collapsed
            ? `${t(item.labelKey)}${badgeText ? ` (${badgeText})` : ""}`
            : undefined
        }
        className={cn(
          "flex items-center justify-between gap-2 rounded-lg px-2.5 py-2 text-sm transition-colors",
          "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-sidebar",
          collapsed ? "justify-center" : "",
          isActive
            ? "bg-sidebar-active font-medium text-white shadow-sm"
            : muted
              ? "text-sidebar-foreground/70 hover:bg-white/10 hover:text-sidebar-foreground"
              : "font-medium text-sidebar-foreground/85 hover:bg-white/10 hover:text-white"
        )}
      >
        <span className="flex min-w-0 items-center gap-3">
          <Icon
            className={cn(
              "h-4 w-4 shrink-0",
              isActive ? "text-accent" : "text-sidebar-muted"
            )}
          />
          {!collapsed ? <span className="truncate">{t(item.labelKey)}</span> : null}
        </span>
        {!collapsed && badgeText ? (
          <Badge className="border-white/15 bg-white/10 px-1.5 py-0 text-[10px] text-sidebar-foreground/85 shrink-0">
            {badgeText}
          </Badge>
        ) : null}
      </Link>
    );
  };

  return (
    <nav
      aria-label={t("common.mainNavAria")}
      className="flex flex-1 flex-col gap-5 overflow-y-auto px-3 py-4"
    >
      {session ? (
        <div className="space-y-1">
          {!collapsed ? (
            <p className="px-2.5 pb-1 text-[11px] font-semibold uppercase tracking-wider text-accent">
              {t("common.rolePortalSection")}
            </p>
          ) : null}
          {roleNavItems.map((item) => renderLink(item))}
        </div>
      ) : null}

      <div className="space-y-1">
        {!collapsed ? (
          <p className="px-2.5 pb-1 text-[11px] font-semibold uppercase tracking-wider text-sidebar-muted">
            {t("common.activeSection")}
          </p>
        ) : (
          <div className="mx-2 h-px bg-white/10" />
        )}
        {ACTIVE_NAV_ITEMS.map((item) => renderLink(item))}
      </div>

      <div className="space-y-1">
        {!collapsed ? (
          <p className="px-2.5 pb-1 text-[11px] font-semibold uppercase tracking-wider text-sidebar-muted">
            {t("common.authSection")}
          </p>
        ) : (
          <div className="mx-2 h-px bg-white/10" />
        )}
        {AUTH_NAV_ITEMS.map((item) => renderLink(item))}
      </div>

      {!session ? (
        <div className="space-y-1">
          {!collapsed ? (
            <p className="px-2.5 pb-1 text-[11px] font-semibold uppercase tracking-wider text-sidebar-muted">
              {t("common.plannedSection")}
            </p>
          ) : (
            <div className="mx-2 h-px bg-white/10" />
          )}
          {PLANNED_NAV_ITEMS.map((item) => renderLink(item, true))}
        </div>
      ) : null}

      {!collapsed ? (
        <div className="mt-auto space-y-2">
          {session ? (
            <div className="rounded-lg border border-accent/30 bg-white/10 p-3 text-xs">
              <div className="flex items-center justify-between gap-2">
                <p className="font-semibold text-white">{session.displayName}</p>
                <Badge variant="gold" className="capitalize px-1.5 py-0 text-[10px]">
                  {t(`role.${session.role}`)}
                </Badge>
              </div>
              <p className="mt-0.5 truncate font-mono text-[11px] text-sidebar-muted">
                {session.email}
              </p>
            </div>
          ) : null}

          <div className="rounded-lg border border-white/10 bg-white/5 p-3 text-xs text-sidebar-foreground/80">
            <p className="font-semibold text-white">{t("common.pilotContext")}</p>
            <p className="mt-0.5 text-sidebar-muted">
              {INSTITUTION_CONFIG.pilotDepartment.name}
            </p>
            <p className="mt-1 font-mono text-[10px] text-accent">
              {INSTITUTION_CONFIG.pilotDepartment.code} · {t("common.configurable")}
            </p>
          </div>
        </div>
      ) : null}
    </nav>
  );
}
