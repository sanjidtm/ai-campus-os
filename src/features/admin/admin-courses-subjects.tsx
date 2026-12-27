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
import type { PortalSubject } from "@/types";

export function AdminCoursesSubjectsView() {
  return (
    <RouteGuard route="/admin/courses-subjects" routeTitle="Courses & Subjects" allowedRoles={["admin"]}>
      <AdminCoursesSubjectsContent />
    </RouteGuard>
  );
}

function AdminCoursesSubjectsContent() {
  const { t, tf } = useLocale();
  const { data, saveSubject, deleteSubject } = usePortalData();
  const [editingId, setEditingId] = React.useState<string | null>(null);
  const [code, setCode] = React.useState("");
  const [title, setTitle] = React.useState("");
  const [category, setCategory] = React.useState<PortalSubject["category"]>("core");
  const [credits, setCredits] = React.useState("3");
  const [facultyLabel, setFacultyLabel] = React.useState("Faculty Persona A (Fictional)");
  const [error, setError] = React.useState<string | null>(null);
  const [feedback, setFeedback] = React.useState<string | null>(null);

  const catLabel = (c: PortalSubject["category"]) =>
    c === "core" ? t("student.catCore") : c === "lab" ? t("student.catLab") : t("student.catElective");

  const resetForm = () => { setEditingId(null); setCode(""); setTitle(""); setCategory("core"); setCredits("3"); };
  const handleEdit = (s: PortalSubject) => {
    setEditingId(s.id); setCode(s.code); setTitle(s.title); setCategory(s.category); setCredits(String(s.placeholderCredits)); setFacultyLabel(s.facultyLabel); setError(null); setFeedback(null);
  };
  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault(); setError(null); setFeedback(null);
    const cr = Number(credits);
    if (code.trim().length < 3 || title.trim().length < 3 || Number.isNaN(cr) || cr <= 0) {
      setError(t("admin.coursesErr"));
      return;
    }
    saveSubject({
      id: editingId ?? `sub-demo-${Date.now()}`,
      code: code.trim().toUpperCase(),
      title: title.trim(),
      category,
      placeholderCredits: cr,
      facultyLabel: facultyLabel.trim() || "Faculty Persona (Fictional)",
      facultyEmail: "faculty@demo.edu",
      summary: "Configurable placeholder subject added via Admin demo CRUD.",
      isPlaceholder: true,
    });
    setFeedback(editingId ? t("admin.coursesUpdated") : t("admin.coursesCreated"));
    resetForm();
  };

  return (
    <div className="flex flex-col gap-6">
      <DemoModeBanner />
      <PageHeader eyebrow={t("admin.crudEyebrow")} title={t("admin.coursesTitle")} description={t("admin.coursesDesc")} />
      <div className="grid gap-6 lg:grid-cols-12">
        <SectionCard title={editingId ? t("admin.coursesEdit") : t("admin.coursesAdd")} className="lg:col-span-4">
          <form onSubmit={handleSubmit} noValidate className="space-y-3.5">
            {error ? <Alert variant="destructive">{error}</Alert> : null}
            {feedback ? <Alert variant="success">{feedback}</Alert> : null}
            <div className="space-y-1"><Label htmlFor="acs-code">{t("admin.deptsCode")}</Label><Input id="acs-code" value={code} onChange={(e) => setCode(e.target.value)} placeholder="EE-DEMO-406" /></div>
            <div className="space-y-1"><Label htmlFor="acs-title">{t("common.title")}</Label><Input id="acs-title" value={title} onChange={(e) => setTitle(e.target.value)} /></div>
            <div className="grid gap-3 sm:grid-cols-2">
              <div className="space-y-1">
                <Label htmlFor="acs-cat">{t("common.category")}</Label>
                <Select id="acs-cat" value={category} onChange={(e) => setCategory(e.target.value as PortalSubject["category"])}>
                  <option value="core">{t("student.catCore")}</option>
                  <option value="lab">{t("student.catLab")}</option>
                  <option value="elective">{t("student.catElective")}</option>
                </Select>
              </div>
              <div className="space-y-1"><Label htmlFor="acs-cr">{t("student.demoCredits")}</Label><Input id="acs-cr" type="number" value={credits} onChange={(e) => setCredits(e.target.value)} /></div>
            </div>
            <div className="space-y-1"><Label htmlFor="acs-fac">{t("admin.coursesAssignedFac")}</Label><Input id="acs-fac" value={facultyLabel} onChange={(e) => setFacultyLabel(e.target.value)} /></div>
            <div className="flex flex-wrap gap-2">
              <Button type="submit" variant="secondary">{editingId ? <Save className="h-4 w-4" /> : <Plus className="h-4 w-4" />}{editingId ? t("common.update") : t("common.create")}</Button>
              {editingId ? <Button type="button" variant="outline" onClick={resetForm}>{t("common.cancel")}</Button> : null}
            </div>
          </form>
        </SectionCard>
        <SectionCard title={tf("admin.coursesListTitle", { count: data.subjects.length })} className="lg:col-span-8">
          <div className="space-y-2.5">
            {data.subjects.map((s) => (
              <div key={s.id} className="flex flex-col justify-between gap-2 rounded-lg border border-border bg-background/60 p-3 sm:flex-row sm:items-center">
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-mono text-xs font-semibold text-secondary">{s.code}</span>
                    <p className="text-sm font-semibold text-foreground">{s.title}</p>
                    <Badge variant={s.category === "lab" ? "gold" : "teal"}>{catLabel(s.category)}</Badge>
                  </div>
                  <p className="text-xs text-muted-foreground">
                    {tf("admin.coursesCreditsMeta", { credits: s.placeholderCredits, faculty: s.facultyLabel })}
                  </p>
                </div>
                <div className="flex flex-wrap items-center gap-1.5 shrink-0">
                  <Button type="button" variant="outline" size="sm" className="h-9 sm:h-8 text-xs" onClick={() => handleEdit(s)}><Pencil className="h-3.5 w-3.5" /> {t("common.edit")}</Button>
                  <ConfirmDeleteButton itemLabel={s.code} onConfirm={() => { deleteSubject(s.id); setFeedback(tf("faculty.asgDeleted", { title: s.code })); }} />
                </div>
              </div>
            ))}
          </div>
        </SectionCard>
      </div>
    </div>
  );
}
