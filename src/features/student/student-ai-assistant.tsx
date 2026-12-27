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

const SAMPLE_PROMPTS = [
  "Summarize my attendance",
  "How many assignments are pending?",
  "Upcoming demo exams & results",
];

export function StudentAiAssistantView() {
  return (
    <RouteGuard route="/student/ai-assistant" routeTitle="AI Assistant (Demo)" allowedRoles={["student"]}>
      <StudentAiAssistantContent />
    </RouteGuard>
  );
}

function StudentAiAssistantContent() {
  const { data, sendAssistantPrompt } = usePortalData();
  const [input, setInput] = React.useState("");

  const handleSend = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!input.trim()) return;
    sendAssistantPrompt(input);
    setInput("");
  };

  return (
    <div className="flex flex-col gap-6">
      <DemoModeBanner />

      <PageHeader
        eyebrow="Sample / Demo Replies Only"
        title="AI Assistant (Demo)"
        description="Interactive canned demo assistant reading the shared fictional dataset. No live AI model, PDF retrieval, or RAG is connected."
      />

      <Alert variant="warning" title="Not Connected to Live AI or RAG">
        Responses below are deterministic sample templates generated in the browser from
        the fictional Milestone 4 demo store. Production AI APIs and live RAG belong to a
        later phase.
      </Alert>

      <SectionCard
        title="Sample Chat Workspace"
        description="Pick a suggested prompt or type your own question below."
      >
        <div className="mb-4 flex flex-wrap gap-2">
          {SAMPLE_PROMPTS.map((prompt) => (
            <Button
              key={prompt}
              size="sm"
              variant="outline"
              onClick={() => sendAssistantPrompt(prompt)}
            >
              <Sparkles className="h-3.5 w-3.5 text-accent" />
              {prompt}
            </Button>
          ))}
        </div>

        <div
          className="mb-4 flex max-h-[380px] flex-col gap-3 overflow-y-auto rounded-xl border border-border bg-background/60 p-4"
          aria-live="polite"
        >
          {data.assistantMessages.map((msg) => (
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
                {msg.sender === "assistant" ? "Demo Assistant" : "Demo Student"} · {msg.timestamp}
              </p>
              <p className="leading-relaxed">{msg.text}</p>
            </div>
          ))}
        </div>

        <form onSubmit={handleSend} className="flex gap-2">
          <Input
            aria-label="Ask demo assistant"
            placeholder="Ask about attendance, pending assignments, or exams..."
            value={input}
            onChange={(event) => setInput(event.target.value)}
          />
          <Button type="submit" variant="secondary">
            <Send className="h-4 w-4" />
            Send
          </Button>
        </form>
      </SectionCard>
    </div>
  );
}
