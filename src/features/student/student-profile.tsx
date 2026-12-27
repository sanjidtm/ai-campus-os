"use client";

import * as React from "react";
import { CheckCircle2, RotateCcw, Save, User } from "lucide-react";
import { Alert } from "@/components/ui/alert";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select } from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";
import { DemoModeBanner } from "@/components/shared/demo-mode-banner";
import { PageHeader } from "@/components/shared/page-header";
import { SectionCard } from "@/components/shared/section-card";
import { RouteGuard } from "@/features/auth/route-guard";
import { usePortalData } from "@/features/portal/portal-data-provider";

export function StudentProfileView() {
  return (
    <RouteGuard route="/student/profile" routeTitle="Student Profile" allowedRoles={["student"]}>
      <StudentProfileContent />
    </RouteGuard>
  );
}

function StudentProfileContent() {
  const { data, updateProfilePreferences, resetPortalData } = usePortalData();
  const profile = data.studentProfile;

  const [studyGoalNote, setStudyGoalNote] = React.useState(profile.studyGoalNote);
  const [preferredStudySlot, setPreferredStudySlot] = React.useState(
    profile.preferredStudySlot
  );
  const [reminderEnabled, setReminderEnabled] = React.useState(profile.reminderEnabled);
  const [savedFeedback, setSavedFeedback] = React.useState(false);

  React.useEffect(() => {
    setStudyGoalNote(profile.studyGoalNote);
    setPreferredStudySlot(profile.preferredStudySlot);
    setReminderEnabled(profile.reminderEnabled);
  }, [profile.preferredStudySlot, profile.reminderEnabled, profile.studyGoalNote]);

  const handleSave = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    updateProfilePreferences({
      studyGoalNote: studyGoalNote.trim() || "No study goal note set (demo).",
      preferredStudySlot,
      reminderEnabled,
    });
    setSavedFeedback(true);
    window.setTimeout(() => setSavedFeedback(false), 3000);
  };

  return (
    <div className="flex flex-col gap-6">
      <DemoModeBanner />

      <PageHeader
        eyebrow="Student Portal · Fictional Identity"
        title="Student Profile & Demo Preferences"
        description="Read-only fictional enrollment details and editable non-sensitive study preferences persisted in browser localStorage."
        actions={
          <Button variant="outline" size="sm" onClick={resetPortalData}>
            <RotateCcw className="h-3.5 w-3.5" />
            Reset Demo Data
          </Button>
        }
      />

      <div className="grid gap-6 lg:grid-cols-12">
        <SectionCard
          title="Fictional Enrollment Record"
          description="Official institutional identity details are never stored in Phase 1."
          className="lg:col-span-5"
          action={<Badge variant="gold">Demo Only</Badge>}
        >
          <div className="mb-4 flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary text-white">
              <User className="h-6 w-6" />
            </div>
            <div>
              <p className="font-semibold text-foreground">{profile.displayName}</p>
              <p className="font-mono text-xs text-secondary">{profile.email}</p>
            </div>
          </div>

          <dl className="divide-y divide-border rounded-lg border border-border bg-background/60 text-sm">
            <div className="flex justify-between gap-4 px-3.5 py-2.5">
              <dt className="text-muted-foreground">Register Code</dt>
              <dd className="font-mono text-xs font-semibold text-foreground">{profile.registerCode}</dd>
            </div>
            <div className="flex justify-between gap-4 px-3.5 py-2.5">
              <dt className="text-muted-foreground">Department</dt>
              <dd className="text-right font-medium text-foreground">{profile.departmentName}</dd>
            </div>
            <div className="flex justify-between gap-4 px-3.5 py-2.5">
              <dt className="text-muted-foreground">Semester / Section</dt>
              <dd className="text-right text-foreground">
                {profile.semesterLabel} · {profile.sectionLabel}
              </dd>
            </div>
            <div className="flex justify-between gap-4 px-3.5 py-2.5">
              <dt className="text-muted-foreground">Faculty Advisor</dt>
              <dd className="text-right text-xs text-foreground">{profile.advisorLabel}</dd>
            </div>
          </dl>
        </SectionCard>

        <SectionCard
          title="Editable Non-Sensitive Study Preferences"
          description="Changes persist locally for this demo session and clear cleanly with Reset Demo Data."
          className="lg:col-span-7"
        >
          <form onSubmit={handleSave} className="space-y-4">
            {savedFeedback ? (
              <Alert variant="success" title="Preferences Saved">
                <p className="flex items-center gap-1.5">
                  <CheckCircle2 className="h-4 w-4 text-emerald-600 dark:text-emerald-300" />
                  Non-sensitive demo preferences updated in localStorage.
                </p>
              </Alert>
            ) : null}

            <div className="space-y-1.5">
              <Label htmlFor="pref-goal">Personal Study Goal Note (Demo)</Label>
              <Input
                id="pref-goal"
                value={studyGoalNote}
                onChange={(event) => setStudyGoalNote(event.target.value)}
                placeholder="Write a non-sensitive study goal note..."
              />
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="pref-slot">Preferred Study Window</Label>
              <Select
                id="pref-slot"
                value={preferredStudySlot}
                onChange={(event) =>
                  setPreferredStudySlot(
                    event.target.value as "morning" | "afternoon" | "evening"
                  )
                }
              >
                <option value="morning">Morning (Sample)</option>
                <option value="afternoon">Afternoon (Sample)</option>
                <option value="evening">Evening (Sample)</option>
              </Select>
            </div>

            <div className="flex items-center justify-between rounded-lg border border-border bg-background/60 p-3.5">
              <div>
                <p className="text-sm font-medium text-foreground">Study Reminder Toggle (Demo)</p>
                <p className="text-xs text-muted-foreground">
                  Currently {reminderEnabled ? "enabled" : "disabled"} (no real emails/push sent).
                </p>
              </div>
              <Switch
                checked={reminderEnabled}
                onCheckedChange={setReminderEnabled}
                label="Toggle study reminders"
              />
            </div>

            <Button type="submit" variant="default">
              <Save className="h-4 w-4" />
              Save Demo Preferences
            </Button>
          </form>
        </SectionCard>
      </div>
    </div>
  );
}
