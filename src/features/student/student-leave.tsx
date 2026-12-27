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
import type { LeaveRequestItem } from "@/types";

export function StudentLeaveView() {
  return (
    <RouteGuard route="/student/leave" routeTitle="Leave Requests" allowedRoles={["student"]}>
      <StudentLeaveContent />
    </RouteGuard>
  );
}

function StudentLeaveContent() {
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
      setError("Please select both start and end dates.");
      return;
    }
    if (endDate < startDate) {
      setError("End date cannot be earlier than start date.");
      return;
    }
    if (reason.trim().length < 10) {
      setError("Please provide a short sample reason (at least 10 characters).");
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
        eyebrow="Interactive Demo Workflow"
        title="Leave Requests"
        description="Submit a fictional leave request with date & reason validation. Stored locally in browser state until Reset Demo Data."
      />

      <div className="grid gap-6 lg:grid-cols-12">
        <SectionCard title="New Demo Leave Request" className="lg:col-span-5">
          <form onSubmit={handleSubmit} noValidate className="space-y-4">
            {error ? (
              <Alert variant="destructive" title="Validation Error">
                {error}
              </Alert>
            ) : null}
            {success ? (
              <Alert variant="success" title="Demo Request Logged">
                <p className="flex items-center gap-1.5">
                  <CheckCircle2 className="h-4 w-4 text-emerald-600 dark:text-emerald-300" />
                  Added to the local demo leave list (no real approval sent).
                </p>
              </Alert>
            ) : null}

            <div className="grid gap-3 sm:grid-cols-2">
              <div className="space-y-1.5">
                <Label htmlFor="lv-start">Start Date</Label>
                <Input
                  id="lv-start"
                  type="date"
                  value={startDate}
                  onChange={(event) => setStartDate(event.target.value)}
                />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="lv-end">End Date</Label>
                <Input
                  id="lv-end"
                  type="date"
                  value={endDate}
                  onChange={(event) => setEndDate(event.target.value)}
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="lv-type">Category</Label>
              <Select
                id="lv-type"
                value={leaveType}
                onChange={(event) =>
                  setLeaveType(event.target.value as LeaveRequestItem["leaveType"])
                }
              >
                <option value="academic_demo">Academic Event (Demo)</option>
                <option value="medical_demo">Medical Note (Demo)</option>
                <option value="personal_demo">Personal (Demo)</option>
              </Select>
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="lv-reason">Reason (Fictional Only)</Label>
              <Textarea
                id="lv-reason"
                placeholder="At least 10 characters, do not enter real medical/personal details..."
                value={reason}
                onChange={(event) => setReason(event.target.value)}
              />
            </div>

            <Button type="submit" variant="default">
              <Send className="h-4 w-4" />
              Submit Demo Request
            </Button>
          </form>
        </SectionCard>

        <SectionCard
          title={`Leave Request History (${data.leaveRequests.length})`}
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
                    <CalendarOff className="h-3.5 w-3.5 text-secondary" />
                    {item.startDate} → {item.endDate}
                  </span>
                  <Badge variant={item.status === "sample_approved" ? "success" : "gold"}>
                    {item.status === "sample_approved" ? "Sample Approved" : "Pending (Demo)"}
                  </Badge>
                </div>
                <p className="text-sm text-foreground">{item.reason}</p>
                <p className="text-[11px] text-muted-foreground">
                  Type: {item.leaveType.replace("_", " ")} · Logged: {item.submittedAt}
                </p>
              </div>
            ))}
          </div>
        </SectionCard>
      </div>
    </div>
  );
}
