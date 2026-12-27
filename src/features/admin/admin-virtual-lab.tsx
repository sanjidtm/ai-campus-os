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
import type { VirtualLabMetadataRecord } from "@/types";

export function AdminVirtualLabView() {
  return (
    <RouteGuard route="/admin/virtual-lab" routeTitle="Virtual Lab Management Demo" allowedRoles={["admin"]}>
      <AdminVirtualLabContent />
    </RouteGuard>
  );
}

function AdminVirtualLabContent() {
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
    if (title.trim().length < 4) { setError("Enter an experiment title (4+ chars)."); return; }
    saveLabMeta({ id: editingId ?? `vlab-${Date.now()}`, title: title.trim(), subjectCode: subjectCode.trim().toUpperCase(), category: category.trim() || "General", formulaLabel: formulaLabel.trim() || "Placeholder", status: "draft_demo" });
    setFeedback(editingId ? "Experiment metadata updated." : "Experiment metadata added.");
    resetForm();
  };

  return (
    <div className="flex flex-col gap-6">
      <DemoModeBanner />
      <PageHeader eyebrow="Metadata Demo Only · M7 Target for Simulator" title="Virtual Lab Management (Metadata Demo)" description="Manage experiment metadata only. The interactive Virtual Lab catalogue and Ohm's Law simulator ship in Milestone 7." />
      <Alert variant="info" title="Scope Boundary">No simulation engine or Ohm&apos;s Law workspace is implemented in Milestone 5.</Alert>
      <div className="grid gap-6 lg:grid-cols-12">
        <SectionCard title={editingId ? "Edit Experiment" : "Add Experiment"} className="lg:col-span-4">
          <form onSubmit={handleSubmit} noValidate className="space-y-3.5">
            {error ? <Alert variant="destructive">{error}</Alert> : null}
            {feedback ? <Alert variant="success">{feedback}</Alert> : null}
            <div className="space-y-1"><Label htmlFor="avlab-title">Title</Label><Input id="avlab-title" value={title} onChange={(e) => setTitle(e.target.value)} /></div>
            <div className="space-y-1"><Label htmlFor="avlab-code">Subject Code</Label><Input id="avlab-code" value={subjectCode} onChange={(e) => setSubjectCode(e.target.value)} /></div>
            <div className="space-y-1"><Label htmlFor="avlab-cat">Category</Label><Input id="avlab-cat" value={category} onChange={(e) => setCategory(e.target.value)} /></div>
            <div className="space-y-1"><Label htmlFor="avlab-form">Formula Label</Label><Input id="avlab-form" value={formulaLabel} onChange={(e) => setFormulaLabel(e.target.value)} /></div>
            <div className="flex gap-2">
              <Button type="submit" variant="secondary">{editingId ? <Save className="h-4 w-4" /> : <Plus className="h-4 w-4" />}{editingId ? "Update" : "Create"}</Button>
              {editingId ? <Button type="button" variant="outline" onClick={resetForm}>Cancel</Button> : null}
            </div>
          </form>
        </SectionCard>
        <SectionCard title={`Experiment Metadata (${data.virtualLabMetadata.length})`} className="lg:col-span-8">
          <div className="space-y-2.5">
            {data.virtualLabMetadata.map((item) => (
              <div key={item.id} className="flex flex-col justify-between gap-2 rounded-lg border border-border bg-background/60 p-3 sm:flex-row sm:items-center">
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <p className="text-sm font-semibold text-foreground">{item.title}</p>
                    <Badge variant="gold">{item.status === "planned_m7" ? "Target M7" : "Draft"}</Badge>
                  </div>
                  <p className="text-xs text-muted-foreground"><span className="font-mono text-secondary">{item.subjectCode}</span> · {item.category} · Formula: <span className="font-mono">{item.formulaLabel}</span></p>
                </div>
                <div className="flex items-center gap-1.5 shrink-0">
                  <Button type="button" variant="outline" size="sm" className="h-8 text-xs" onClick={() => handleEdit(item)}><Pencil className="h-3.5 w-3.5" /> Edit</Button>
                  <ConfirmDeleteButton itemLabel={item.title} onConfirm={() => { deleteLabMeta(item.id); setFeedback(`Deleted "${item.title}".`); }} />
                </div>
              </div>
            ))}
          </div>
        </SectionCard>
      </div>
    </div>
  );
}
