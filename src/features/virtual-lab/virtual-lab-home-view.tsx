"use client";

import Link from "next/link";
import { ArrowRight, Award, ClipboardList, FileText, FlaskConical, Play, RotateCcw } from "lucide-react";
import { Alert } from "@/components/ui/alert";
import { Badge } from "@/components/ui/badge";
import { Button, buttonClasses } from "@/components/ui/button";
import { DemoModeBanner } from "@/components/shared/demo-mode-banner";
import { PageHeader } from "@/components/shared/page-header";
import { SectionCard } from "@/components/shared/section-card";
import { StatCard } from "@/components/shared/stat-card";
import { RouteGuard } from "@/features/auth/route-guard";
import { useVirtualLab } from "@/features/virtual-lab/virtual-lab-provider";

const LAB_ROLES = ["student", "faculty", "admin"] as const;

export function VirtualLabHomeView() {
  return (
    <RouteGuard route="/virtual-lab" routeTitle="AI Virtual Lab" allowedRoles={LAB_ROLES}>
      <VirtualLabHomeContent />
    </RouteGuard>
  );
}

function VirtualLabHomeContent() {
  const { experiments, state, progressPercent, resetVirtualLabData } = useVirtualLab();

  return (
    <div className="flex flex-col gap-6">
      <DemoModeBanner />
      <PageHeader
        eyebrow="Milestone 7 · AI Virtual Lab (Demo)"
        title="AI Virtual Lab"
        description="Configurable Electrical Department pilot experiments featuring a genuinely calculated Ohm's Law simulator (I = V / R), observation CSV export, and demo lab reports."
        actions={
          <>
            <Link href="/virtual-lab/simulator/ohms-law" className={buttonClasses({ variant: "secondary", size: "sm" })}>
              <Play className="h-4 w-4" /> Launch Ohm&apos;s Law Sim
            </Link>
            <Button variant="outline" size="sm" onClick={resetVirtualLabData}>
              <RotateCcw className="h-3.5 w-3.5" /> Reset Lab Demo
            </Button>
          </>
        }
      />
      <Alert variant="warning" title="Educational Prototype Only">
        This simulator is strictly an educational browser model — <strong>not</strong> certified laboratory equipment and <strong>not</strong> a substitute for supervised physical lab safety procedures.
      </Alert>

      <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard label="Experiment Templates" value={String(experiments.length)} caption="1 live simulator + preview templates" icon={<FlaskConical className="h-5 w-5" />} tone="navy" />
        <StatCard label="Observations Logged" value={String(state.observations.length)} caption="Persisted locally in demo state" icon={<ClipboardList className="h-5 w-5" />} tone="teal" />
        <StatCard label="Reports Generated" value={String(state.reportGeneratedCount)} caption={state.lastReportAt ? `Last: ${state.lastReportAt}` : "None yet"} icon={<FileText className="h-5 w-5" />} tone="gold" />
        <StatCard label="Derived Progress" value={`${progressPercent}%`} caption="Calculated from real actions" icon={<Award className="h-5 w-5" />} tone="teal" />
      </section>

      <div className="grid gap-6 lg:grid-cols-2">
        <SectionCard title="Featured Live Simulator" action={<Badge variant="success">Live Formula</Badge>}>
          <p className="text-sm text-muted-foreground leading-relaxed mb-4">
            Run interactive voltage (0–24 V) and resistance (1–1000 Ω) calculations using <code>I = V / R</code> and <code>P = V × I</code> with live meters, SVG circuit schematic, V–I curve, and zero-resistance validation.
          </p>
          <div className="flex flex-wrap gap-2">
            <Link href="/virtual-lab/simulator/ohms-law" className={buttonClasses({ variant: "default" })}>
              Open Ohm&apos;s Law Simulator <ArrowRight className="h-4 w-4" />
            </Link>
            <Link href="/virtual-lab/experiment/exp-ohms-law" className={buttonClasses({ variant: "outline" })}>
              Read Instructions
            </Link>
          </div>
        </SectionCard>

        <SectionCard title="Lab Workflow Shortcuts">
          <div className="grid gap-2">
            <Link href="/virtual-lab/experiments" className={buttonClasses({ variant: "outline", className: "justify-between" })}>
              Browse Experiment Catalogue <ArrowRight className="h-4 w-4" />
            </Link>
            <Link href="/virtual-lab/observations" className={buttonClasses({ variant: "outline", className: "justify-between" })}>
              Observation Records & CSV ({state.observations.length}) <ArrowRight className="h-4 w-4" />
            </Link>
            <Link href="/virtual-lab/reports" className={buttonClasses({ variant: "outline", className: "justify-between" })}>
              Generate Demo Lab Report <ArrowRight className="h-4 w-4" />
            </Link>
            <Link href="/virtual-lab/progress" className={buttonClasses({ variant: "secondary", className: "justify-between" })}>
              View Derived Progress ({progressPercent}%) <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </SectionCard>
      </div>
    </div>
  );
}
