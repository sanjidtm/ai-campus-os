"use client";

import * as React from "react";
import { Pencil, Plus, Save } from "lucide-react";
import { Alert } from "@/components/ui/alert";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select } from "@/components/ui/select";
import { ConfirmDeleteButton } from "@/components/shared/confirm-delete-button";
import { DemoModeBanner } from "@/components/shared/demo-mode-banner";
import { PageHeader } from "@/components/shared/page-header";
import { SectionCard } from "@/components/shared/section-card";
import { RouteGuard } from "@/features/auth/route-guard";
import { usePortalData } from "@/features/portal/portal-data-provider";
import { useLocale } from "@/i18n/use-locale";
import type { ExaminationItem, ExamType } from "@/types";

export function AdminExaminationsView() {
  return (
    <RouteGuard route="/admin/examinations" routeTitle="Admin Examinations" allowedRoles={["admin"]}>
      <AdminExaminationsContent />
    </RouteGuard>
  );
}

function AdminExaminationsContent() {
  const { t, tf } = useLocale();
  const { data, getSubjectLabel, saveExamination, deleteExamination } = usePortalData();
  const [editingId, setEditingId] = React.useState<string | null>(null);
  const [subjectId, setSubjectId] = React.useState(data.subjects[0]?.id ?? "sub-401");
  const [title, setTitle] = React.useState("");
  const [type, setType] = React.useState<ExamType>("internal");
  const [dateLabel, setDateLabel] = React.useState("Demo Wk 8 · Mon");
  const [venueLabel, setVenueLabel] = React.useState("Hall B (Placeholder)");
  const [error, setError] = React.useState<string | null>(null);
  const [feedback, setFeedback] = React.useState<string | null>(null);

  const resetForm = () => { setEditingId(null); setTitle(""); setType("internal"); setDateLabel("Demo Wk 8 · Mon"); setVenueLabel("Hall B (Placeholder)"); };
  const handleEdit = (item: ExaminationItem) => {
    setEditingId(item.id); setSubjectId(item.subjectId); setTitle(item.title); setType(item.type); setDateLabel(item.dateLabel); setVenueLabel(item.venueLabel); setError(null); setFeedback(null);
  };
  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault(); setError(null); setFeedback(null);
    if (title.trim().length < 4) {
      setError(t("admin.exErr"));
      return;
    }
    saveExamination({
      id: editingId ?? `ex-adm-${Date.now()}`,
      subjectId,
      title: title.trim(),
      type,
      dateLabel: dateLabel.trim() || "TBD (Demo)",
      timeLabel: "10:00 – 11:30",
      venueLabel: venueLabel.trim() || "Hall TBD",
      status: "upcoming_demo",
    });
    setFeedback(editingId ? t("admin.exUpdated") : t("admin.exCreated"));
    resetForm();
  };

  return (
    <div className="flex flex-col gap-6">
      <DemoModeBanner />
      <PageHeader eyebrow={t("admin.crudEyebrow")} title={t("admin.exTitle")} description={t("admin.exDesc")} />
      <div className="grid gap-6 lg:grid-cols-12">
        <SectionCard title={editingId ? t("admin.exEdit") : t("admin.exAdd")} className="lg:col-span-4">
          <form onSubmit={handleSubmit} noValidate className="space-y-3.5">
            {error ? <Alert variant="destructive">{error}</Alert> : null}
            {feedback ? <Alert variant="success">{feedback}</Alert> : null}
            <div className="space-y-1"><Label htmlFor="aex-sub">{t("common.subject")}</Label><Select id="aex-sub" value={subjectId} onChange={(e) => setSubjectId(e.target.value)}>{data.subjects.map((s) => <option key={s.id} value={s.id}>{s.code}</option>)}</Select></div>
            <div className="space-y-1"><Label htmlFor="aex-title">{t("common.title")}</Label><Input id="aex-title" value={title} onChange={(e) => setTitle(e.target.value)} /></div>
            <div className="space-y-1">
              <Label htmlFor="aex-type">{t("common.type")}</Label>
              <Select id="aex-type" value={type} onChange={(e) => setType(e.target.value as ExamType)}>
                <option value="internal">{t("student.exInternal")}</option>
                <option value="lab">{t("student.exLab")}</option>
                <option value="end_sem">{t("student.exEndSem")}</option>
              </Select>
            </div>
            <div className="space-y-1"><Label htmlFor="aex-date">{t("faculty.attDateLabel")}</Label><Input id="aex-date" value={dateLabel} onChange={(e) => setDateLabel(e.target.value)} /></div>
            <div className="space-y-1"><Label htmlFor="aex-ven">{t("admin.exVenue")}</Label><Input id="aex-ven" value={venueLabel} onChange={(e) => setVenueLabel(e.target.value)} /></div>
            <div className="flex flex-wrap gap-2">
              <Button type="submit" variant="secondary">{editingId ? <Save className="h-4 w-4" /> : <Plus className="h-4 w-4" />}{editingId ? t("common.update") : t("common.create")}</Button>
              {editingId ? <Button type="button" variant="outline" onClick={resetForm}>{t("common.cancel")}</Button> : null}
            </div>
          </form>
        </SectionCard>
        <SectionCard title={tf("admin.exListTitle", { count: data.examinations.length })} className="lg:col-span-8">
          <div className="space-y-2.5">
            {data.examinations.map((ex) => (
              <div key={ex.id} className="flex flex-col justify-between gap-2 rounded-lg border border-border bg-background/60 p-3 sm:flex-row sm:items-center">
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <p className="text-sm font-semibold text-foreground">{ex.title}</p>
                    <Badge variant={ex.status === "completed_demo" ? "success" : "gold"}>
                      {ex.status === "completed_demo" ? t("status.completed") : t("status.upcoming")}
                    </Badge>
                  </div>
                  <p className="text-xs text-muted-foreground">{getSubjectLabel(ex.subjectId)} · {ex.dateLabel} · {ex.venueLabel}</p>
                </div>
                <div className="flex flex-wrap items-center gap-1.5 shrink-0">
                  <Button type="button" variant="outline" size="sm" className="h-9 sm:h-8 text-xs" onClick={() => handleEdit(ex)}><Pencil className="h-3.5 w-3.5" /> {t("common.edit")}</Button>
                  <ConfirmDeleteButton itemLabel={ex.title} onConfirm={() => { deleteExamination(ex.id); setFeedback(tf("faculty.asgDeleted", { title: ex.title })); }} />
                </div>
              </div>
            ))}
          </div>
        </SectionCard>
      </div>
    </div>
  );
}
