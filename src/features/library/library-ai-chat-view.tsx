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

const LIBRARY_ROLES = ["student", "faculty", "admin"] as const;

export function LibraryAiChatView() {
  return (
    <RouteGuard route="/library/ai-chat" routeTitle="Sample AI Library Chat" allowedRoles={LIBRARY_ROLES}>
      <LibraryAiChatContent />
    </RouteGuard>
  );
}

function LibraryAiChatContent() {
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
        eyebrow="Canned / Demo Keyword Matching Only"
        title="Sample AI Library Chat"
        description="Deterministic sample Q&A matching keywords across original Milestone 6 sample pages with clickable citations."
        actions={
          <Button variant="outline" size="sm" onClick={resetLibraryData}>
            <RotateCcw className="h-3.5 w-3.5" /> Reset Library Demo
          </Button>
        }
      />

      <Alert variant="warning" title="NOT Live AI, RAG, or Vector Search">
        This prototype does <strong>not</strong> connect to any LLM, live PDF retrieval,
        embedding index, or RAG pipeline. Clickable citations link to the original
        browser sample pages inside <code>/library/pdf-viewer</code>.
      </Alert>

      <SectionCard
        title="Ask the Sample Library"
        description="Select a suggested question or test an unknown topic to verify honest fallback handling."
      >
        <div className="mb-4 flex flex-wrap gap-2">
          {SUGGESTED_LIBRARY_QUESTIONS.map((prompt) => (
            <Button
              key={prompt}
              size="sm"
              variant="outline"
              onClick={() => askSampleLibraryChat(prompt)}
            >
              <Sparkles className="h-3.5 w-3.5 text-accent" />
              {prompt}
            </Button>
          ))}
        </div>

        <div
          className="mb-4 flex max-h-[420px] flex-col gap-3 overflow-y-auto rounded-xl border border-border bg-background/60 p-4"
          aria-live="polite"
        >
          {state.chatMessages.map((msg) => (
            <div
              key={msg.id}
              className={
                msg.sender === "user"
                  ? "ml-auto max-w-[88%] rounded-2xl rounded-tr-sm bg-primary px-4 py-3 text-sm text-white"
                  : "mr-auto max-w-[88%] rounded-2xl rounded-tl-sm border border-border bg-surface px-4 py-3 text-sm text-foreground space-y-2.5"
              }
            >
              <p className="flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-wide opacity-75">
                {msg.sender === "assistant" ? <Bot className="h-3.5 w-3.5 text-secondary" /> : null}
                {msg.sender === "assistant" ? "Sample Library Bot (Demo)" : "You"} · {msg.timestamp}
              </p>
              <p className="leading-relaxed">{msg.text}</p>

              {msg.citations.length > 0 ? (
                <div className="border-t border-border pt-2.5 space-y-1.5">
                  <p className="text-[11px] font-semibold uppercase tracking-wide text-muted-foreground">
                    Sample Citation
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {msg.citations.map((cit) => (
                      <Link
                        key={`${cit.resourceId}-${cit.pageNumber}`}
                        href={`/library/pdf-viewer?id=${cit.resourceId}&page=${cit.pageNumber}`}
                        className={buttonClasses({ variant: "secondary", size: "sm", className: "h-auto py-1.5 text-xs whitespace-normal text-left" })}
                      >
                        <FileText className="h-3.5 w-3.5 shrink-0" />
                        <span>
                          {cit.resourceTitle} — p.{cit.pageNumber} ({cit.sectionHeading})
                        </span>
                        <ArrowRight className="h-3.5 w-3.5 shrink-0" />
                      </Link>
                    ))}
                  </div>
                </div>
              ) : msg.sender === "assistant" && !msg.matched ? (
                <Badge variant="gold">No Sample Match</Badge>
              ) : null}
            </div>
          ))}
        </div>

        <form onSubmit={handleSubmit} className="flex gap-2">
          <Input
            aria-label="Ask sample library question"
            placeholder="Ask a question (e.g., What is Thevenin equivalent?)..."
            value={question}
            onChange={(e) => setQuestion(e.target.value)}
          />
          <Button type="submit" variant="secondary">
            <Send className="h-4 w-4" /> Ask
          </Button>
        </form>
      </SectionCard>
    </div>
  );
}
