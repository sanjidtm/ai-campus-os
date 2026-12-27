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
import type { TimetableSlot } from "@/types";

export function AdminTimetableView() {
  return (
    <RouteGuard route="/admin/timetable" routeTitle="Timetable Management" allowedRoles={["admin"]}>
      <AdminTimetableContent />
    </RouteGuard>
  );
}

function AdminTimetableContent() {
  const { t, tf } = useLocale();
  const { data, getSubjectLabel, saveTimetableSlot, deleteTimetableSlot } = usePortalData();
  const [editingId, setEditingId] = React.useState<string | null>(null);
  const [day, setDay] = React.useState<TimetableSlot["day"]>("Monday");
  const [timeLabel, setTimeLabel] = React.useState("14:00 – 15:00");
  const [roomLabel, setRoomLabel] = React.useState("Room EE-105 (Demo)");
  const [subjectId, setSubjectId] = React.useState(data.subjects[0]?.id ?? "sub-401");
  const [sessionType, setSessionType] = React.useState<TimetableSlot["sessionType"]>("Lecture");
  const [error, setError] = React.useState<string | null>(null);
  const [feedback, setFeedback] = React.useState<string | null>(null);

  const translateSessionType = (st: TimetableSlot["sessionType"]) =>
    st === "Lecture" ? t("admin.ttLecture") : st === "Lab" ? t("admin.ttLab") : t("admin.ttTutorial");

  const resetForm = () => { setEditingId(null); setDay("Monday"); setTimeLabel("14:00 – 15:00"); setRoomLabel("Room EE-105 (Demo)"); setSessionType("Lecture"); };
  const handleEdit = (s: TimetableSlot) => {
    setEditingId(s.id); setDay(s.day); setTimeLabel(s.timeLabel); setRoomLabel(s.roomLabel); setSubjectId(s.subjectId); setSessionType(s.sessionType); setError(null); setFeedback(null);
  };
  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault(); setError(null); setFeedback(null);
    if (!timeLabel.trim() || !roomLabel.trim()) {
      setError(t("admin.ttErr"));
      return;
    }
    saveTimetableSlot({ id: editingId ?? `tt-adm-${Date.now()}`, day, timeLabel: timeLabel.trim(), roomLabel: roomLabel.trim(), subjectId, sessionType });
    setFeedback(editingId ? t("admin.ttUpdated") : t("admin.ttCreated"));
    resetForm();
  };

  return (
    <div className="flex flex-col gap-6">
      <DemoModeBanner />
      <PageHeader eyebrow={t("admin.crudEyebrow")} title={t("admin.ttTitle")} description={t("admin.ttDesc")} />
      <div className="grid gap-6 lg:grid-cols-12">
        <SectionCard title={editingId ? t("admin.ttEdit") : t("admin.ttAdd")} className="lg:col-span-4">
          <form onSubmit={handleSubmit} noValidate className="space-y-3.5">
            {error ? <Alert variant="destructive">{error}</Alert> : null}
            {feedback ? <Alert variant="success">{feedback}</Alert> : null}
            <div className="space-y-1">
              <Label htmlFor="att-day">{t("common.day")}</Label>
              <Select id="att-day" value={day} onChange={(e) => setDay(e.target.value as TimetableSlot["day"])}>
                {(["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"] as const).map((d) => (
                  <option key={d} value={d}>{t(`day.${d}`)}</option>
                ))}
              </Select>
            </div>
            <div className="space-y-1">
              <Label htmlFor="att-sub">{t("common.subject")}</Label>
              <Select id="att-sub" value={subjectId} onChange={(e) => setSubjectId(e.target.value)}>
                {data.subjects.map((s) => <option key={s.id} value={s.id}>{s.code} · {s.title}</option>)}
              </Select>
            </div>
            <div className="space-y-1"><Label htmlFor="att-time">{t("admin.ttTimeSlot")}</Label><Input id="att-time" value={timeLabel} onChange={(e) => setTimeLabel(e.target.value)} /></div>
            <div className="space-y-1"><Label htmlFor="att-room">{t("admin.ttRoomLabel")}</Label><Input id="att-room" value={roomLabel} onChange={(e) => setRoomLabel(e.target.value)} /></div>
            <div className="space-y-1">
              <Label htmlFor="att-type">{t("admin.ttSessionType")}</Label>
              <Select id="att-type" value={sessionType} onChange={(e) => setSessionType(e.target.value as TimetableSlot["sessionType"])}>
                <option value="Lecture">{t("admin.ttLecture")}</option>
                <option value="Lab">{t("admin.ttLab")}</option>
                <option value="Tutorial">{t("admin.ttTutorial")}</option>
              </Select>
            </div>
            <div className="flex flex-wrap gap-2">
              <Button type="submit" variant="secondary">{editingId ? <Save className="h-4 w-4" /> : <Plus className="h-4 w-4" />}{editingId ? t("common.update") : t("common.create")}</Button>
              {editingId ? <Button type="button" variant="outline" onClick={resetForm}>{t("common.cancel")}</Button> : null}
            </div>
          </form>
        </SectionCard>
        <SectionCard title={tf("admin.ttListTitle", { count: data.timetable.length })} className="lg:col-span-8">
          <div className="space-y-2.5">
            {data.timetable.map((slot) => (
              <div key={slot.id} className="flex flex-col justify-between gap-2 rounded-lg border border-border bg-background/60 p-3 sm:flex-row sm:items-center">
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="text-xs font-bold text-primary dark:text-sky-200">{t(`day.${slot.day}`)}</span>
                    <span className="font-mono text-xs text-muted-foreground">{slot.timeLabel}</span>
                    <Badge variant={slot.sessionType === "Lab" ? "gold" : "teal"}>{translateSessionType(slot.sessionType)}</Badge>
                  </div>
                  <p className="text-sm font-medium text-foreground">{getSubjectLabel(slot.subjectId)}</p>
                  <p className="text-xs text-muted-foreground">{slot.roomLabel}</p>
                </div>
                <div className="flex flex-wrap items-center gap-1.5 shrink-0">
                  <Button type="button" variant="outline" size="sm" className="h-9 sm:h-8 text-xs" onClick={() => handleEdit(slot)}><Pencil className="h-3.5 w-3.5" /> {t("common.edit")}</Button>
                  <ConfirmDeleteButton itemLabel={`${slot.day} ${slot.timeLabel}`} onConfirm={() => { deleteTimetableSlot(slot.id); setFeedback(t("admin.ttDeleted")); }} />
                </div>
              </div>
            ))}
          </div>
        </SectionCard>
      </div>
    </div>
  );
}
