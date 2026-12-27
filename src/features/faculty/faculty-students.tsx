"use client";

import * as React from "react";
import { Search } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { DemoModeBanner } from "@/components/shared/demo-mode-banner";
import { PageHeader } from "@/components/shared/page-header";
import { SectionCard } from "@/components/shared/section-card";
import { RouteGuard } from "@/features/auth/route-guard";
import { usePortalData } from "@/features/portal/portal-data-provider";

export function FacultyStudentsView() {
  return (
    <RouteGuard route="/faculty/students" routeTitle="Assigned Class Students" allowedRoles={["faculty"]}>
      <FacultyStudentsContent />
    </RouteGuard>
  );
}

function FacultyStudentsContent() {
  const { data, overallAttendance } = usePortalData();
  const [query, setQuery] = React.useState("");

  const filtered = data.studentRoster.filter((student) => {
    const q = query.trim().toLowerCase();
    return (
      !q ||
      student.displayName.toLowerCase().includes(q) ||
      student.registerCode.toLowerCase().includes(q) ||
      student.email.toLowerCase().includes(q)
    );
  });

  return (
    <div className="flex flex-col gap-6">
      <DemoModeBanner />
      <PageHeader
        eyebrow="Fictional Pilot Roster"
        title="Assigned Students"
        description="Student records visible to faculty only — strictly fictional placeholder data."
      />
      <SectionCard
        title={`Pilot Roster (${filtered.length})`}
        action={
          <div className="relative w-56">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              type="search"
              placeholder="Search student..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              className="pl-9 h-9 text-xs"
            />
          </div>
        }
      >
        <div className="overflow-x-auto">
          <table className="w-full min-w-[600px] border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-border text-xs uppercase tracking-wide text-muted-foreground">
                <th className="py-2.5 pr-4 font-semibold">Register Code</th>
                <th className="py-2.5 px-4 font-semibold">Fictional Name</th>
                <th className="py-2.5 px-4 font-semibold">Semester</th>
                <th className="py-2.5 px-4 font-semibold">Attendance</th>
                <th className="py-2.5 pl-4 font-semibold">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {filtered.map((student) => (
                <tr key={student.id}>
                  <td className="py-3 pr-4 font-mono text-xs font-semibold text-secondary">{student.registerCode}</td>
                  <td className="py-3 px-4">
                    <p className="font-medium text-foreground">{student.displayName}</p>
                    <p className="font-mono text-[11px] text-muted-foreground">{student.email}</p>
                  </td>
                  <td className="py-3 px-4 text-xs text-foreground">{student.semesterLabel}</td>
                  <td className="py-3 px-4 font-mono text-xs text-foreground">
                    {student.isPrimaryDemoStudent
                      ? `${overallAttendance.percentage}% (${overallAttendance.presentClasses}/${overallAttendance.totalConductedClasses})`
                      : "Demo roster row"}
                  </td>
                  <td className="py-3 pl-4">
                    <Badge variant={student.status === "active_demo" ? "success" : "outline"}>
                      {student.status === "active_demo" ? "Active (Demo)" : "Inactive"}
                    </Badge>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </SectionCard>
    </div>
  );
}
