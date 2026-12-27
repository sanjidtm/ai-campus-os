"use client";

import { CalendarDays, Clock, MapPin } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { DemoModeBanner } from "@/components/shared/demo-mode-banner";
import { PageHeader } from "@/components/shared/page-header";
import { SectionCard } from "@/components/shared/section-card";
import { RouteGuard } from "@/features/auth/route-guard";
import { usePortalData } from "@/features/portal/portal-data-provider";
import { useLocale } from "@/i18n/use-locale";

const DAYS = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"] as const;

export function FacultyTimetableView() {
  return (
    <RouteGuard route="/faculty/timetable" routeTitle="Faculty Timetable" allowedRoles={["faculty"]}>
      <FacultyTimetableContent />
    </RouteGuard>
  );
}

function FacultyTimetableContent() {
  const { t } = useLocale();
  const { data, getSubjectLabel } = usePortalData();
  const assignedSlots = data.timetable.filter((slot) =>
    data.assignedFacultySubjectIds.includes(slot.subjectId)
  );

  const translateSessionType = (sessionType: string) => {
    if (sessionType === "Lecture") return t("admin.ttLecture");
    if (sessionType === "Lab") return t("admin.ttLab");
    if (sessionType === "Tutorial") return t("admin.ttTutorial");
    return sessionType;
  };

  return (
    <div className="flex flex-col gap-6">
      <DemoModeBanner />
      <PageHeader
        eyebrow={t("faculty.ttEyebrow")}
        title={t("faculty.ttTitle")}
        description={t("faculty.ttDesc")}
      />
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {DAYS.map((day) => {
          const daySlots = assignedSlots.filter((s) => s.day === day);
          if (daySlots.length === 0) return null;
          return (
            <SectionCard key={day} title={t(`day.${day}`)} action={<CalendarDays className="h-4 w-4 shrink-0 text-secondary" />}>
              <div className="space-y-2.5">
                {daySlots.map((slot) => (
                  <div key={slot.id} className="rounded-lg border border-border bg-background/60 p-3 space-y-1">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="flex items-center gap-1 font-mono text-xs font-semibold text-foreground">
                        <Clock className="h-3.5 w-3.5 shrink-0" /> {slot.timeLabel}
                      </span>
                      <Badge variant={slot.sessionType === "Lab" ? "gold" : "teal"}>
                        {translateSessionType(slot.sessionType)}
                      </Badge>
                    </div>
                    <p className="text-sm font-medium text-foreground">{getSubjectLabel(slot.subjectId)}</p>
                    <p className="flex items-center gap-1 text-xs text-muted-foreground">
                      <MapPin className="h-3 w-3 shrink-0" /> {slot.roomLabel}
                    </p>
                  </div>
                ))}
              </div>
            </SectionCard>
          );
        })}
      </div>
    </div>
  );
}
