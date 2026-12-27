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
  const { t, tf } = useLocale();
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
      nextErrors.name = t("contactPage.errName");
    }
    if (!email.trim()) {
      nextErrors.email = t("contactPage.errEmailRequired");
    } else if (!EMAIL_PATTERN.test(email.trim())) {
      nextErrors.email = t("contactPage.errEmailInvalid");
    }
    if (!topic) {
      nextErrors.topic = t("contactPage.errTopic");
    }
    if (message.trim().length < 15) {
      nextErrors.message = t("contactPage.errMessage");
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
        eyebrow={t("contactPage.eyebrow")}
        title={t("contact.title")}
        description={t("contact.subtitle")}
      />

      <Alert variant="warning" title={t("contactPage.noticeTitle")}>
        {t("contactPage.noticeBody")}
      </Alert>

      <div className="grid gap-6 lg:grid-cols-12">
        <Card className="lg:col-span-5">
          <CardHeader>
            <CardTitle>{t("contactPage.detailsTitle")}</CardTitle>
            <CardDescription>{t("contactPage.detailsDesc")}</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4 text-sm">
            <div className="flex items-start gap-3 rounded-lg border border-border bg-background/60 p-3.5">
              <Building2 className="mt-0.5 h-4 w-4 shrink-0 text-primary dark:text-sky-200" />
              <div className="min-w-0">
                <p className="font-semibold text-foreground">{INSTITUTION_CONFIG.name}</p>
                <p className="text-xs text-muted-foreground">{INSTITUTION_CONFIG.university}</p>
              </div>
            </div>

            <div className="flex items-start gap-3 rounded-lg border border-border bg-background/60 p-3.5">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-secondary" />
              <div className="min-w-0">
                <p className="font-semibold text-foreground">{t("contactPage.addressLabel")}</p>
                <p className="text-xs text-muted-foreground">{t("contactPage.addressPlaceholder")}</p>
              </div>
            </div>

            <div className="flex items-start gap-3 rounded-lg border border-border bg-background/60 p-3.5">
              <Mail className="mt-0.5 h-4 w-4 shrink-0 text-secondary" />
              <div className="min-w-0">
                <p className="font-semibold text-foreground">{t("contactPage.emailRefLabel")}</p>
                <p className="font-mono text-xs text-secondary break-all">demo-enquiry@demo.edu</p>
                <p className="text-xs text-muted-foreground mt-0.5">{t("contactPage.emailRefNote")}</p>
              </div>
            </div>

            <div className="flex items-start gap-2.5 rounded-lg border border-accent/40 bg-accent/15 p-3 text-xs text-muted-foreground">
              <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0 text-[#9A6F14] dark:text-[#F4D285]" />
              <p>{t("contactPage.noPhonesNote")}</p>
            </div>
          </CardContent>
        </Card>

        <Card className="lg:col-span-7">
          <CardHeader>
            <CardTitle>{t("contactPage.formTitle")}</CardTitle>
            <CardDescription>{t("contactPage.formDesc")}</CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} noValidate className="space-y-4">
              {submittedRef ? (
                <Alert variant="success" title={t("contactPage.successTitle")}>
                  <div className="space-y-1">
                    <p className="flex items-center gap-1.5 font-medium text-foreground">
                      <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600 dark:text-emerald-300" />
                      {t("contactPage.successHeading")}
                    </p>
                    <p>{tf("contactPage.successBody", { ref: submittedRef })}</p>
                  </div>
                </Alert>
              ) : null}

              <div className="grid gap-4 sm:grid-cols-2">
                <div className="space-y-1.5">
                  <Label htmlFor="contact-name">{t("contactPage.nameLabel")}</Label>
                  <Input
                    id="contact-name"
                    placeholder={t("contactPage.namePlaceholder")}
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
                  <Label htmlFor="contact-email">{t("contactPage.emailLabel")}</Label>
                  <Input
                    id="contact-email"
                    type="email"
                    placeholder={t("contactPage.emailPlaceholder")}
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
                <Label htmlFor="contact-topic">{t("contactPage.topicLabel")}</Label>
                <Select
                  id="contact-topic"
                  value={topic}
                  hasError={Boolean(errors.topic)}
                  onChange={(event) => {
                    setTopic(event.target.value);
                    if (errors.topic) setErrors((prev) => ({ ...prev, topic: undefined }));
                  }}
                >
                  <option value="pilot">{t("contactPage.topicPilot")}</option>
                  <option value="academics">{t("contactPage.topicAcademics")}</option>
                  <option value="portal">{t("contactPage.topicPortal")}</option>
                  <option value="general">{t("contactPage.topicGeneral")}</option>
                </Select>
                {errors.topic ? (
                  <p role="alert" className="text-xs font-medium text-danger">
                    {errors.topic}
                  </p>
                ) : null}
              </div>

              <div className="space-y-1.5">
                <Label htmlFor="contact-message">{t("contactPage.messageLabel")}</Label>
                <Textarea
                  id="contact-message"
                  rows={4}
                  placeholder={t("contactPage.messagePlaceholder")}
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
                {t("contactPage.submitBtn")}
              </Button>
            </form>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
