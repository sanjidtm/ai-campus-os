"use client";

import * as React from "react";
import { Pencil, Plus, Save, Search } from "lucide-react";
import { Alert } from "@/components/ui/alert";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { ConfirmDeleteButton } from "@/components/shared/confirm-delete-button";
import { DemoModeBanner } from "@/components/shared/demo-mode-banner";
import { PageHeader } from "@/components/shared/page-header";
import { SectionCard } from "@/components/shared/section-card";
import { RouteGuard } from "@/features/auth/route-guard";
import { usePortalData } from "@/features/portal/portal-data-provider";
import { useLocale } from "@/i18n/use-locale";
import type { StudentRosterRecord } from "@/types";

export function AdminStudentsView() {
  return (
    <RouteGuard route="/admin/students" routeTitle="Admin Students" allowedRoles={["admin"]}>
      <AdminStudentsContent />
    </RouteGuard>
  );
}

function AdminStudentsContent() {
  const { t, tf } = useLocale();
  const { data, saveStudentRoster, deleteStudentRoster } = usePortalData();
  const [editingId, setEditingId] = React.useState<string | null>(null);
  const [displayName, setDisplayName] = React.useState("");
  const [registerCode, setRegisterCode] = React.useState("");
  const [email, setEmail] = React.useState("");
  const [semesterLabel, setSemesterLabel] = React.useState("S4 · Demo");
  const [query, setQuery] = React.useState("");
  const [error, setError] = React.useState<string | null>(null);
  const [feedback, setFeedback] = React.useState<string | null>(null);

  const filtered = data.studentRoster.filter((s) => {
    const q = query.trim().toLowerCase();
    return !q || s.displayName.toLowerCase().includes(q) || s.registerCode.toLowerCase().includes(q);
  });

  const resetForm = () => { setEditingId(null); setDisplayName(""); setRegisterCode(""); setEmail(""); setSemesterLabel("S4 · Demo"); };

  const handleEdit = (s: StudentRosterRecord) => {
    setEditingId(s.id); setDisplayName(s.displayName); setRegisterCode(s.registerCode); setEmail(s.email); setSemesterLabel(s.semesterLabel); setError(null); setFeedback(null);
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault(); setError(null); setFeedback(null);
    if (displayName.trim().length < 2 || registerCode.trim().length < 3 || !email.includes("@")) {
      setError(t("admin.studentsErr"));
      return;
    }
    const existing = data.studentRoster.find((s) => s.id === editingId);
    saveStudentRoster({
      id: editingId ?? `demo-student-${Date.now()}`,
      displayName: displayName.trim(),
      registerCode: registerCode.trim().toUpperCase(),
      email: email.trim().toLowerCase(),
      semesterLabel: semesterLabel.trim() || "S4 · Demo",
      departmentCode: "PILOT-EE",
      status: "active_demo",
      isPrimaryDemoStudent: existing?.isPrimaryDemoStudent ?? false,
    });
    setFeedback(editingId ? t("admin.studentsUpdated") : t("admin.studentsCreated"));
    resetForm();
  };

  return (
    <div className="flex flex-col gap-6">
      <DemoModeBanner />
      <PageHeader eyebrow={t("admin.crudEyebrow")} title={t("admin.studentsTitle")} description={t("admin.studentsDesc")} />
      <div className="grid gap-6 lg:grid-cols-12">
        <SectionCard title={editingId ? t("admin.studentsEdit") : t("admin.studentsAdd")} className="lg:col-span-4">
          <form onSubmit={handleSubmit} noValidate className="space-y-3.5">
            {error ? <Alert variant="destructive">{error}</Alert> : null}
            {feedback ? <Alert variant="success">{feedback}</Alert> : null}
            <div className="space-y-1"><Label htmlFor="as-name">{t("admin.usersDisplayName")}</Label><Input id="as-name" value={displayName} onChange={(e) => setDisplayName(e.target.value)} /></div>
            <div className="space-y-1"><Label htmlFor="as-reg">{t("student.registerCode")}</Label><Input id="as-reg" value={registerCode} onChange={(e) => setRegisterCode(e.target.value)} placeholder="DEMO-EE-004" /></div>
            <div className="space-y-1"><Label htmlFor="as-email">{t("admin.usersEmail")}</Label><Input id="as-email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="student.d@demo.edu" /></div>
            <div className="space-y-1"><Label htmlFor="as-sem">{t("common.semester")}</Label><Input id="as-sem" value={semesterLabel} onChange={(e) => setSemesterLabel(e.target.value)} /></div>
            <div className="flex flex-wrap gap-2">
              <Button type="submit" variant="secondary">{editingId ? <Save className="h-4 w-4" /> : <Plus className="h-4 w-4" />}{editingId ? t("common.update") : t("common.create")}</Button>
              {editingId ? <Button type="button" variant="outline" onClick={resetForm}>{t("common.cancel")}</Button> : null}
            </div>
          </form>
        </SectionCard>
        <SectionCard title={tf("admin.studentsListTitle", { count: filtered.length })} className="lg:col-span-8" action={<div className="relative w-full sm:w-44"><Search className="pointer-events-none absolute left-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-muted-foreground" /><Input type="search" aria-label={t("common.search")} placeholder={t("common.search")} value={query} onChange={(e) => setQuery(e.target.value)} className="pl-8 h-9 sm:h-8 text-xs" /></div>}>
          <div className="space-y-2.5">
            {filtered.map((s) => (
              <div key={s.id} className="flex flex-col justify-between gap-2 rounded-lg border border-border bg-background/60 p-3 sm:flex-row sm:items-center">
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-mono text-xs font-semibold text-secondary">{s.registerCode}</span>
                    <p className="text-sm font-semibold text-foreground">{s.displayName}</p>
                    {s.isPrimaryDemoStudent ? <Badge variant="gold">{t("admin.studentsLinkedBadge")}</Badge> : null}
                  </div>
                  <p className="text-xs text-muted-foreground break-all">{s.email} · {s.semesterLabel}</p>
                </div>
                <div className="flex flex-wrap items-center gap-1.5 shrink-0">
                  <Button type="button" variant="outline" size="sm" className="h-9 sm:h-8 text-xs" onClick={() => handleEdit(s)}><Pencil className="h-3.5 w-3.5" /> {t("common.edit")}</Button>
                  <ConfirmDeleteButton itemLabel={s.displayName} onConfirm={() => { deleteStudentRoster(s.id); setFeedback(tf("faculty.asgDeleted", { title: s.displayName })); }} />
                </div>
              </div>
            ))}
          </div>
        </SectionCard>
      </div>
    </div>
  );
}
