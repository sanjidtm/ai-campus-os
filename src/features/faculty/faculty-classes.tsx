"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { buttonClasses } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { DemoModeBanner } from "@/components/shared/demo-mode-banner";
import { PageHeader } from "@/components/shared/page-header";
import { RouteGuard } from "@/features/auth/route-guard";
import { usePortalData } from "@/features/portal/portal-data-provider";
import { useLocale } from "@/i18n/use-locale";

export function FacultyClassesView() {
  return (
    <RouteGuard route="/faculty/classes" routeTitle="My Classes" allowedRoles={["faculty"]}>
      <FacultyClassesContent />
    </RouteGuard>
  );
}

function FacultyClassesContent() {
  const { t } = useLocale();
  const { facultySubjects, subjectAttendance, data } = usePortalData();

  const catLabel = (cat: "core" | "lab" | "elective") => {
    if (cat === "core") return t("student.catCore");
    if (cat === "lab") return t("student.catLab");
    return t("student.catElective");
  };

  return (
    <div className="flex flex-col gap-6">
      <DemoModeBanner />
      <PageHeader
        eyebrow={t("faculty.clsEyebrow")}
        title={t("faculty.clsTitle")}
        description={t("faculty.clsDesc")}
      />
      <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
        {facultySubjects.map((subject) => {
          const stat = subjectAttendance.find((s) => s.subjectId === subject.id);
          const taskCount = data.assignments.filter((a) => a.subjectId === subject.id).length;
          return (
            <Card key={subject.id} className="flex flex-col justify-between">
              <CardHeader>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="font-mono text-xs font-semibold text-secondary">
                    {subject.code}
                  </span>
                  <Badge variant={subject.category === "lab" ? "gold" : "teal"}>
                    {catLabel(subject.category)}
                  </Badge>
                </div>
                <CardTitle className="mt-1">{subject.title}</CardTitle>
                <CardDescription>{subject.summary}</CardDescription>
              </CardHeader>
              <CardContent className="space-y-3 text-xs">
                <div className="flex justify-between rounded-lg border border-border bg-background/60 px-3 py-2">
                  <span className="text-muted-foreground">{t("student.attTitle")}</span>
                  <span className="font-mono font-semibold text-foreground">
                    {stat ? `${stat.percentage}% (${stat.presentClasses}/${stat.totalConductedClasses})` : "0%"}
                  </span>
                </div>
                <div className="flex justify-between rounded-lg border border-border bg-background/60 px-3 py-2">
                  <span className="text-muted-foreground">{t("studentNav.assignments")}</span>
                  <span className="font-semibold text-foreground">{taskCount}</span>
                </div>
                <Link href="/faculty/attendance" className={buttonClasses({ variant: "secondary", size: "sm", className: "w-full" })}>
                  {t("faculty.markAttBtn")} <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </CardContent>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
