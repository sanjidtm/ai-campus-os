"use client";

import * as React from "react";
import { CalendarDays, Clock, MapPin } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { DemoModeBanner } from "@/components/shared/demo-mode-banner";
import { PageHeader } from "@/components/shared/page-header";
import { SectionCard } from "@/components/shared/section-card";
import { RouteGuard } from "@/features/auth/route-guard";
import { usePortalData } from "@/features/portal/portal-data-provider";

const DAYS = ["All", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday"] as const;

export function StudentTimetableView() {
  return (
    <RouteGuard route="/student/timetable" routeTitle="Student Timetable" allowedRoles={["student"]}>
      <StudentTimetableContent />
    </RouteGuard>
  );
}

function StudentTimetableContent() {
  const { data, getSubjectLabel } = usePortalData();
  const [selectedDay, setSelectedDay] = React.useState<(typeof DAYS)[number]>("All");

  const visibleDays =
    selectedDay === "All" ? DAYS.slice(1) : [selectedDay];

  return (
    <div className="flex flex-col gap-6">
      <DemoModeBanner />

      <PageHeader
        eyebrow={`${data.studentProfile.semesterLabel} · Demo Schedule`}
        title="Weekly Timetable"
        description="Placeholder class schedule linked to the shared pilot subject list."
      />

      <div className="flex flex-wrap gap-2" role="group" aria-label="Filter timetable day">
        {DAYS.map((day) => (
          <Button
            key={day}
            size="sm"
            variant={selectedDay === day ? "default" : "outline"}
            onClick={() => setSelectedDay(day)}
          >
            {day}
          </Button>
        ))}
      </div>

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {visibleDays.map((day) => {
          const slots = data.timetable.filter((item) => item.day === day);
          return (
            <SectionCard
              key={day}
              title={day}
              description={`${slots.length} demo session(s)`}
              action={<CalendarDays className="h-4 w-4 text-secondary" />}
            >
              <div className="space-y-3">
                {slots.map((slot) => (
                  <div
                    key={slot.id}
                    className="rounded-lg border border-border bg-background/60 p-3 space-y-1.5"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="flex items-center gap-1.5 font-mono text-xs font-semibold text-primary dark:text-sky-200">
                        <Clock className="h-3.5 w-3.5" />
                        {slot.timeLabel}
                      </span>
                      <Badge variant={slot.sessionType === "Lab" ? "gold" : "teal"}>
                        {slot.sessionType}
                      </Badge>
                    </div>
                    <p className="text-sm font-medium text-foreground">
                      {getSubjectLabel(slot.subjectId)}
                    </p>
                    <p className="flex items-center gap-1 text-xs text-muted-foreground">
                      <MapPin className="h-3 w-3" />
                      {slot.roomLabel}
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
