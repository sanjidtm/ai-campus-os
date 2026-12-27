"use client";

import * as React from "react";
import { Building2, CheckCircle2, Mail, MapPin, Send, ShieldAlert } from "lucide-react";
import { Alert } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { PageHeader } from "@/components/shared/page-header";
import { INSTITUTION_CONFIG } from "@/config/institution";
import { useLocale } from "@/i18n/use-locale";

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

interface EnquiryErrors {
  name?: string;
  email?: string;
  topic?: string;
  message?: string;
}

export function ContactView() {
  const { t } = useLocale();
  const [name, setName] = React.useState("");
  const [email, setEmail] = React.useState("");
  const [topic, setTopic] = React.useState("pilot");
  const [message, setMessage] = React.useState("");
  const [errors, setErrors] = React.useState<EnquiryErrors>({});
  const [submittedRef, setSubmittedRef] = React.useState<string | null>(null);

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSubmittedRef(null);

    const nextErrors: EnquiryErrors = {};
    if (name.trim().length < 2) {
      nextErrors.name = "Please enter a sample name (at least 2 characters).";
    }
    if (!email.trim()) {
      nextErrors.email = "Please enter a sample email address.";
    } else if (!EMAIL_PATTERN.test(email.trim())) {
      nextErrors.email = "Please enter a valid email address format.";
    }
    if (!topic) {
      nextErrors.topic = "Please select an enquiry topic.";
    }
    if (message.trim().length < 15) {
      nextErrors.message = "Please enter a message of at least 15 characters.";
    }

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    // Do NOT send or store real personal data in localStorage or any network call.
    setSubmittedRef(`DEMO-ENQ-${String(message.trim().length).padStart(3, "0")}`);
    setName("");
    setEmail("");
    setTopic("pilot");
    setMessage("");
  };

  return (
    <div className="mx-auto flex w-full max-w-7xl flex-col gap-8 px-4 py-10 sm:px-6 lg:px-8">
      <PageHeader
        eyebrow="Demo Contact · No Data Stored"
        title={t("contact.title")}
        description={t("contact.subtitle")}
      />

      <Alert variant="warning" title="Phase 1 Demo Enquiry Notice">
        Do not enter real personal, confidential, or sensitive details. Submitting this
        form validates fields in the browser only — <strong>no enquiry is sent, emailed,
        or stored</strong>.
      </Alert>

      <div className="grid gap-6 lg:grid-cols-12">
        <Card className="lg:col-span-5">
          <CardHeader>
            <CardTitle>Campus Placeholder Details</CardTitle>
            <CardDescription>
              Official address, phone numbers, and verified emails will be supplied in Phase 2.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4 text-sm">
            <div className="flex items-start gap-3 rounded-lg border border-border bg-background/60 p-3.5">
              <Building2 className="mt-0.5 h-4 w-4 shrink-0 text-primary dark:text-sky-200" />
              <div>
                <p className="font-semibold text-foreground">
                  {INSTITUTION_CONFIG.name}
                </p>
                <p className="text-xs text-muted-foreground">
                  {INSTITUTION_CONFIG.university}
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3 rounded-lg border border-border bg-background/60 p-3.5">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-secondary" />
              <div>
                <p className="font-semibold text-foreground">Campus Address (Placeholder)</p>
                <p className="text-xs text-muted-foreground">
                  To be configured with verified institutional address in Phase 2.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3 rounded-lg border border-border bg-background/60 p-3.5">
              <Mail className="mt-0.5 h-4 w-4 shrink-0 text-secondary" />
              <div>
                <p className="font-semibold text-foreground">Demo Reference Address</p>
                <p className="font-mono text-xs text-secondary">demo-enquiry@demo.edu</p>
                <p className="text-xs text-muted-foreground mt-0.5">
                  Non-operational placeholder only.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-2.5 rounded-lg border border-accent/40 bg-accent/15 p-3 text-xs text-muted-foreground">
              <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0 text-[#9A6F14] dark:text-[#F4D285]" />
              <p>
                No official phone numbers or staff email addresses are invented in Phase 1.
              </p>
            </div>
          </CardContent>
        </Card>

        <Card className="lg:col-span-7">
          <CardHeader>
            <CardTitle>Send a Demo Enquiry</CardTitle>
            <CardDescription>
              Tests client-side validation and confirmation UI without submitting any data.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} noValidate className="space-y-4">
              {submittedRef ? (
                <Alert variant="success" title="Demo Enquiry Validated (Not Sent)">
                  <div className="space-y-1">
                    <p className="flex items-center gap-1.5 font-medium text-foreground">
                      <CheckCircle2 className="h-4 w-4 text-emerald-600 dark:text-emerald-300" />
                      Thank you — your form passed demo validation.
                    </p>
                    <p>
                      No real enquiry was submitted or saved. Inputs were cleared
                      immediately (preview reference:{" "}
                      <span className="font-mono font-semibold">{submittedRef}</span>).
                    </p>
                  </div>
                </Alert>
              ) : null}

              <div className="grid gap-4 sm:grid-cols-2">
                <div className="space-y-1.5">
                  <Label htmlFor="contact-name">Your Name (Use Fictional)</Label>
                  <Input
                    id="contact-name"
                    placeholder="Demo Visitor"
                    value={name}
                    hasError={Boolean(errors.name)}
                    aria-describedby={errors.name ? "contact-name-error" : undefined}
                    onChange={(event) => {
                      setName(event.target.value);
                      if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
                    }}
                  />
                  {errors.name ? (
                    <p id="contact-name-error" role="alert" className="text-xs font-medium text-danger">
                      {errors.name}
                    </p>
                  ) : null}
                </div>

                <div className="space-y-1.5">
                  <Label htmlFor="contact-email">Sample Email</Label>
                  <Input
                    id="contact-email"
                    type="email"
                    placeholder="visitor@demo.edu"
                    value={email}
                    hasError={Boolean(errors.email)}
                    aria-describedby={errors.email ? "contact-email-error" : undefined}
                    onChange={(event) => {
                      setEmail(event.target.value);
                      if (errors.email) setErrors((prev) => ({ ...prev, email: undefined }));
                    }}
                  />
                  {errors.email ? (
                    <p id="contact-email-error" role="alert" className="text-xs font-medium text-danger">
                      {errors.email}
                    </p>
                  ) : null}
                </div>
              </div>

              <div className="space-y-1.5">
                <Label htmlFor="contact-topic">Enquiry Topic</Label>
                <Select
                  id="contact-topic"
                  value={topic}
                  hasError={Boolean(errors.topic)}
                  onChange={(event) => {
                    setTopic(event.target.value);
                    if (errors.topic) setErrors((prev) => ({ ...prev, topic: undefined }));
                  }}
                >
                  <option value="pilot">Pilot Department Overview (Demo)</option>
                  <option value="academics">Academics Template Feedback</option>
                  <option value="portal">Role Portals & Demo Auth</option>
                  <option value="general">General Prototype Feedback</option>
                </Select>
                {errors.topic ? (
                  <p role="alert" className="text-xs font-medium text-danger">
                    {errors.topic}
                  </p>
                ) : null}
              </div>

              <div className="space-y-1.5">
                <Label htmlFor="contact-message">Demo Message</Label>
                <Textarea
                  id="contact-message"
                  rows={4}
                  placeholder="Write a sample enquiry message (at least 15 characters, no real personal data)..."
                  value={message}
                  hasError={Boolean(errors.message)}
                  aria-describedby={errors.message ? "contact-message-error" : undefined}
                  onChange={(event) => {
                    setMessage(event.target.value);
                    if (errors.message) {
                      setErrors((prev) => ({ ...prev, message: undefined }));
                    }
                  }}
                />
                {errors.message ? (
                  <p id="contact-message-error" role="alert" className="text-xs font-medium text-danger">
                    {errors.message}
                  </p>
                ) : null}
              </div>

              <Button type="submit" variant="default">
                <Send className="h-4 w-4" />
                Validate Demo Enquiry
              </Button>
            </form>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
