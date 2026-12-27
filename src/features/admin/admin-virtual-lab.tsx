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
import type { VirtualLabMetadataRecord } from "@/types";

export function AdminVirtualLabView() {
  return (
    <RouteGuard route="/admin/virtual-lab" routeTitle="Virtual Lab Management Demo" allowedRoles={["admin"]}>
      <AdminVirtualLabContent />
    </RouteGuard>
  );
}

function AdminVirtualLabContent() {
  const { t, tf } = useLocale();
  const { data, saveLabMeta, deleteLabMeta } = usePortalData();
  const [editingId, setEditingId] = React.useState<string | null>(null);
  const [title, setTitle] = React.useState("");
  const [subjectCode, setSubjectCode] = React.useState("EE-DEMO-405");
  const [category, setCategory] = React.useState("Circuits");
  const [formulaLabel, setFormulaLabel] = React.useState("Placeholder");
  const [error, setError] = React.useState<string | null>(null);
  const [feedback, setFeedback] = React.useState<string | null>(null);

  const resetForm = () => { setEditingId(null); setTitle(""); setSubjectCode("EE-DEMO-405"); setCategory("Circuits"); setFormulaLabel("Placeholder"); };
  const handleEdit = (item: VirtualLabMetadataRecord) => {
    setEditingId(item.id); setTitle(item.title); setSubjectCode(item.subjectCode); setCategory(item.category); setFormulaLabel(item.formulaLabel); setError(null); setFeedback(null);
  };
  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault(); setError(null); setFeedback(null);
    if (title.trim().length < 4) { setError(t("admin.labErr")); return; }
    saveLabMeta({ id: editingId ?? `vlab-${Date.now()}`, title: title.trim(), subjectCode: subjectCode.trim().toUpperCase(), category: category.trim() || "General", formulaLabel: formulaLabel.trim() || "Placeholder", status: "draft_demo" });
    setFeedback(editingId ? t("admin.labUpdated") : t("admin.labCreated"));
    resetForm();
  };

  return (
    <div className="flex flex-col gap-6">
      <DemoModeBanner />
      <PageHeader eyebrow={t("admin.labEyebrow")} title={t("admin.labTitle")} description={t("admin.labDesc")} />
      <Alert variant="info" title={t("admin.labScopeTitle")}>{t("admin.labScopeBody")}</Alert>
      <div className="grid gap-6 lg:grid-cols-12">
        <SectionCard title={editingId ? t("admin.labEdit") : t("admin.labAdd")} className="lg:col-span-4">
          <form onSubmit={handleSubmit} noValidate className="space-y-3.5">
            {error ? <Alert variant="destructive">{error}</Alert> : null}
            {feedback ? <Alert variant="success">{feedback}</Alert> : null}
            <div className="space-y-1"><Label htmlFor="avlab-title">{t("common.title")}</Label><Input id="avlab-title" value={title} onChange={(e) => setTitle(e.target.value)} /></div>
            <div className="space-y-1"><Label htmlFor="avlab-code">{t("common.code")}</Label><Input id="avlab-code" value={subjectCode} onChange={(e) => setSubjectCode(e.target.value)} /></div>
            <div className="space-y-1"><Label htmlFor="avlab-cat">{t("common.category")}</Label><Input id="avlab-cat" value={category} onChange={(e) => setCategory(e.target.value)} /></div>
            <div className="space-y-1"><Label htmlFor="avlab-form">{t("admin.labFormula")}</Label><Input id="avlab-form" value={formulaLabel} onChange={(e) => setFormulaLabel(e.target.value)} /></div>
            <div className="flex flex-wrap gap-2">
              <Button type="submit" variant="secondary">{editingId ? <Save className="h-4 w-4" /> : <Plus className="h-4 w-4" />}{editingId ? t("common.update") : t("common.create")}</Button>
              {editingId ? <Button type="button" variant="outline" onClick={resetForm}>{t("common.cancel")}</Button> : null}
            </div>
          </form>
        </SectionCard>
        <SectionCard title={tf("admin.labListTitle", { count: data.virtualLabMetadata.length })} className="lg:col-span-8">
          <div className="space-y-2.5">
            {data.virtualLabMetadata.map((item) => (
              <div key={item.id} className="flex flex-col justify-between gap-2 rounded-lg border border-border bg-background/60 p-3 sm:flex-row sm:items-center">
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <p className="text-sm font-semibold text-foreground">{item.title}</p>
                    <Badge variant={item.status === "planned_m7" ? "teal" : "gold"}>
                      {item.status === "planned_m7" ? t("badge.active") : t("status.draft")}
                    </Badge>
                  </div>
                  <p className="text-xs text-muted-foreground"><span className="font-mono text-secondary">{item.subjectCode}</span> · {item.category} · <span className="font-mono">{item.formulaLabel}</span></p>
                </div>
                <div className="flex flex-wrap items-center gap-1.5 shrink-0">
                  <Button type="button" variant="outline" size="sm" className="h-9 sm:h-8 text-xs" onClick={() => handleEdit(item)}><Pencil className="h-3.5 w-3.5" /> {t("common.edit")}</Button>
                  <ConfirmDeleteButton itemLabel={item.title} onConfirm={() => { deleteLabMeta(item.id); setFeedback(tf("faculty.asgDeleted", { title: item.title })); }} />
                </div>
              </div>
            ))}
          </div>
        </SectionCard>
      </div>
    </div>
  );
}
