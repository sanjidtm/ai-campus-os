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
import type { AdminDepartmentRecord } from "@/types";

export function AdminDepartmentsView() {
  return (
    <RouteGuard route="/admin/departments" routeTitle="Admin Departments" allowedRoles={["admin"]}>
      <AdminDepartmentsContent />
    </RouteGuard>
  );
}

function AdminDepartmentsContent() {
  const { data, saveDepartment, deleteDepartment } = usePortalData();
  const [editingId, setEditingId] = React.useState<string | null>(null);
  const [name, setName] = React.useState("");
  const [code, setCode] = React.useState("");
  const [status, setStatus] = React.useState<"pilot" | "planned">("planned");
  const [description, setDescription] = React.useState("");
  const [error, setError] = React.useState<string | null>(null);
  const [feedback, setFeedback] = React.useState<string | null>(null);

  const resetForm = () => { setEditingId(null); setName(""); setCode(""); setStatus("planned"); setDescription(""); };
  const handleEdit = (d: AdminDepartmentRecord) => {
    setEditingId(d.id); setName(d.name); setCode(d.code); setStatus(d.status); setDescription(d.description); setError(null); setFeedback(null);
  };
  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault(); setError(null); setFeedback(null);
    if (name.trim().length < 3 || code.trim().length < 2) {
      setError("Enter a department name (3+ chars) and placeholder code.");
      return;
    }
    saveDepartment({
      id: editingId ?? `dept-demo-${Date.now()}`,
      name: name.trim(),
      code: code.trim().toUpperCase(),
      status,
      description: description.trim() || "Configurable department template.",
    });
    setFeedback(editingId ? "Department updated." : "Department created.");
    resetForm();
  };

  return (
    <div className="flex flex-col gap-6">
      <DemoModeBanner />
      <PageHeader eyebrow="Admin Demo CRUD" title="Departments" description="Manage configurable pilot and future expansion department templates." />
      <div className="grid gap-6 lg:grid-cols-12">
        <SectionCard title={editingId ? "Edit Department" : "Add Department"} className="lg:col-span-4">
          <form onSubmit={handleSubmit} noValidate className="space-y-3.5">
            {error ? <Alert variant="destructive">{error}</Alert> : null}
            {feedback ? <Alert variant="success">{feedback}</Alert> : null}
            <div className="space-y-1"><Label htmlFor="adp-name">Department Name</Label><Input id="adp-name" value={name} onChange={(e) => setName(e.target.value)} /></div>
            <div className="space-y-1"><Label htmlFor="adp-code">Placeholder Code</Label><Input id="adp-code" value={code} onChange={(e) => setCode(e.target.value)} placeholder="FUTURE-CE" /></div>
            <div className="space-y-1"><Label htmlFor="adp-st">Status</Label><Select id="adp-st" value={status} onChange={(e) => setStatus(e.target.value as "pilot" | "planned")}><option value="pilot">Active Pilot</option><option value="planned">Planned / Future</option></Select></div>
            <div className="space-y-1"><Label htmlFor="adp-desc">Description</Label><Textarea id="adp-desc" value={description} onChange={(e) => setDescription(e.target.value)} /></div>
            <div className="flex gap-2">
              <Button type="submit" variant="secondary">{editingId ? <Save className="h-4 w-4" /> : <Plus className="h-4 w-4" />}{editingId ? "Update" : "Create"}</Button>
              {editingId ? <Button type="button" variant="outline" onClick={resetForm}>Cancel</Button> : null}
            </div>
          </form>
        </SectionCard>
        <SectionCard title={`Departments (${data.departments.length})`} className="lg:col-span-8">
          <div className="space-y-2.5">
            {data.departments.map((d) => (
              <div key={d.id} className="flex flex-col justify-between gap-2 rounded-lg border border-border bg-background/60 p-3.5 sm:flex-row sm:items-center">
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <p className="text-sm font-semibold text-foreground">{d.name}</p>
                    <Badge variant={d.status === "pilot" ? "gold" : "outline"}>{d.status === "pilot" ? "Active Pilot" : "Planned"}</Badge>
                  </div>
                  <p className="font-mono text-xs text-secondary">{d.code}</p>
                  <p className="text-xs text-muted-foreground mt-0.5">{d.description}</p>
                </div>
                <div className="flex items-center gap-1.5 shrink-0">
                  <Button type="button" variant="outline" size="sm" className="h-8 text-xs" onClick={() => handleEdit(d)}><Pencil className="h-3.5 w-3.5" /> Edit</Button>
                  <ConfirmDeleteButton itemLabel={d.name} onConfirm={() => { deleteDepartment(d.id); setFeedback(`Deleted "${d.name}".`); }} />
                </div>
              </div>
            ))}
          </div>
        </SectionCard>
      </div>
    </div>
  );
}
