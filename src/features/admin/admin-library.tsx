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
import type { LibraryMetadataRecord } from "@/types";

export function AdminLibraryView() {
  return (
    <RouteGuard route="/admin/library" routeTitle="Library Management Demo" allowedRoles={["admin"]}>
      <AdminLibraryContent />
    </RouteGuard>
  );
}

function AdminLibraryContent() {
  const { t, tf } = useLocale();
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
    if (title.trim().length < 4) { setError(t("admin.libErr")); return; }
    saveLibraryMeta({ id: editingId ?? `libm-${Date.now()}`, title: title.trim(), subjectCode: subjectCode.trim().toUpperCase(), resourceType, authorLabel: authorLabel.trim() || "Placeholder Author", status: "catalogued_demo" });
    setFeedback(editingId ? t("admin.libUpdated") : t("admin.libCreated"));
    resetForm();
  };

  return (
    <div className="flex flex-col gap-6">
      <DemoModeBanner />
      <PageHeader eyebrow={t("admin.libEyebrow")} title={t("admin.libTitle")} description={t("admin.libDesc")} />
      <Alert variant="info" title={t("admin.libScopeTitle")}>{t("admin.libScopeBody")}</Alert>
      <div className="grid gap-6 lg:grid-cols-12">
        <SectionCard title={editingId ? t("admin.libEdit") : t("admin.libAdd")} className="lg:col-span-4">
          <form onSubmit={handleSubmit} noValidate className="space-y-3.5">
            {error ? <Alert variant="destructive">{error}</Alert> : null}
            {feedback ? <Alert variant="success">{feedback}</Alert> : null}
            <div className="space-y-1"><Label htmlFor="alib-title">{t("common.title")}</Label><Input id="alib-title" value={title} onChange={(e) => setTitle(e.target.value)} /></div>
            <div className="space-y-1"><Label htmlFor="alib-code">{t("common.code")}</Label><Input id="alib-code" value={subjectCode} onChange={(e) => setSubjectCode(e.target.value)} /></div>
            <div className="space-y-1">
              <Label htmlFor="alib-type">{t("common.type")}</Label>
              <Select id="alib-type" value={resourceType} onChange={(e) => setResourceType(e.target.value as LibraryMetadataRecord["resourceType"])}>
                <option value="pdf">{t("library.typePdf")}</option>
                <option value="notes">{t("library.typeNotes")}</option>
                <option value="reference">{t("library.typeReference")}</option>
              </Select>
            </div>
            <div className="space-y-1"><Label htmlFor="alib-auth">{t("admin.libAuthor")}</Label><Input id="alib-auth" value={authorLabel} onChange={(e) => setAuthorLabel(e.target.value)} /></div>
            <div className="flex flex-wrap gap-2">
              <Button type="submit" variant="secondary">{editingId ? <Save className="h-4 w-4" /> : <Plus className="h-4 w-4" />}{editingId ? t("common.update") : t("common.create")}</Button>
              {editingId ? <Button type="button" variant="outline" onClick={resetForm}>{t("common.cancel")}</Button> : null}
            </div>
          </form>
        </SectionCard>
        <SectionCard title={tf("admin.libListTitle", { count: data.libraryMetadata.length })} className="lg:col-span-8">
          <div className="space-y-2.5">
            {data.libraryMetadata.map((item) => (
              <div key={item.id} className="flex flex-col justify-between gap-2 rounded-lg border border-border bg-background/60 p-3 sm:flex-row sm:items-center">
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <p className="text-sm font-semibold text-foreground">{item.title}</p>
                    <Badge variant="outline" className="uppercase text-[10px]">{item.resourceType}</Badge>
                    <Badge variant={item.status === "catalogued_demo" ? "teal" : "gold"}>
                      {item.status === "catalogued_demo" ? t("admin.libCatalogued") : t("status.draft")}
                    </Badge>
                  </div>
                  <p className="text-xs text-muted-foreground"><span className="font-mono text-secondary">{item.subjectCode}</span> · {item.authorLabel}</p>
                </div>
                <div className="flex flex-wrap items-center gap-1.5 shrink-0">
                  <Button type="button" variant="outline" size="sm" className="h-9 sm:h-8 text-xs" onClick={() => handleEdit(item)}><Pencil className="h-3.5 w-3.5" /> {t("common.edit")}</Button>
                  <ConfirmDeleteButton itemLabel={item.title} onConfirm={() => { deleteLibraryMeta(item.id); setFeedback(tf("faculty.asgDeleted", { title: item.title })); }} />
                </div>
              </div>
            ))}
          </div>
        </SectionCard>
      </div>
    </div>
  );
}
