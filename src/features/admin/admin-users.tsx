"use client";

import * as React from "react";
import { Pencil, Plus, Save, Search } from "lucide-react";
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
import type { AdminUserRecord, DemoRole } from "@/types";

export function AdminUsersView() {
  return (
    <RouteGuard route="/admin/users" routeTitle="Admin Users" allowedRoles={["admin"]}>
      <AdminUsersContent />
    </RouteGuard>
  );
}

function AdminUsersContent() {
  const { data, saveAdminUser, deleteAdminUser } = usePortalData();
  const [editingId, setEditingId] = React.useState<string | null>(null);
  const [displayName, setDisplayName] = React.useState("");
  const [email, setEmail] = React.useState("");
  const [role, setRole] = React.useState<DemoRole>("student");
  const [departmentCode, setDepartmentCode] = React.useState("PILOT-EE");
  const [roleFilter, setRoleFilter] = React.useState<"all" | DemoRole>("all");
  const [query, setQuery] = React.useState("");
  const [error, setError] = React.useState<string | null>(null);
  const [feedback, setFeedback] = React.useState<string | null>(null);

  const filtered = data.adminUsers.filter((u) => {
    const matchesRole = roleFilter === "all" || u.role === roleFilter;
    const q = query.trim().toLowerCase();
    return matchesRole && (!q || u.displayName.toLowerCase().includes(q) || u.email.toLowerCase().includes(q));
  });

  const resetForm = () => {
    setEditingId(null);
    setDisplayName("");
    setEmail("");
    setRole("student");
    setDepartmentCode("PILOT-EE");
  };

  const handleEdit = (u: AdminUserRecord) => {
    setEditingId(u.id);
    setDisplayName(u.displayName);
    setEmail(u.email);
    setRole(u.role);
    setDepartmentCode(u.departmentCode);
    setError(null);
    setFeedback(null);
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError(null);
    setFeedback(null);
    if (displayName.trim().length < 2 || !email.trim().includes("@")) {
      setError("Enter a fictional display name and valid demo email (e.g. user@demo.edu).");
      return;
    }
    saveAdminUser({
      id: editingId ?? `usr-demo-${Date.now()}`,
      displayName: displayName.trim(),
      email: email.trim().toLowerCase(),
      role,
      departmentCode: departmentCode.trim() || "PILOT-EE",
      status: "active_demo",
      isFictional: true,
    });
    setFeedback(editingId ? "Demo user updated." : "Fictional demo user created.");
    resetForm();
  };

  return (
    <div className="flex flex-col gap-6">
      <DemoModeBanner />
      <PageHeader eyebrow="Admin Demo CRUD" title="Manage Demo Users" description="Create, edit, search, filter, and delete fictional user entries (no real accounts or passwords)." />
      <div className="grid gap-6 lg:grid-cols-12">
        <SectionCard title={editingId ? "Edit Demo User" : "Add Demo User"} className="lg:col-span-4">
          <form onSubmit={handleSubmit} noValidate className="space-y-3.5">
            {error ? <Alert variant="destructive">{error}</Alert> : null}
            {feedback ? <Alert variant="success">{feedback}</Alert> : null}
            <div className="space-y-1"><Label htmlFor="au-name">Display Name (Fictional)</Label><Input id="au-name" value={displayName} onChange={(e) => setDisplayName(e.target.value)} placeholder="Demo User" /></div>
            <div className="space-y-1"><Label htmlFor="au-email">Demo Email</Label><Input id="au-email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="member@demo.edu" /></div>
            <div className="space-y-1"><Label htmlFor="au-role">Role</Label><Select id="au-role" value={role} onChange={(e) => setRole(e.target.value as DemoRole)}><option value="student">Student</option><option value="parent">Parent</option><option value="faculty">Faculty</option><option value="admin">Admin</option></Select></div>
            <div className="space-y-1"><Label htmlFor="au-dept">Department Code</Label><Input id="au-dept" value={departmentCode} onChange={(e) => setDepartmentCode(e.target.value)} /></div>
            <div className="flex gap-2">
              <Button type="submit" variant="secondary">{editingId ? <Save className="h-4 w-4" /> : <Plus className="h-4 w-4" />}{editingId ? "Update" : "Create"}</Button>
              {editingId ? <Button type="button" variant="outline" onClick={resetForm}>Cancel</Button> : null}
            </div>
          </form>
        </SectionCard>
        <SectionCard title={`Demo Users (${filtered.length})`} className="lg:col-span-8">
          <div className="mb-4 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex flex-wrap gap-1.5">
              {(["all", "student", "parent", "faculty", "admin"] as const).map((r) => (
                <Button key={r} size="sm" variant={roleFilter === r ? "default" : "outline"} className="capitalize h-8 text-xs" onClick={() => setRoleFilter(r)}>{r}</Button>
              ))}
            </div>
            <div className="relative sm:w-48">
              <Search className="pointer-events-none absolute left-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-muted-foreground" />
              <Input type="search" placeholder="Search..." value={query} onChange={(e) => setQuery(e.target.value)} className="pl-8 h-8 text-xs" />
            </div>
          </div>
          <div className="space-y-2.5">
            {filtered.map((u) => (
              <div key={u.id} className="flex flex-col justify-between gap-2 rounded-lg border border-border bg-background/60 p-3 sm:flex-row sm:items-center">
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <p className="text-sm font-semibold text-foreground">{u.displayName}</p>
                    <Badge variant="teal" className="capitalize">{u.role}</Badge>
                    <span className="font-mono text-[11px] text-muted-foreground">{u.departmentCode}</span>
                  </div>
                  <p className="font-mono text-xs text-secondary">{u.email}</p>
                </div>
                <div className="flex items-center gap-1.5 shrink-0">
                  <Button type="button" variant="outline" size="sm" className="h-8 text-xs" onClick={() => handleEdit(u)}><Pencil className="h-3.5 w-3.5" /> Edit</Button>
                  <ConfirmDeleteButton itemLabel={u.displayName} onConfirm={() => { deleteAdminUser(u.id); setFeedback(`Deleted "${u.displayName}".`); }} />
                </div>
              </div>
            ))}
          </div>
        </SectionCard>
      </div>
    </div>
  );
}
