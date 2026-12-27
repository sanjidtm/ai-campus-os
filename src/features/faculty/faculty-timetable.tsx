"use client";

import { CalendarDays, Clock, MapPin } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { DemoModeBanner } from "@/components/shared/demo-mode-banner";
import { PageHeader } from "@/components/shared/page-header";
import { SectionCard } from "@/components/shared/section-card";
import { RouteGuard } from "@/features/auth/route-guard";
import { usePortalData } from "@/features/portal/portal-data-provider";

const DAYS = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"] as const;

export function FacultyTimetableView() {
  return (
    <RouteGuard route="/faculty/timetable" routeTitle="Faculty Timetable" allowedRoles={["faculty"]}>
      <FacultyTimetableContent />
    </RouteGuard>
  );
}

function FacultyTimetableContent() {
  const { data, getSubjectLabel } = usePortalData();
  const assignedSlots = data.timetable.filter((slot) =>
    data.assignedFacultySubjectIds.includes(slot.subjectId)
  );

  return (
    <div className="flex flex-col gap-6">
      <DemoModeBanner />
      <PageHeader
        eyebrow="Assigned Classes Schedule"
        title="Faculty Timetable"
        description="Shows only sessions for your assigned demo subjects — updates live when Admin edits timetable slots."
      />
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {DAYS.map((day) => {
          const daySlots = assignedSlots.filter((s) => s.day === day);
          if (daySlots.length === 0) return null;
          return (
            <SectionCard key={day} title={day} action={<CalendarDays className="h-4 w-4 text-secondary" />}>
              <div className="space-y-2.5">
                {daySlots.map((slot) => (
                  <div key={slot.id} className="rounded-lg border border-border bg-background/60 p-3 space-y-1">
                    <div className="flex items-center justify-between gap-2">
                      <span className="flex items-center gap-1 font-mono text-xs font-semibold text-foreground">
                        <Clock className="h-3.5 w-3.5" /> {slot.timeLabel}
                      </span>
                      <Badge variant={slot.sessionType === "Lab" ? "gold" : "teal"}>{slot.sessionType}</Badge>
                    </div>
                    <p className="text-sm font-medium text-foreground">{getSubjectLabel(slot.subjectId)}</p>
                    <p className="flex items-center gap-1 text-xs text-muted-foreground">
                      <MapPin className="h-3 w-3" /> {slot.roomLabel}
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
