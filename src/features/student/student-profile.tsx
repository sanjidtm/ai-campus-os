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
import { useLocale } from "@/i18n/use-locale";

export function StudentProfileView() {
  return (
    <RouteGuard route="/student/profile" routeTitle="Student Profile" allowedRoles={["student"]}>
      <StudentProfileContent />
    </RouteGuard>
  );
}

function StudentProfileContent() {
  const { t } = useLocale();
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
        eyebrow={t("student.profileEyebrow")}
        title={t("student.profileTitle")}
        description={t("student.profileDesc")}
        actions={
          <Button variant="outline" size="sm" onClick={resetPortalData}>
            <RotateCcw className="h-3.5 w-3.5" />
            {t("student.resetDemoData")}
          </Button>
        }
      />

      <div className="grid gap-6 lg:grid-cols-12">
        <SectionCard
          title={t("student.enrollmentTitle")}
          description={t("student.enrollmentDesc")}
          className="lg:col-span-5"
          action={<Badge variant="gold">{t("common.demoOnly")}</Badge>}
        >
          <div className="mb-4 flex items-center gap-3">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-primary text-white">
              <User className="h-6 w-6" />
            </div>
            <div className="min-w-0">
              <p className="font-semibold text-foreground">{profile.displayName}</p>
              <p className="font-mono text-xs text-secondary break-all">{profile.email}</p>
            </div>
          </div>

          <dl className="divide-y divide-border rounded-lg border border-border bg-background/60 text-sm">
            <div className="flex flex-wrap justify-between gap-2 px-3.5 py-2.5">
              <dt className="text-muted-foreground">{t("student.registerCode")}</dt>
              <dd className="font-mono text-xs font-semibold text-foreground">{profile.registerCode}</dd>
            </div>
            <div className="flex flex-wrap justify-between gap-2 px-3.5 py-2.5">
              <dt className="text-muted-foreground">{t("common.department")}</dt>
              <dd className="text-right font-medium text-foreground">{profile.departmentName}</dd>
            </div>
            <div className="flex flex-wrap justify-between gap-2 px-3.5 py-2.5">
              <dt className="text-muted-foreground">{t("student.semSection")}</dt>
              <dd className="text-right text-foreground">
                {profile.semesterLabel} · {profile.sectionLabel}
              </dd>
            </div>
            <div className="flex flex-wrap justify-between gap-2 px-3.5 py-2.5">
              <dt className="text-muted-foreground">{t("student.facultyAdvisor")}</dt>
              <dd className="text-right text-xs text-foreground">{profile.advisorLabel}</dd>
            </div>
          </dl>
        </SectionCard>

        <SectionCard
          title={t("student.prefsTitle")}
          description={t("student.prefsDesc")}
          className="lg:col-span-7"
        >
          <form onSubmit={handleSave} className="space-y-4">
            {savedFeedback ? (
              <Alert variant="success" title={t("student.prefsSavedTitle")}>
                <p className="flex items-center gap-1.5">
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600 dark:text-emerald-300" />
                  {t("student.prefsSavedBody")}
                </p>
              </Alert>
            ) : null}

            <div className="space-y-1.5">
              <Label htmlFor="pref-goal">{t("student.goalLabel")}</Label>
              <Input
                id="pref-goal"
                value={studyGoalNote}
                onChange={(event) => setStudyGoalNote(event.target.value)}
                placeholder={t("student.goalPlaceholder")}
              />
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="pref-slot">{t("student.slotLabel")}</Label>
              <Select
                id="pref-slot"
                value={preferredStudySlot}
                onChange={(event) =>
                  setPreferredStudySlot(
                    event.target.value as "morning" | "afternoon" | "evening"
                  )
                }
              >
                <option value="morning">{t("student.slotMorning")}</option>
                <option value="afternoon">{t("student.slotAfternoon")}</option>
                <option value="evening">{t("student.slotEvening")}</option>
              </Select>
            </div>

            <div className="flex items-center justify-between gap-3 rounded-lg border border-border bg-background/60 p-3.5">
              <div className="min-w-0">
                <p className="text-sm font-medium text-foreground">{t("student.reminderTitle")}</p>
                <p className="text-xs text-muted-foreground">
                  {reminderEnabled ? t("student.reminderEnabled") : t("student.reminderDisabled")}
                </p>
              </div>
              <Switch
                checked={reminderEnabled}
                onCheckedChange={setReminderEnabled}
                label={t("student.reminderAria")}
              />
            </div>

            <Button type="submit" variant="default">
              <Save className="h-4 w-4" />
              {t("student.savePrefsBtn")}
            </Button>
          </form>
        </SectionCard>
      </div>
    </div>
  );
}
