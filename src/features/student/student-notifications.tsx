"use client";

import * as React from "react";
import { Bell, CheckCheck, CheckCircle2 } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { DemoModeBanner } from "@/components/shared/demo-mode-banner";
import { EmptyState } from "@/components/shared/empty-state";
import { PageHeader } from "@/components/shared/page-header";
import { RouteGuard } from "@/features/auth/route-guard";
import { usePortalData } from "@/features/portal/portal-data-provider";
import { useLocale } from "@/i18n/use-locale";

export function StudentNotificationsView() {
  return (
    <RouteGuard route="/student/notifications" routeTitle="Notifications" allowedRoles={["student"]}>
      <StudentNotificationsContent />
    </RouteGuard>
  );
}

function StudentNotificationsContent() {
  const { t, tf } = useLocale();
  const { data, markNotificationRead, markAllNotificationsRead } = usePortalData();
  const [filter, setFilter] = React.useState<"all" | "unread">("all");

  const items = React.useMemo(
    () =>
      data.notifications.filter(
        (item) =>
          (item.audience === "student" || item.audience === "both") &&
          (filter === "all" || !item.isRead)
      ),
    [data.notifications, filter]
  );

  const unreadCount = data.notifications.filter(
    (item) => (item.audience === "student" || item.audience === "both") && !item.isRead
  ).length;

  return (
    <div className="flex flex-col gap-6">
      <DemoModeBanner />

      <PageHeader
        eyebrow={t("student.ntfEyebrow")}
        title={t("student.ntfTitle")}
        description={tf("student.ntfDesc", { count: unreadCount })}
        actions={
          <Button
            variant="outline"
            size="sm"
            disabled={unreadCount === 0}
            onClick={() => markAllNotificationsRead("student")}
          >
            <CheckCheck className="h-4 w-4" />
            {t("student.ntfMarkAllRead")}
          </Button>
        }
      />

      <div className="flex flex-wrap gap-2">
        <Button size="sm" variant={filter === "all" ? "default" : "outline"} onClick={() => setFilter("all")}>
          {t("common.all")}
        </Button>
        <Button size="sm" variant={filter === "unread" ? "default" : "outline"} onClick={() => setFilter("unread")}>
          {tf("student.ntfUnreadCount", { count: unreadCount })}
        </Button>
      </div>

      {items.length === 0 ? (
        <EmptyState
          icon={<Bell className="h-5 w-5" />}
          title={t("student.ntfEmptyTitle")}
          description={t("student.ntfEmptyDesc")}
        />
      ) : (
        <div className="space-y-3">
          {items.map((item) => (
            <div
              key={item.id}
              className={
                item.isRead
                  ? "flex flex-col justify-between gap-3 rounded-xl border border-border bg-surface/60 p-4 sm:flex-row sm:items-center"
                  : "flex flex-col justify-between gap-3 rounded-xl border border-secondary/40 bg-secondary/5 p-4 sm:flex-row sm:items-center"
              }
            >
              <div className="min-w-0 space-y-1">
                <div className="flex flex-wrap items-center gap-2">
                  <Badge variant={item.isRead ? "outline" : "gold"} className="capitalize">
                    {item.category}
                  </Badge>
                  <span className="text-xs text-muted-foreground">{item.dateLabel}</span>
                </div>
                <p className="text-sm font-semibold text-foreground">{item.title}</p>
                <p className="text-xs text-muted-foreground">{item.body}</p>
              </div>
              {item.isRead ? (
                <span className="inline-flex items-center gap-1 text-xs font-medium text-emerald-700 dark:text-emerald-300 shrink-0">
                  <CheckCircle2 className="h-3.5 w-3.5" /> {t("student.ntfRead")}
                </span>
              ) : (
                <Button
                  size="sm"
                  variant="secondary"
                  onClick={() => markNotificationRead(item.id)}
                  className="shrink-0"
                >
                  {t("student.ntfMarkRead")}
                </Button>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
