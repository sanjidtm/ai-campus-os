"use client";

import * as React from "react";
import { Pencil, Plus, Save } from "lucide-react";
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
import type { FacultyRosterRecord } from "@/types";

export function AdminFacultyView() {
  return (
    <RouteGuard route="/admin/faculty" routeTitle="Admin Faculty" allowedRoles={["admin"]}>
      <AdminFacultyContent />
    </RouteGuard>
  );
}

function AdminFacultyContent() {
  const { t, tf } = useLocale();
  const { data, saveFacultyRoster, deleteFacultyRoster } = usePortalData();
  const [editingId, setEditingId] = React.useState<string | null>(null);
  const [displayName, setDisplayName] = React.useState("");
  const [designation, setDesignation] = React.useState("Course Mentor");
  const [email, setEmail] = React.useState("");
  const [specialization, setSpecialization] = React.useState("");
  const [error, setError] = React.useState<string | null>(null);
  const [feedback, setFeedback] = React.useState<string | null>(null);

  const resetForm = () => { setEditingId(null); setDisplayName(""); setDesignation("Course Mentor"); setEmail(""); setSpecialization(""); };
  const handleEdit = (f: FacultyRosterRecord) => {
    setEditingId(f.id); setDisplayName(f.displayName); setDesignation(f.designation); setEmail(f.email); setSpecialization(f.specialization); setError(null); setFeedback(null);
  };
  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault(); setError(null); setFeedback(null);
    if (displayName.trim().length < 2 || !email.includes("@") || !specialization.trim()) {
      setError(t("admin.facultyErr"));
      return;
    }
    saveFacultyRoster({
      id: editingId ?? `fac-demo-${Date.now()}`,
      displayName: displayName.trim(),
      designation: designation.trim() || "Faculty Persona",
      email: email.trim().toLowerCase(),
      departmentCode: "PILOT-EE",
      specialization: specialization.trim(),
      isFictional: true,
    });
    setFeedback(editingId ? t("admin.facultyUpdated") : t("admin.facultyCreated"));
    resetForm();
  };

  return (
    <div className="flex flex-col gap-6">
      <DemoModeBanner />
      <PageHeader eyebrow={t("admin.crudEyebrow")} title={t("admin.facultyTitle")} description={t("admin.facultyDesc")} />
      <div className="grid gap-6 lg:grid-cols-12">
        <SectionCard title={editingId ? t("admin.facultyEdit") : t("admin.facultyAdd")} className="lg:col-span-4">
          <form onSubmit={handleSubmit} noValidate className="space-y-3.5">
            {error ? <Alert variant="destructive">{error}</Alert> : null}
            {feedback ? <Alert variant="success">{feedback}</Alert> : null}
            <div className="space-y-1"><Label htmlFor="af-name">{t("admin.usersDisplayName")}</Label><Input id="af-name" value={displayName} onChange={(e) => setDisplayName(e.target.value)} /></div>
            <div className="space-y-1"><Label htmlFor="af-des">{t("admin.facultyRoleLabel")}</Label><Input id="af-des" value={designation} onChange={(e) => setDesignation(e.target.value)} /></div>
            <div className="space-y-1"><Label htmlFor="af-email">{t("admin.usersEmail")}</Label><Input id="af-email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="faculty.d@demo.edu" /></div>
            <div className="space-y-1"><Label htmlFor="af-spec">{t("admin.facultySpec")}</Label><Input id="af-spec" value={specialization} onChange={(e) => setSpecialization(e.target.value)} /></div>
            <div className="flex flex-wrap gap-2">
              <Button type="submit" variant="secondary">{editingId ? <Save className="h-4 w-4" /> : <Plus className="h-4 w-4" />}{editingId ? t("common.update") : t("common.create")}</Button>
              {editingId ? <Button type="button" variant="outline" onClick={resetForm}>{t("common.cancel")}</Button> : null}
            </div>
          </form>
        </SectionCard>
        <SectionCard title={tf("admin.facultyListTitle", { count: data.facultyRoster.length })} className="lg:col-span-8">
          <div className="space-y-2.5">
            {data.facultyRoster.map((f) => (
              <div key={f.id} className="flex flex-col justify-between gap-2 rounded-lg border border-border bg-background/60 p-3 sm:flex-row sm:items-center">
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <p className="text-sm font-semibold text-foreground">{f.displayName}</p>
                    <Badge variant="teal">{f.specialization}</Badge>
                  </div>
                  <p className="text-xs text-muted-foreground">{f.designation} · <span className="font-mono text-secondary break-all">{f.email}</span></p>
                </div>
                <div className="flex flex-wrap items-center gap-1.5 shrink-0">
                  <Button type="button" variant="outline" size="sm" className="h-9 sm:h-8 text-xs" onClick={() => handleEdit(f)}><Pencil className="h-3.5 w-3.5" /> {t("common.edit")}</Button>
                  <ConfirmDeleteButton itemLabel={f.displayName} onConfirm={() => { deleteFacultyRoster(f.id); setFeedback(tf("faculty.asgDeleted", { title: f.displayName })); }} />
                </div>
              </div>
            ))}
          </div>
        </SectionCard>
      </div>
    </div>
  );
}
