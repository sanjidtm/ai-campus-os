"use client";

import * as React from "react";
import { Bot, Send, Sparkles } from "lucide-react";
import { Alert } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { DemoModeBanner } from "@/components/shared/demo-mode-banner";
import { PageHeader } from "@/components/shared/page-header";
import { SectionCard } from "@/components/shared/section-card";
import { RouteGuard } from "@/features/auth/route-guard";
import { usePortalData } from "@/features/portal/portal-data-provider";

const PROMPTS = [
  "List my assigned classes",
  "Check student attendance status",
  "Assignments awaiting grading",
];

export function FacultyAiAssistantView() {
  return (
    <RouteGuard route="/faculty/ai-assistant" routeTitle="AI Teaching Assistant (Demo)" allowedRoles={["faculty"]}>
      <FacultyAiAssistantContent />
    </RouteGuard>
  );
}

function FacultyAiAssistantContent() {
  const { data, sendFacultyAssistantPrompt } = usePortalData();
  const [input, setInput] = React.useState("");

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!input.trim()) return;
    sendFacultyAssistantPrompt(input);
    setInput("");
  };

  return (
    <div className="flex flex-col gap-6">
      <DemoModeBanner />
      <PageHeader
        eyebrow="Sample / Demo Replies Only"
        title="AI Teaching Assistant (Demo)"
        description="Deterministic canned teaching assistant reading live assigned class counts. No live AI model or RAG connected."
      />
      <Alert variant="warning" title="Not Connected to Live AI or RAG">
        Replies below are local prototype templates only — never live LLM generation.
      </Alert>
      <SectionCard title="Sample Teaching Chat">
        <div className="mb-4 flex flex-wrap gap-2">
          {PROMPTS.map((prompt) => (
            <Button key={prompt} size="sm" variant="outline" onClick={() => sendFacultyAssistantPrompt(prompt)}>
              <Sparkles className="h-3.5 w-3.5 text-accent" /> {prompt}
            </Button>
          ))}
        </div>
        <div className="mb-4 flex max-h-[360px] flex-col gap-3 overflow-y-auto rounded-xl border border-border bg-background/60 p-4">
          {data.facultyAssistantMessages.map((msg) => (
            <div
              key={msg.id}
              className={
                msg.sender === "user"
                  ? "ml-auto max-w-[85%] rounded-2xl rounded-tr-sm bg-primary px-4 py-2.5 text-sm text-white"
                  : "mr-auto max-w-[85%] rounded-2xl rounded-tl-sm border border-border bg-surface px-4 py-2.5 text-sm text-foreground"
              }
            >
              <p className="mb-1 flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-wide opacity-75">
                {msg.sender === "assistant" ? <Bot className="h-3 w-3 text-secondary" /> : null}
                {msg.sender === "assistant" ? "Teaching Demo Assistant" : "Demo Faculty"} · {msg.timestamp}
              </p>
              <p className="leading-relaxed">{msg.text}</p>
            </div>
          ))}
        </div>
        <form onSubmit={handleSubmit} className="flex gap-2">
          <Input placeholder="Ask about classes, attendance, or grading..." value={input} onChange={(e) => setInput(e.target.value)} />
          <Button type="submit" variant="secondary">
            <Send className="h-4 w-4" /> Send
          </Button>
        </form>
      </SectionCard>
    </div>
  );
}
