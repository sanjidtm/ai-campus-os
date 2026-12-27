"use client";

import * as React from "react";
import { CheckCircle2, MessageSquare, Send } from "lucide-react";
import { Alert } from "@/components/ui/alert";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { DemoModeBanner } from "@/components/shared/demo-mode-banner";
import { PageHeader } from "@/components/shared/page-header";
import { SectionCard } from "@/components/shared/section-card";
import { RouteGuard } from "@/features/auth/route-guard";
import { usePortalData } from "@/features/portal/portal-data-provider";
import { useLocale } from "@/i18n/use-locale";

export function ParentMessagesView() {
  return (
    <RouteGuard route="/parent/messages" routeTitle="Faculty Communication Demo" allowedRoles={["parent"]}>
      <ParentMessagesContent />
    </RouteGuard>
  );
}

function ParentMessagesContent() {
  const { t, tf } = useLocale();
  const { data, sendParentMessage } = usePortalData();
  const [recipientLabel, setRecipientLabel] = React.useState(
    data.studentProfile.advisorLabel
  );
  const [subject, setSubject] = React.useState("");
  const [body, setBody] = React.useState("");
  const [error, setError] = React.useState<string | null>(null);
  const [sentSuccess, setSentSuccess] = React.useState(false);

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError(null);
    setSentSuccess(false);

    if (subject.trim().length < 4) {
      setError(t("parent.msgErrSubject"));
      return;
    }
    if (body.trim().length < 12) {
      setError(t("parent.msgErrBody"));
      return;
    }

    sendParentMessage({ recipientLabel, subject, body });
    setSubject("");
    setBody("");
    setSentSuccess(true);
  };

  return (
    <div className="flex flex-col gap-6">
      <DemoModeBanner />

      <PageHeader
        eyebrow={t("parent.msgEyebrow")}
        title={t("parent.msgTitle")}
        description={t("parent.msgDesc")}
      />

      <div className="grid gap-6 lg:grid-cols-12">
        <SectionCard title={t("parent.msgComposeTitle")} className="lg:col-span-5">
          <form onSubmit={handleSubmit} noValidate className="space-y-4">
            {error ? (
              <Alert variant="destructive" title={t("common.validationError")}>
                {error}
              </Alert>
            ) : null}
            {sentSuccess ? (
              <Alert variant="success" title={t("parent.msgSuccessTitle")}>
                <p className="flex items-center gap-1.5">
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600 dark:text-emerald-300" />
                  {t("parent.msgSuccessBody")}
                </p>
              </Alert>
            ) : null}

            <div className="space-y-1.5">
              <Label htmlFor="pm-recipient">{t("parent.msgRecipient")}</Label>
              <Select
                id="pm-recipient"
                value={recipientLabel}
                onChange={(event) => setRecipientLabel(event.target.value)}
              >
                <option value={data.studentProfile.advisorLabel}>
                  {data.studentProfile.advisorLabel} {t("parent.msgAdvisorSuffix")}
                </option>
                {data.subjects.map((sub) => (
                  <option key={sub.id} value={`${sub.facultyLabel} (${sub.code})`}>
                    {sub.facultyLabel} · {sub.code}
                  </option>
                ))}
              </Select>
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="pm-subject">{t("common.subject")}</Label>
              <Input
                id="pm-subject"
                placeholder={t("parent.msgSubjectPlaceholder")}
                value={subject}
                onChange={(event) => setSubject(event.target.value)}
              />
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="pm-body">{t("parent.msgBodyLabel")}</Label>
              <Textarea
                id="pm-body"
                placeholder={t("parent.msgBodyPlaceholder")}
                value={body}
                onChange={(event) => setBody(event.target.value)}
              />
            </div>

            <Button type="submit" variant="secondary">
              <Send className="h-4 w-4" />
              {t("parent.msgSubmitBtn")}
            </Button>
          </form>
        </SectionCard>

        <SectionCard
          title={tf("parent.msgLogTitle", { count: data.parentMessages.length })}
          className="lg:col-span-7"
        >
          <div className="space-y-3">
            {data.parentMessages.map((msg) => (
              <div
                key={msg.id}
                className="rounded-xl border border-border bg-background/60 p-4 space-y-1.5"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="flex min-w-0 items-center gap-1.5 text-sm font-semibold text-foreground">
                    <MessageSquare className="h-4 w-4 shrink-0 text-secondary" />
                    <span className="break-words">{msg.subject}</span>
                  </span>
                  <Badge variant="gold">{t("parent.msgLoggedBadge")}</Badge>
                </div>
                <p className="text-xs font-medium text-secondary">
                  {tf("parent.msgToPrefix", { recipient: msg.recipientLabel, time: msg.sentAt })}
                </p>
                <p className="text-sm text-muted-foreground">{msg.body}</p>
              </div>
            ))}
          </div>
        </SectionCard>
      </div>
    </div>
  );
}
