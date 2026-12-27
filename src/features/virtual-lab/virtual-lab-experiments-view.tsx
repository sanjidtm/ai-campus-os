"use client";

import * as React from "react";
import Link from "next/link";
import { Lock, Play, Search } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button, buttonClasses } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Select } from "@/components/ui/select";
import { DemoModeBanner } from "@/components/shared/demo-mode-banner";
import { EmptyState } from "@/components/shared/empty-state";
import { PageHeader } from "@/components/shared/page-header";
import { RouteGuard } from "@/features/auth/route-guard";
import { useVirtualLab } from "@/features/virtual-lab/virtual-lab-provider";

const LAB_ROLES = ["student", "faculty", "admin"] as const;

export function VirtualLabExperimentsView() {
  return (
    <RouteGuard route="/virtual-lab/experiments" routeTitle="Experiment Catalogue" allowedRoles={LAB_ROLES}>
      <VirtualLabExperimentsContent />
    </RouteGuard>
  );
}

function VirtualLabExperimentsContent() {
  const { experiments } = useVirtualLab();
  const [query, setQuery] = React.useState("");
  const [subject, setSubject] = React.useState("all");
  const [semester, setSemester] = React.useState("all");
  const [difficulty, setDifficulty] = React.useState("all");
  const [status, setStatus] = React.useState("all");

  const subjects = React.useMemo(() => Array.from(new Set(experiments.map((e) => e.subjectCode))), [experiments]);
  const semesters = React.useMemo(() => Array.from(new Set(experiments.map((e) => e.semesterLabel))), [experiments]);

  const filtered = React.useMemo(() => {
    const q = query.trim().toLowerCase();
    return experiments.filter((exp) => {
      if (subject !== "all" && exp.subjectCode !== subject) return false;
      if (semester !== "all" && exp.semesterLabel !== semester) return false;
      if (difficulty !== "all" && exp.difficulty !== difficulty) return false;
      if (status !== "all" && exp.availability !== status) return false;
      return (
        !q ||
        exp.title.toLowerCase().includes(q) ||
        exp.summary.toLowerCase().includes(q) ||
        exp.category.toLowerCase().includes(q) ||
        exp.subjectCode.toLowerCase().includes(q)
      );
    });
  }, [difficulty, experiments, query, semester, status, subject]);

  const reset = () => {
    setQuery(""); setSubject("all"); setSemester("all"); setDifficulty("all"); setStatus("all");
  };

  return (
    <div className="flex flex-col gap-6">
      <DemoModeBanner />
      <PageHeader
        eyebrow="Configurable Pilot Templates"
        title="Experiment Catalogue"
        description="Only Ohm's Law includes a working simulator in Phase 1. All other entries are honestly labelled preview/instructions only."
      />

      <div className="grid gap-3 rounded-xl border border-border bg-surface p-4 sm:grid-cols-2 lg:grid-cols-6">
        <div className="relative lg:col-span-2">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input type="search" aria-label="Search experiments" placeholder="Search title, category..." value={query} onChange={(e) => setQuery(e.target.value)} className="pl-9" />
        </div>
        <Select aria-label="Filter by subject" value={subject} onChange={(e) => setSubject(e.target.value)}>
          <option value="all">All Subjects</option>
          {subjects.map((s) => <option key={s} value={s}>{s}</option>)}
        </Select>
        <Select aria-label="Filter by semester" value={semester} onChange={(e) => setSemester(e.target.value)}>
          <option value="all">All Semesters</option>
          {semesters.map((s) => <option key={s} value={s}>{s}</option>)}
        </Select>
        <Select aria-label="Filter by difficulty" value={difficulty} onChange={(e) => setDifficulty(e.target.value)}>
          <option value="all">All Levels</option>
          <option value="beginner">Beginner</option>
          <option value="intermediate">Intermediate</option>
          <option value="advanced">Advanced</option>
        </Select>
        <Select aria-label="Filter by status" value={status} onChange={(e) => setStatus(e.target.value)}>
          <option value="all">All Statuses</option>
          <option value="simulator_ready">Live Simulator</option>
          <option value="instructions_only">Preview Only</option>
        </Select>
      </div>

      {filtered.length === 0 ? (
        <EmptyState
          icon={<Search className="h-5 w-5" />}
          title="No matching experiments"
          description="Clear search or reset catalogue filters."
          action={<Button variant="outline" size="sm" onClick={reset}>Reset Filters</Button>}
        />
      ) : (
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((exp) => {
            const isLive = exp.availability === "simulator_ready" && exp.simulatorRoute;
            return (
              <Card key={exp.id} className="flex flex-col justify-between">
                <CardHeader>
                  <div className="flex flex-wrap items-center justify-between gap-1.5">
                    <span className="font-mono text-xs text-secondary">{exp.subjectCode}</span>
                    <div className="flex gap-1">
                      <Badge variant="outline" className="capitalize text-[10px]">{exp.difficulty}</Badge>
                      <Badge variant={isLive ? "success" : "gold"} className="text-[10px]">
                        {isLive ? "Working Sim" : "Preview Only"}
                      </Badge>
                    </div>
                  </div>
                  <CardTitle className="mt-2 text-base">{exp.title}</CardTitle>
                  <CardDescription className="text-xs">
                    {exp.category} · {exp.semesterLabel}
                    {exp.sourceOrigin === "admin_metadata" ? " · Admin Synced" : ""}
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-3">
                  <p className="text-xs text-muted-foreground leading-relaxed">{exp.summary}</p>
                  <div className="flex flex-wrap gap-2">
                    <Link href={`/virtual-lab/experiment/${exp.id}`} className={buttonClasses({ variant: "outline", size: "sm" })}>
                      Instructions
                    </Link>
                    {isLive ? (
                      <Link href={exp.simulatorRoute!} className={buttonClasses({ variant: "secondary", size: "sm" })}>
                        <Play className="h-3.5 w-3.5" /> Launch Sim
                      </Link>
                    ) : (
                      <Button size="sm" variant="ghost" disabled title="Simulator not available in Phase 1">
                        <Lock className="h-3.5 w-3.5" /> Preview Only
                      </Button>
                    )}
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
      )}
    </div>
  );
}
