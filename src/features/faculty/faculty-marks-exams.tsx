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
import type { ResultItem } from "@/types";

export function FacultyMarksExamsView() {
  return (
    <RouteGuard route="/faculty/marks-exams" routeTitle="Marks & Examinations" allowedRoles={["faculty"]}>
      <FacultyMarksExamsContent />
    </RouteGuard>
  );
}

function FacultyMarksExamsContent() {
  const { data, facultySubjects, getSubjectLabel, saveResult, deleteResult } =
    usePortalData();
  const [editingId, setEditingId] = React.useState<string | null>(null);
  const [subjectId, setSubjectId] = React.useState(facultySubjects[0]?.id ?? "sub-401");
  const [examTitle, setExamTitle] = React.useState("");
  const [score, setScore] = React.useState("40");
  const [maxScore, setMaxScore] = React.useState("50");
  const [demoBand, setDemoBand] = React.useState("Demo Band A");
  const [error, setError] = React.useState<string | null>(null);
  const [feedback, setFeedback] = React.useState<string | null>(null);

  const items = data.results.filter((r) =>
    data.assignedFacultySubjectIds.includes(r.subjectId)
  );

  const resetForm = () => {
    setEditingId(null);
    setExamTitle("");
    setScore("40");
    setMaxScore("50");
    setDemoBand("Demo Band A");
  };

  const handleEdit = (item: ResultItem) => {
    setEditingId(item.id);
    setSubjectId(item.subjectId);
    setExamTitle(item.examTitle);
    setScore(String(item.score));
    setMaxScore(String(item.maxScore));
    setDemoBand(item.demoBand);
    setError(null);
    setFeedback(null);
  };

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError(null);
    setFeedback(null);
    const s = Number(score);
    const m = Number(maxScore);
    if (examTitle.trim().length < 3 || Number.isNaN(s) || Number.isNaN(m) || m <= 0 || s < 0 || s > m) {
      setError("Enter a title and valid score between 0 and max score.");
      return;
    }
    saveResult({
      id: editingId ?? `res-fac-${Date.now()}`,
      studentId: data.studentProfile.studentId,
      subjectId,
      examTitle: examTitle.trim(),
      score: s,
      maxScore: m,
      demoBand: demoBand.trim() || "Demo Band",
      publishedLabel: "Just now (Demo)",
    });
    setFeedback(editingId ? "Result updated (live in Student & Parent portals)." : "Result added (live in Student & Parent portals).");
    resetForm();
  };

  return (
    <div className="flex flex-col gap-6">
      <DemoModeBanner />
      <PageHeader
        eyebrow="Demo Grading CRUD"
        title="Marks & Examinations"
        description="Add, update, or remove fictional assessment marks for assigned subjects (placeholder bands only — no official grading rules)."
      />
      <div className="grid gap-6 lg:grid-cols-12">
        <SectionCard title={editingId ? "Edit Demo Mark" : "Add Demo Mark"} className="lg:col-span-5">
          <form onSubmit={handleSubmit} noValidate className="space-y-3.5">
            {error ? <Alert variant="destructive">{error}</Alert> : null}
            {feedback ? <Alert variant="success">{feedback}</Alert> : null}
            <div className="space-y-1">
              <Label htmlFor="fmex-sub">Subject</Label>
              <Select id="fmex-sub" value={subjectId} onChange={(e) => setSubjectId(e.target.value)}>
                {facultySubjects.map((s) => (
                  <option key={s.id} value={s.id}>{s.code} · {s.title}</option>
                ))}
              </Select>
            </div>
            <div className="space-y-1">
              <Label htmlFor="fmex-title">Assessment Title</Label>
              <Input id="fmex-title" value={examTitle} onChange={(e) => setExamTitle(e.target.value)} placeholder="e.g., Internal Check 2 (Sample)" />
            </div>
            <div className="grid gap-3 sm:grid-cols-2">
              <div className="space-y-1">
                <Label htmlFor="fmex-score">Score</Label>
                <Input id="fmex-score" type="number" value={score} onChange={(e) => setScore(e.target.value)} />
              </div>
              <div className="space-y-1">
                <Label htmlFor="fmex-max">Max Score</Label>
                <Input id="fmex-max" type="number" value={maxScore} onChange={(e) => setMaxScore(e.target.value)} />
              </div>
            </div>
            <div className="space-y-1">
              <Label htmlFor="fmex-band">Demo Band Label</Label>
              <Input id="fmex-band" value={demoBand} onChange={(e) => setDemoBand(e.target.value)} />
            </div>
            <div className="flex gap-2">
              <Button type="submit" variant="secondary">
                {editingId ? <Save className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
                {editingId ? "Update Mark" : "Save Mark"}
              </Button>
              {editingId ? <Button type="button" variant="outline" onClick={resetForm}>Cancel</Button> : null}
            </div>
          </form>
        </SectionCard>

        <SectionCard title={`Assigned Subject Marks (${items.length})`} className="lg:col-span-7">
          <div className="space-y-3">
            {items.map((item) => (
              <div key={item.id} className="rounded-xl border border-border bg-background/60 p-3.5 space-y-2">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-xs text-secondary">{getSubjectLabel(item.subjectId)}</span>
                  <Badge variant="gold">{item.demoBand}</Badge>
                </div>
                <p className="text-sm font-semibold text-foreground">{item.examTitle}</p>
                <p className="font-mono text-sm font-bold text-foreground">{item.score} / {item.maxScore}</p>
                <div className="flex items-center gap-2 pt-1">
                  <Button type="button" variant="outline" size="sm" className="h-8 text-xs" onClick={() => handleEdit(item)}>
                    <Pencil className="h-3.5 w-3.5" /> Edit
                  </Button>
                  <ConfirmDeleteButton
                    itemLabel={item.examTitle}
                    onConfirm={() => {
                      deleteResult(item.id);
                      setFeedback(`Deleted "${item.examTitle}".`);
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
