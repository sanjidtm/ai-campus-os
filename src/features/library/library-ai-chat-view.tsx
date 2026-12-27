"use client";

import * as React from "react";
import Link from "next/link";
import { ArrowRight, Bot, FileText, RotateCcw, Send, Sparkles } from "lucide-react";
import { Alert } from "@/components/ui/alert";
import { Badge } from "@/components/ui/badge";
import { Button, buttonClasses } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { DemoModeBanner } from "@/components/shared/demo-mode-banner";
import { PageHeader } from "@/components/shared/page-header";
import { SectionCard } from "@/components/shared/section-card";
import { SUGGESTED_LIBRARY_QUESTIONS } from "@/data/library-demo-data";
import { RouteGuard } from "@/features/auth/route-guard";
import { useLibraryData } from "@/features/library/library-data-provider";
import { useLocale } from "@/i18n/use-locale";

const LIBRARY_ROLES = ["student", "faculty", "admin"] as const;

export function LibraryAiChatView() {
  return (
    <RouteGuard route="/library/ai-chat" routeTitle="Sample AI Library Chat" allowedRoles={LIBRARY_ROLES}>
      <LibraryAiChatContent />
    </RouteGuard>
  );
}

function LibraryAiChatContent() {
  const { t } = useLocale();
  const { state, askSampleLibraryChat, resetLibraryData } = useLibraryData();
  const [question, setQuestion] = React.useState("");

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!question.trim()) return;
    askSampleLibraryChat(question);
    setQuestion("");
  };

  return (
    <div className="flex flex-col gap-6">
      <DemoModeBanner />

      <PageHeader
        eyebrow={t("library.chatEyebrow")}
        title={t("library.chatTitle")}
        description={t("library.chatDesc")}
        actions={
          <Button variant="outline" size="sm" onClick={resetLibraryData}>
            <RotateCcw className="h-3.5 w-3.5" /> {t("library.resetBtn")}
          </Button>
        }
      />

      <Alert variant="warning" title={t("library.chatAlertTitle")}>
        {t("library.chatAlertBody")}
      </Alert>

      <SectionCard
        title={t("library.chatCardTitle")}
        description={t("library.chatCardDesc")}
      >
        <div className="mb-4 flex flex-wrap gap-2">
          {SUGGESTED_LIBRARY_QUESTIONS.map((prompt) => (
            <Button
              key={prompt}
              size="sm"
              variant="outline"
              className="h-auto py-1.5 text-left whitespace-normal"
              onClick={() => askSampleLibraryChat(prompt)}
            >
              <Sparkles className="h-3.5 w-3.5 shrink-0 text-accent" />
              <span>{prompt}</span>
            </Button>
          ))}
        </div>

        <div
          className="mb-4 flex max-h-[420px] flex-col gap-3 overflow-y-auto rounded-xl border border-border bg-background/60 p-3 sm:p-4"
          aria-live="polite"
        >
          {state.chatMessages.map((msg) => (
            <div
              key={msg.id}
              className={
                msg.sender === "user"
                  ? "ml-auto max-w-[92%] sm:max-w-[88%] rounded-2xl rounded-tr-sm bg-primary px-4 py-3 text-sm text-white break-words"
                  : "mr-auto max-w-[92%] sm:max-w-[88%] rounded-2xl rounded-tl-sm border border-border bg-surface px-4 py-3 text-sm text-foreground space-y-2.5 break-words"
              }
            >
              <p className="flex flex-wrap items-center gap-1.5 text-[10px] font-semibold uppercase tracking-wide opacity-75">
                {msg.sender === "assistant" ? <Bot className="h-3.5 w-3.5 shrink-0 text-secondary" /> : null}
                {msg.sender === "assistant" ? t("library.chatBotLabel") : t("library.chatYouLabel")} · {msg.timestamp}
              </p>
              <p className="leading-relaxed">{msg.text}</p>

              {msg.citations.length > 0 ? (
                <div className="border-t border-border pt-2.5 space-y-1.5">
                  <p className="text-[11px] font-semibold uppercase tracking-wide text-muted-foreground">
                    {t("library.chatCitationLabel")}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {msg.citations.map((cit) => (
                      <Link
                        key={`${cit.resourceId}-${cit.pageNumber}`}
                        href={`/library/pdf-viewer?id=${cit.resourceId}&page=${cit.pageNumber}`}
                        className={buttonClasses({
                          variant: "secondary",
                          size: "sm",
                          className: "h-auto max-w-full py-1.5 text-xs whitespace-normal text-left",
                        })}
                      >
                        <FileText className="h-3.5 w-3.5 shrink-0" />
                        <span className="break-words">
                          {cit.resourceTitle} — p.{cit.pageNumber} ({cit.sectionHeading})
                        </span>
                        <ArrowRight className="h-3.5 w-3.5 shrink-0" />
                      </Link>
                    ))}
                  </div>
                </div>
              ) : msg.sender === "assistant" && !msg.matched ? (
                <Badge variant="gold">{t("library.chatNoMatch")}</Badge>
              ) : null}
            </div>
          ))}
        </div>

        <form onSubmit={handleSubmit} className="flex flex-col gap-2 sm:flex-row">
          <Input
            aria-label={t("library.chatInputAria")}
            placeholder={t("library.chatPlaceholder")}
            value={question}
            onChange={(e) => setQuestion(e.target.value)}
          />
          <Button type="submit" variant="secondary" className="shrink-0">
            <Send className="h-4 w-4" /> {t("library.chatAskBtn")}
          </Button>
        </form>
      </SectionCard>
    </div>
  );
}
