"use client";

import * as React from "react";
import { Pencil, Plus, Save, Search } from "lucide-react";
import { Alert } from "@/components/ui/alert";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { ConfirmDeleteButton } from "@/components/shared/confirm-delete-button";
import { DemoModeBanner } from "@/components/shared/demo-mode-banner";
import { PageHeader } from "@/components/shared/page-header";
import { SectionCard } from "@/components/shared/section-card";
import { RouteGuard } from "@/features/auth/route-guard";
import { usePortalData } from "@/features/portal/portal-data-provider";
import { useLocale } from "@/i18n/use-locale";
import type { AssignmentStatus, PortalAssignment } from "@/types";

export function FacultyAssignmentsView() {
  return (
    <RouteGuard route="/faculty/assignments" routeTitle="Faculty Assignments" allowedRoles={["faculty"]}>
      <FacultyAssignmentsContent />
    </RouteGuard>
  );
}

function FacultyAssignmentsContent() {
  const { t, tf } = useLocale();
  const { data, facultySubjects, getSubjectLabel, saveAssignment, deleteAssignment } =
    usePortalData();
  const [editingId, setEditingId] = React.useState<string | null>(null);
  const [subjectId, setSubjectId] = React.useState(facultySubjects[0]?.id ?? "sub-401");
  const [title, setTitle] = React.useState("");
  const [dueLabel, setDueLabel] = React.useState("Due: Demo Wk 7");
  const [maxPoints, setMaxPoints] = React.useState("20");
  const [status, setStatus] = React.useState<AssignmentStatus>("pending");
  const [description, setDescription] = React.useState("");
  const [query, setQuery] = React.useState("");
  const [error, setError] = React.useState<string | null>(null);
  const [feedback, setFeedback] = React.useState<string | null>(null);

  const items = data.assignments.filter(
    (item) =>
      data.assignedFacultySubjectIds.includes(item.subjectId) &&
      (!query.trim() || item.title.toLowerCase().includes(query.trim().toLowerCase()))
  );

  const resetForm = () => {
    setEditingId(null);
    setSubjectId(facultySubjects[0]?.id ?? "sub-401");
    setTitle("");
    setDueLabel("Due: Demo Wk 7");
    setMaxPoints("20");
    setStatus("pending");
    setDescription("");
  };

  const handleEdit = (item: PortalAssignment) => {
    setEditingId(item.id);
    setSubjectId(item.subjectId);
    setTitle(item.title);
    setDueLabel(item.dueLabel);
    setMaxPoints(String(item.maxPoints));
    setStatus(item.status);
    setDescription(item.description);
    setError(null);
    setFeedback(null);
  };

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError(null);
    setFeedback(null);
    const pts = Number(maxPoints);
    if (title.trim().length < 4 || Number.isNaN(pts) || pts <= 0) {
      setError(t("faculty.asgErr"));
      return;
    }
    saveAssignment({
      id: editingId ?? `asg-fac-${Date.now()}`,
      studentId: data.studentProfile.studentId,
      subjectId,
      title: title.trim(),
      dueLabel: dueLabel.trim() || "Due: TBD (Demo)",
      status,
      maxPoints: pts,
      description: description.trim() || "Sample assignment description.",
    });
    setFeedback(editingId ? t("faculty.asgUpdated") : t("faculty.asgCreated"));
    resetForm();
  };

  return (
    <div className="flex flex-col gap-6">
      <DemoModeBanner />
      <PageHeader
        eyebrow={t("faculty.asgEyebrow")}
        title={t("faculty.asgTitle")}
        description={t("faculty.asgDesc")}
      />
      <div className="grid gap-6 lg:grid-cols-12">
        <SectionCard title={editingId ? t("faculty.asgEditTitle") : t("faculty.asgNewTitle")} className="lg:col-span-5">
          <form onSubmit={handleSubmit} noValidate className="space-y-3.5">
            {error ? <Alert variant="destructive">{error}</Alert> : null}
            {feedback ? <Alert variant="success">{feedback}</Alert> : null}
            <div className="space-y-1">
              <Label htmlFor="fas-sub">{t("common.subject")}</Label>
              <Select id="fas-sub" value={subjectId} onChange={(e) => setSubjectId(e.target.value)}>
                {facultySubjects.map((s) => (
                  <option key={s.id} value={s.id}>{s.code} · {s.title}</option>
                ))}
              </Select>
            </div>
            <div className="space-y-1">
              <Label htmlFor="fas-title">{t("common.title")}</Label>
              <Input id="fas-title" value={title} onChange={(e) => setTitle(e.target.value)} placeholder={t("faculty.asgTitlePlaceholder")} />
            </div>
            <div className="grid gap-3 sm:grid-cols-2">
              <div className="space-y-1">
                <Label htmlFor="fas-due">{t("faculty.asgDueLabel")}</Label>
                <Input id="fas-due" value={dueLabel} onChange={(e) => setDueLabel(e.target.value)} />
              </div>
              <div className="space-y-1">
                <Label htmlFor="fas-pts">{t("faculty.asgMaxPoints")}</Label>
                <Input id="fas-pts" type="number" value={maxPoints} onChange={(e) => setMaxPoints(e.target.value)} />
              </div>
            </div>
            <div className="space-y-1">
              <Label htmlFor="fas-st">{t("common.status")}</Label>
              <Select id="fas-st" value={status} onChange={(e) => setStatus(e.target.value as AssignmentStatus)}>
                <option value="pending">{t("status.pending")}</option>
                <option value="submitted">{t("status.submitted")}</option>
                <option value="graded">{t("status.graded")}</option>
              </Select>
            </div>
            <div className="space-y-1">
              <Label htmlFor="fas-desc">{t("common.description")}</Label>
              <Textarea id="fas-desc" value={description} onChange={(e) => setDescription(e.target.value)} />
            </div>
            <div className="flex flex-wrap gap-2">
              <Button type="submit" variant="secondary">
                {editingId ? <Save className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
                {editingId ? t("common.update") : t("common.create")}
              </Button>
              {editingId ? (
                <Button type="button" variant="outline" onClick={resetForm}>{t("common.cancel")}</Button>
              ) : null}
            </div>
          </form>
        </SectionCard>

        <SectionCard
          title={tf("faculty.asgListTitle", { count: items.length })}
          className="lg:col-span-7"
          action={
            <div className="relative w-full sm:w-44">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input type="search" aria-label={t("common.search")} placeholder={t("common.search")} value={query} onChange={(e) => setQuery(e.target.value)} className="pl-9 h-9 text-xs" />
            </div>
          }
        >
          <div className="space-y-3">
            {items.map((item) => (
              <div key={item.id} className="rounded-xl border border-border bg-background/60 p-3.5 space-y-2">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="font-mono text-xs text-secondary">{getSubjectLabel(item.subjectId)}</span>
                  <Badge variant={item.status === "graded" ? "success" : item.status === "submitted" ? "teal" : "gold"}>
                    {t(`status.${item.status}`)}
                  </Badge>
                </div>
                <p className="text-sm font-semibold text-foreground">{item.title}</p>
                <p className="text-xs text-muted-foreground">
                  {item.dueLabel} · {tf("student.asgMaxPoints", { max: item.maxPoints })}
                </p>
                <div className="flex flex-wrap items-center gap-2 pt-1">
                  <Button type="button" variant="outline" size="sm" className="h-9 sm:h-8 text-xs" onClick={() => handleEdit(item)}>
                    <Pencil className="h-3.5 w-3.5" /> {t("common.edit")}
                  </Button>
                  <ConfirmDeleteButton
                    itemLabel={item.title}
                    onConfirm={() => {
                      deleteAssignment(item.id);
                      setFeedback(tf("faculty.asgDeleted", { title: item.title }));
                    }}
                  />
                </div>
              </div>
            ))}
          </div>
        </SectionCard>
      </div>
    </div>
  );
}
