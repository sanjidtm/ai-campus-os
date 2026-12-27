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
import type { LibraryMetadataRecord } from "@/types";

export function AdminLibraryView() {
  return (
    <RouteGuard route="/admin/library" routeTitle="Library Management Demo" allowedRoles={["admin"]}>
      <AdminLibraryContent />
    </RouteGuard>
  );
}

function AdminLibraryContent() {
  const { data, saveLibraryMeta, deleteLibraryMeta } = usePortalData();
  const [editingId, setEditingId] = React.useState<string | null>(null);
  const [title, setTitle] = React.useState("");
  const [subjectCode, setSubjectCode] = React.useState("EE-DEMO-401");
  const [resourceType, setResourceType] = React.useState<LibraryMetadataRecord["resourceType"]>("pdf");
  const [authorLabel, setAuthorLabel] = React.useState("Demo Faculty Persona");
  const [error, setError] = React.useState<string | null>(null);
  const [feedback, setFeedback] = React.useState<string | null>(null);

  const resetForm = () => { setEditingId(null); setTitle(""); setSubjectCode("EE-DEMO-401"); setResourceType("pdf"); setAuthorLabel("Demo Faculty Persona"); };
  const handleEdit = (item: LibraryMetadataRecord) => {
    setEditingId(item.id); setTitle(item.title); setSubjectCode(item.subjectCode); setResourceType(item.resourceType); setAuthorLabel(item.authorLabel); setError(null); setFeedback(null);
  };
  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault(); setError(null); setFeedback(null);
    if (title.trim().length < 4) { setError("Enter a resource title (4+ chars)."); return; }
    saveLibraryMeta({ id: editingId ?? `libm-${Date.now()}`, title: title.trim(), subjectCode: subjectCode.trim().toUpperCase(), resourceType, authorLabel: authorLabel.trim() || "Placeholder Author", status: "catalogued_demo" });
    setFeedback(editingId ? "Library metadata updated." : "Library metadata record added.");
    resetForm();
  };

  return (
    <div className="flex flex-col gap-6">
      <DemoModeBanner />
      <PageHeader eyebrow="Metadata Demo Only · M6 Target for Full UI" title="Library Management (Metadata Demo)" description="Manage catalogue metadata placeholders only. Full AI Library browsing, PDF viewer, and sample AI chat ship in Milestone 6." />
      <Alert variant="info" title="Scope Boundary">No live RAG indexing, PDF reader, or AI chat is implemented in Milestone 5.</Alert>
      <div className="grid gap-6 lg:grid-cols-12">
        <SectionCard title={editingId ? "Edit Metadata" : "Add Metadata"} className="lg:col-span-4">
          <form onSubmit={handleSubmit} noValidate className="space-y-3.5">
            {error ? <Alert variant="destructive">{error}</Alert> : null}
            {feedback ? <Alert variant="success">{feedback}</Alert> : null}
            <div className="space-y-1"><Label htmlFor="alib-title">Title</Label><Input id="alib-title" value={title} onChange={(e) => setTitle(e.target.value)} /></div>
            <div className="space-y-1"><Label htmlFor="alib-code">Subject Code</Label><Input id="alib-code" value={subjectCode} onChange={(e) => setSubjectCode(e.target.value)} /></div>
            <div className="space-y-1"><Label htmlFor="alib-type">Resource Type</Label><Select id="alib-type" value={resourceType} onChange={(e) => setResourceType(e.target.value as LibraryMetadataRecord["resourceType"])}><option value="pdf">PDF</option><option value="notes">Notes</option><option value="reference">Reference</option></Select></div>
            <div className="space-y-1"><Label htmlFor="alib-auth">Author Placeholder</Label><Input id="alib-auth" value={authorLabel} onChange={(e) => setAuthorLabel(e.target.value)} /></div>
            <div className="flex gap-2">
              <Button type="submit" variant="secondary">{editingId ? <Save className="h-4 w-4" /> : <Plus className="h-4 w-4" />}{editingId ? "Update" : "Create"}</Button>
              {editingId ? <Button type="button" variant="outline" onClick={resetForm}>Cancel</Button> : null}
            </div>
          </form>
        </SectionCard>
        <SectionCard title={`Metadata Records (${data.libraryMetadata.length})`} className="lg:col-span-8">
          <div className="space-y-2.5">
            {data.libraryMetadata.map((item) => (
              <div key={item.id} className="flex flex-col justify-between gap-2 rounded-lg border border-border bg-background/60 p-3 sm:flex-row sm:items-center">
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <p className="text-sm font-semibold text-foreground">{item.title}</p>
                    <Badge variant="outline" className="uppercase text-[10px]">{item.resourceType}</Badge>
                    <Badge variant={item.status === "catalogued_demo" ? "teal" : "gold"}>{item.status === "catalogued_demo" ? "Catalogued" : "Draft"}</Badge>
                  </div>
                  <p className="text-xs text-muted-foreground"><span className="font-mono text-secondary">{item.subjectCode}</span> · {item.authorLabel}</p>
                </div>
                <div className="flex items-center gap-1.5 shrink-0">
                  <Button type="button" variant="outline" size="sm" className="h-8 text-xs" onClick={() => handleEdit(item)}><Pencil className="h-3.5 w-3.5" /> Edit</Button>
                  <ConfirmDeleteButton itemLabel={item.title} onConfirm={() => { deleteLibraryMeta(item.id); setFeedback(`Deleted "${item.title}".`); }} />
                </div>
              </div>
            ))}
          </div>
        </SectionCard>
      </div>
    </div>
  );
}
