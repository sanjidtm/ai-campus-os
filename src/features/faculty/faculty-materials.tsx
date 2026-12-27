"use client";

import * as React from "react";
import { Pencil, Plus, Save } from "lucide-react";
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
import type { MaterialType, StudyMaterialItem } from "@/types";

export function FacultyMaterialsView() {
  return (
    <RouteGuard route="/faculty/materials" routeTitle="Faculty Study Materials" allowedRoles={["faculty"]}>
      <FacultyMaterialsContent />
    </RouteGuard>
  );
}

function FacultyMaterialsContent() {
  const { t, tf } = useLocale();
  const { data, facultySubjects, getSubjectLabel, saveMaterial, deleteMaterial } =
    usePortalData();
  const [editingId, setEditingId] = React.useState<string | null>(null);
  const [subjectId, setSubjectId] = React.useState(facultySubjects[0]?.id ?? "sub-401");
  const [title, setTitle] = React.useState("");
  const [type, setType] = React.useState<MaterialType>("notes");
  const [moduleLabel, setModuleLabel] = React.useState("Module 2");
  const [summary, setSummary] = React.useState("");
  const [error, setError] = React.useState<string | null>(null);
  const [feedback, setFeedback] = React.useState<string | null>(null);

  const items = data.materials.filter((m) =>
    data.assignedFacultySubjectIds.includes(m.subjectId)
  );

  const resetForm = () => {
    setEditingId(null);
    setTitle("");
    setType("notes");
    setModuleLabel("Module 2");
    setSummary("");
  };

  const handleEdit = (item: StudyMaterialItem) => {
    setEditingId(item.id);
    setSubjectId(item.subjectId);
    setTitle(item.title);
    setType(item.type);
    setModuleLabel(item.moduleLabel);
    setSummary(item.summary);
    setError(null);
    setFeedback(null);
  };

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError(null);
    setFeedback(null);
    if (title.trim().length < 4) {
      setError(t("faculty.matErr"));
      return;
    }
    saveMaterial({
      id: editingId ?? `mat-fac-${Date.now()}`,
      subjectId,
      title: title.trim(),
      type,
      moduleLabel: moduleLabel.trim() || "Module 1",
      updatedLabel: "Just now (Demo)",
      summary: summary.trim() || "Placeholder study material entry.",
      previewContent: `Demo Preview for "${title.trim()}": ${summary.trim() || "Uploaded via Faculty demo CRUD."}`,
    });
    setFeedback(editingId ? t("faculty.matUpdated") : t("faculty.matCreated"));
    resetForm();
  };

  return (
    <div className="flex flex-col gap-6">
      <DemoModeBanner />
      <PageHeader
        eyebrow={t("faculty.matEyebrow")}
        title={t("faculty.matTitle")}
        description={t("faculty.matDesc")}
      />
      <div className="grid gap-6 lg:grid-cols-12">
        <SectionCard title={editingId ? t("faculty.matEditTitle") : t("faculty.matNewTitle")} className="lg:col-span-5">
          <form onSubmit={handleSubmit} noValidate className="space-y-3.5">
            {error ? <Alert variant="destructive">{error}</Alert> : null}
            {feedback ? <Alert variant="success">{feedback}</Alert> : null}
            <div className="space-y-1">
              <Label htmlFor="fm-sub">{t("common.subject")}</Label>
              <Select id="fm-sub" value={subjectId} onChange={(e) => setSubjectId(e.target.value)}>
                {facultySubjects.map((s) => (
                  <option key={s.id} value={s.id}>{s.code} · {s.title}</option>
                ))}
              </Select>
            </div>
            <div className="space-y-1">
              <Label htmlFor="fm-title">{t("common.title")}</Label>
              <Input id="fm-title" value={title} onChange={(e) => setTitle(e.target.value)} />
            </div>
            <div className="grid gap-3 sm:grid-cols-2">
              <div className="space-y-1">
                <Label htmlFor="fm-type">{t("common.type")}</Label>
                <Select id="fm-type" value={type} onChange={(e) => setType(e.target.value as MaterialType)}>
                  <option value="notes">{t("faculty.matTypeNotes")}</option>
                  <option value="pdf">{t("faculty.matTypePdf")}</option>
                  <option value="slides">{t("faculty.matTypeSlides")}</option>
                  <option value="lab_guide">{t("faculty.matTypeLabGuide")}</option>
                </Select>
              </div>
              <div className="space-y-1">
                <Label htmlFor="fm-mod">{t("faculty.matModule")}</Label>
                <Input id="fm-mod" value={moduleLabel} onChange={(e) => setModuleLabel(e.target.value)} />
              </div>
            </div>
            <div className="space-y-1">
              <Label htmlFor="fm-sum">{t("faculty.matSummary")}</Label>
              <Textarea id="fm-sum" value={summary} onChange={(e) => setSummary(e.target.value)} />
            </div>
            <div className="flex flex-wrap gap-2">
              <Button type="submit" variant="secondary">
                {editingId ? <Save className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
                {editingId ? t("common.update") : t("faculty.matPublish")}
              </Button>
              {editingId ? (
                <Button type="button" variant="outline" onClick={resetForm}>{t("common.cancel")}</Button>
              ) : null}
            </div>
          </form>
        </SectionCard>

        <SectionCard title={tf("faculty.matListTitle", { count: items.length })} className="lg:col-span-7">
          <div className="space-y-3">
            {items.map((item) => (
              <div key={item.id} className="rounded-xl border border-border bg-background/60 p-3.5 space-y-2">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="font-mono text-xs text-secondary">{getSubjectLabel(item.subjectId)}</span>
                  <Badge variant="outline" className="uppercase text-[10px]">{item.type.replace("_", " ")}</Badge>
                </div>
                <p className="text-sm font-semibold text-foreground">{item.title}</p>
                <p className="text-xs text-muted-foreground">{item.moduleLabel} · {item.summary}</p>
                <div className="flex flex-wrap items-center gap-2 pt-1">
                  <Button type="button" variant="outline" size="sm" className="h-9 sm:h-8 text-xs" onClick={() => handleEdit(item)}>
                    <Pencil className="h-3.5 w-3.5" /> {t("common.edit")}
                  </Button>
                  <ConfirmDeleteButton
                    itemLabel={item.title}
                    onConfirm={() => {
                      deleteMaterial(item.id);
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
