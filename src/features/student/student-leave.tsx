"use client";

import * as React from "react";
import { CalendarOff, CheckCircle2, Send } from "lucide-react";
import { Alert } from "@/components/ui/alert";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { DemoModeBanner } from "@/components/shared/demo-mode-banner";
import { PageHeader } from "@/components/shared/page-header";
import { SectionCard } from "@/components/shared/section-card";
import { RouteGuard } from "@/features/auth/route-guard";
import { usePortalData } from "@/features/portal/portal-data-provider";
import { useLocale } from "@/i18n/use-locale";
import type { LeaveRequestItem } from "@/types";

export function StudentLeaveView() {
  return (
    <RouteGuard route="/student/leave" routeTitle="Leave Requests" allowedRoles={["student"]}>
      <StudentLeaveContent />
    </RouteGuard>
  );
}

function StudentLeaveContent() {
  const { t, tf } = useLocale();
  const { data, submitLeaveRequest } = usePortalData();
  const [startDate, setStartDate] = React.useState("");
  const [endDate, setEndDate] = React.useState("");
  const [leaveType, setLeaveType] =
    React.useState<LeaveRequestItem["leaveType"]>("academic_demo");
  const [reason, setReason] = React.useState("");
  const [error, setError] = React.useState<string | null>(null);
  const [success, setSuccess] = React.useState(false);

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError(null);
    setSuccess(false);

    if (!startDate || !endDate) {
      setError(t("student.lvErrDates"));
      return;
    }
    if (endDate < startDate) {
      setError(t("student.lvErrOrder"));
      return;
    }
    if (reason.trim().length < 10) {
      setError(t("student.lvErrReason"));
      return;
    }

    submitLeaveRequest({ startDate, endDate, leaveType, reason });
    setStartDate("");
    setEndDate("");
    setReason("");
    setSuccess(true);
  };

  return (
    <div className="flex flex-col gap-6">
      <DemoModeBanner />

      <PageHeader
        eyebrow={t("student.lvEyebrow")}
        title={t("student.lvTitle")}
        description={t("student.lvDesc")}
      />

      <div className="grid gap-6 lg:grid-cols-12">
        <SectionCard title={t("student.lvFormTitle")} className="lg:col-span-5">
          <form onSubmit={handleSubmit} noValidate className="space-y-4">
            {error ? (
              <Alert variant="destructive" title={t("common.validationError")}>
                {error}
              </Alert>
            ) : null}
            {success ? (
              <Alert variant="success" title={t("student.lvSuccessTitle")}>
                <p className="flex items-center gap-1.5">
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600 dark:text-emerald-300" />
                  {t("student.lvSuccessBody")}
                </p>
              </Alert>
            ) : null}

            <div className="grid gap-3 sm:grid-cols-2">
              <div className="space-y-1.5">
                <Label htmlFor="lv-start">{t("student.lvStartDate")}</Label>
                <Input
                  id="lv-start"
                  type="date"
                  value={startDate}
                  onChange={(event) => setStartDate(event.target.value)}
                />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="lv-end">{t("student.lvEndDate")}</Label>
                <Input
                  id="lv-end"
                  type="date"
                  value={endDate}
                  onChange={(event) => setEndDate(event.target.value)}
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="lv-type">{t("common.category")}</Label>
              <Select
                id="lv-type"
                value={leaveType}
                onChange={(event) =>
                  setLeaveType(event.target.value as LeaveRequestItem["leaveType"])
                }
              >
                <option value="academic_demo">{t("student.lvTypeAcademic")}</option>
                <option value="medical_demo">{t("student.lvTypeMedical")}</option>
                <option value="personal_demo">{t("student.lvTypePersonal")}</option>
              </Select>
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="lv-reason">{t("student.lvReasonLabel")}</Label>
              <Textarea
                id="lv-reason"
                placeholder={t("student.lvReasonPlaceholder")}
                value={reason}
                onChange={(event) => setReason(event.target.value)}
              />
            </div>

            <Button type="submit" variant="default">
              <Send className="h-4 w-4" />
              {t("student.lvSubmitBtn")}
            </Button>
          </form>
        </SectionCard>

        <SectionCard
          title={tf("student.lvHistoryTitle", { count: data.leaveRequests.length })}
          className="lg:col-span-7"
        >
          <div className="space-y-3">
            {data.leaveRequests.map((item) => (
              <div
                key={item.id}
                className="rounded-xl border border-border bg-background/60 p-4 space-y-1.5"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="flex items-center gap-1.5 font-mono text-xs font-semibold text-foreground">
                    <CalendarOff className="h-3.5 w-3.5 shrink-0 text-secondary" />
                    {item.startDate} → {item.endDate}
                  </span>
                  <Badge variant={item.status === "sample_approved" ? "success" : "gold"}>
                    {item.status === "sample_approved"
                      ? t("student.lvSampleApproved")
                      : t("student.lvPendingDemo")}
                  </Badge>
                </div>
                <p className="text-sm text-foreground">{item.reason}</p>
                <p className="text-[11px] text-muted-foreground">
                  {tf("student.lvLoggedMeta", {
                    type: item.leaveType.replace("_", " "),
                    date: item.submittedAt,
                  })}
                </p>
              </div>
            ))}
          </div>
        </SectionCard>
      </div>
    </div>
  );
}
