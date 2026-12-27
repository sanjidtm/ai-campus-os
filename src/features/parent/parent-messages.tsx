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

export function ParentMessagesView() {
  return (
    <RouteGuard route="/parent/messages" routeTitle="Faculty Communication Demo" allowedRoles={["parent"]}>
      <ParentMessagesContent />
    </RouteGuard>
  );
}

function ParentMessagesContent() {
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
      setError("Please enter a subject (at least 4 characters).");
      return;
    }
    if (body.trim().length < 12) {
      setError("Please enter a demo message (at least 12 characters).");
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
        eyebrow="Demo Communication Log Only"
        title="Faculty Communication Demo"
        description="Compose a fictional message to an assigned faculty persona. No emails or real messages are transmitted."
      />

      <div className="grid gap-6 lg:grid-cols-12">
        <SectionCard title="Compose Demo Message" className="lg:col-span-5">
          <form onSubmit={handleSubmit} noValidate className="space-y-4">
            {error ? (
              <Alert variant="destructive" title="Validation Error">
                {error}
              </Alert>
            ) : null}
            {sentSuccess ? (
              <Alert variant="success" title="Demo Message Logged">
                <p className="flex items-center gap-1.5">
                  <CheckCircle2 className="h-4 w-4 text-emerald-600 dark:text-emerald-300" />
                  Saved locally in DEMO MODE — no real message was sent.
                </p>
              </Alert>
            ) : null}

            <div className="space-y-1.5">
              <Label htmlFor="pm-recipient">Fictional Faculty Recipient</Label>
              <Select
                id="pm-recipient"
                value={recipientLabel}
                onChange={(event) => setRecipientLabel(event.target.value)}
              >
                <option value={data.studentProfile.advisorLabel}>
                  {data.studentProfile.advisorLabel} (Advisor)
                </option>
                {data.subjects.map((sub) => (
                  <option key={sub.id} value={`${sub.facultyLabel} (${sub.code})`}>
                    {sub.facultyLabel} · {sub.code}
                  </option>
                ))}
              </Select>
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="pm-subject">Subject</Label>
              <Input
                id="pm-subject"
                placeholder="e.g., Question about S4 sample schedule"
                value={subject}
                onChange={(event) => setSubject(event.target.value)}
              />
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="pm-body">Message (Fictional Only)</Label>
              <Textarea
                id="pm-body"
                placeholder="Write a sample message (do not include real personal info)..."
                value={body}
                onChange={(event) => setBody(event.target.value)}
              />
            </div>

            <Button type="submit" variant="secondary">
              <Send className="h-4 w-4" />
              Log Demo Message
            </Button>
          </form>
        </SectionCard>

        <SectionCard
          title={`Sent Demo Log (${data.parentMessages.length})`}
          className="lg:col-span-7"
        >
          <div className="space-y-3">
            {data.parentMessages.map((msg) => (
              <div
                key={msg.id}
                className="rounded-xl border border-border bg-background/60 p-4 space-y-1.5"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="flex items-center gap-1.5 text-sm font-semibold text-foreground">
                    <MessageSquare className="h-4 w-4 text-secondary" />
                    {msg.subject}
                  </span>
                  <Badge variant="gold">Demo Logged</Badge>
                </div>
                <p className="text-xs font-medium text-secondary">
                  To: {msg.recipientLabel} · {msg.sentAt}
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
