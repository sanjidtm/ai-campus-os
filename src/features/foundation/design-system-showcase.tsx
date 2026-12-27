"use client";

import * as React from "react";
import { Inbox, Sparkles } from "lucide-react";
import { Alert } from "@/components/ui/alert";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select } from "@/components/ui/select";
import { Separator } from "@/components/ui/separator";
import { Skeleton } from "@/components/ui/skeleton";
import { Switch } from "@/components/ui/switch";
import { Textarea } from "@/components/ui/textarea";
import { DemoModeBanner } from "@/components/shared/demo-mode-banner";
import { EmptyState } from "@/components/shared/empty-state";
import { PageHeader } from "@/components/shared/page-header";
import { SectionCard } from "@/components/shared/section-card";
import { useTheme } from "@/components/shared/theme-provider";
import { useLocale } from "@/i18n/use-locale";

const COLOR_SWATCHES = [
  {
    name: "Primary Navy",
    hex: "#102A43",
    className: "bg-[#102A43] text-white",
    usage: "Sidebar, primary CTAs, brand headers",
  },
  {
    name: "Secondary Teal",
    hex: "#236B61",
    className: "bg-[#236B61] text-white",
    usage: "Academic highlights, active states, secondary actions",
  },
  {
    name: "Light Canvas",
    hex: "#F4F7FA",
    className: "bg-[#F4F7FA] text-[#102A43] border border-slate-200",
    usage: "Main light-mode application background",
  },
  {
    name: "Restrained Gold",
    hex: "#D6A84F",
    className: "bg-[#D6A84F] text-[#102A43]",
    usage: "Demo mode pill, pilot callouts, focus accent",
  },
];

export function DesignSystemShowcase() {
  const { theme, toggleTheme } = useTheme();
  const { locale, toggleLocale } = useLocale();
  const [sampleName, setSampleName] = React.useState("");
  const [showError, setShowError] = React.useState(false);
  const [notificationsEnabled, setNotificationsEnabled] = React.useState(true);
  const [emptyActionClicked, setEmptyActionClicked] = React.useState(false);

  return (
    <div className="flex flex-col gap-6">
      <DemoModeBanner compact />

      <PageHeader
        eyebrow="Milestone 1 · Component Library"
        title="Design System & Reusable Components"
        description="Accessible UI primitives, campus brand tokens, bilingual typography (Inter + Noto Sans Malayalam), and light/dark theme controls."
        actions={
          <>
            <Button variant="outline" size="sm" onClick={toggleLocale}>
              Locale: {locale.toUpperCase()}
            </Button>
            <Button variant="outline" size="sm" onClick={toggleTheme}>
              Theme: {theme === "dark" ? "Dark" : "Light"}
            </Button>
          </>
        }
      />

      <SectionCard
        title="Brand Color Tokens"
        description="WCAG-conscious palette defined in src/app/globals.css as CSS custom properties and Tailwind v4 theme variables."
      >
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {COLOR_SWATCHES.map((swatch) => (
            <div
              key={swatch.hex}
              className="overflow-hidden rounded-xl border border-border bg-background"
            >
              <div className={`flex h-20 items-end justify-between p-3 ${swatch.className}`}>
                <span className="font-mono text-xs font-semibold">{swatch.hex}</span>
              </div>
              <div className="p-3 space-y-0.5">
                <p className="text-sm font-semibold text-foreground">{swatch.name}</p>
                <p className="text-xs text-muted-foreground">{swatch.usage}</p>
              </div>
            </div>
          ))}
        </div>
      </SectionCard>

      <div className="grid gap-6 lg:grid-cols-2">
        <SectionCard
          title="Typography (Inter & Noto Sans Malayalam)"
          description="Both fonts are self-hosted via next/font/google with clean fallback stacks."
        >
          <div className="space-y-4">
            <div>
              <p className="text-xs font-mono uppercase text-muted-foreground mb-1">
                English · Inter
              </p>
              <p className="text-2xl font-bold tracking-tight text-foreground">
                One Campus. One Platform.
              </p>
              <p className="text-sm text-muted-foreground mt-1">
                Clear hierarchy designed for dense academic dashboards, attendance tables, and mobile readability.
              </p>
            </div>
            <Separator />
            <div>
              <p className="text-xs font-mono uppercase text-muted-foreground mb-1">
                Malayalam · Noto Sans Malayalam
              </p>
              <p className="font-malayalam text-xl font-semibold text-foreground leading-relaxed">
                ഒരു ക്യാമ്പസ്. ഒരു പ്ലാറ്റ്ഫോം. പൂർണ്ണ ഓട്ടോമേഷൻ.
              </p>
              <p className="font-malayalam text-sm text-muted-foreground mt-1 leading-relaxed">
                കാലിക്കറ്റ് സർവകലാശാലയിലെ എഞ്ചിനീയറിംഗ് വിദ്യാർത്ഥികൾക്കും അധ്യാപകർക്കും രക്ഷിതാക്കൾക്കുമുള്ള ഏകീകൃത പോർട്ടൽ അടിത്തറ.
              </p>
            </div>
          </div>
        </SectionCard>

        <SectionCard
          title="Buttons & Badges"
          description="Consistent focus rings, hover transitions, and accessible contrast in both themes."
        >
          <div className="space-y-5">
            <div className="flex flex-wrap gap-2.5">
              <Button variant="default">Primary</Button>
              <Button variant="secondary">Secondary</Button>
              <Button variant="accent">Gold Accent</Button>
              <Button variant="outline">Outline</Button>
              <Button variant="ghost">Ghost</Button>
              <Button variant="destructive">Destructive</Button>
              <Button disabled>Disabled</Button>
            </div>
            <Separator />
            <div className="flex flex-wrap gap-2">
              <Badge variant="navy">Navy</Badge>
              <Badge variant="teal">Teal</Badge>
              <Badge variant="gold">Demo Mode</Badge>
              <Badge variant="success">Completed</Badge>
              <Badge variant="warning">Review</Badge>
              <Badge variant="destructive">Error</Badge>
              <Badge variant="outline">Outline</Badge>
            </div>
          </div>
        </SectionCard>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <SectionCard
          title="Form Controls & Validation Preview"
          description="Reusable Input, Select, Textarea, Label, and Switch primitives with aria-invalid feedback."
        >
          <div className="space-y-4">
            <div className="space-y-1.5">
              <Label htmlFor="demo-name">Sample Label</Label>
              <Input
                id="demo-name"
                value={sampleName}
                onChange={(e) => {
                  setSampleName(e.target.value);
                  if (showError && e.target.value.trim().length > 0) {
                    setShowError(false);
                  }
                }}
                placeholder="Type a fictional demo label..."
                hasError={showError}
              />
              {showError ? (
                <p className="text-xs font-medium text-danger">
                  Field is required in this validation preview.
                </p>
              ) : (
                <p className="text-xs text-muted-foreground">
                  Keyboard-accessible focus ring and error state support.
                </p>
              )}
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="demo-select">Pilot Department Scope</Label>
              <Select id="demo-select" defaultValue="pilot-ee">
                <option value="pilot-ee">Electrical Department (Configurable Pilot)</option>
                <option value="future" disabled>
                  Additional departments (Phase 2)
                </option>
              </Select>
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="demo-notes">Notes</Label>
              <Textarea
                id="demo-notes"
                placeholder="Optional non-sensitive UI note..."
              />
            </div>

            <div className="flex items-center justify-between rounded-lg border border-border bg-background/60 p-3">
              <div>
                <p className="text-sm font-medium text-foreground">
                  Preview Switch State
                </p>
                <p className="text-xs text-muted-foreground">
                  Currently {notificationsEnabled ? "enabled" : "disabled"}
                </p>
              </div>
              <Switch
                checked={notificationsEnabled}
                onCheckedChange={setNotificationsEnabled}
                label="Toggle preview switch"
              />
            </div>

            <Button
              variant="secondary"
              size="sm"
              onClick={() => setShowError(sampleName.trim().length === 0)}
            >
              Test Validation Feedback
            </Button>
          </div>
        </SectionCard>

        <SectionCard
          title="Alerts, Skeletons & Empty States"
          description="Feedback components prepared for future portals, library search, and virtual lab flows."
        >
          <div className="space-y-3">
            <Alert variant="info" title="Architecture Note">
              Thin route pages delegate all logic to feature modules and typed service interfaces.
            </Alert>
            <Alert variant="warning" title="Prototype Boundary">
              Demo screens must never imply live AI/RAG, real payments, or production auth.
            </Alert>
            <Alert variant="success" title="Accessible Defaults">
              Supports keyboard Escape closing, focus-visible rings, and dark-mode contrast tokens.
            </Alert>

            <div className="space-y-2 rounded-lg border border-border bg-background/60 p-3.5">
              <p className="text-xs font-medium text-muted-foreground">Loading Skeleton</p>
              <Skeleton className="h-4 w-2/3" />
              <Skeleton className="h-4 w-full" />
              <Skeleton className="h-4 w-1/2" />
            </div>

            <EmptyState
              icon={<Inbox className="h-5 w-5" />}
              title="No demo records yet"
              description="Portal datasets are intentionally deferred to Milestones 2–7."
              action={
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setEmptyActionClicked((prev) => !prev)}
                >
                  <Sparkles className="h-3.5 w-3.5" />
                  {emptyActionClicked ? "Interaction Verified" : "Test Empty Action"}
                </Button>
              }
            />
          </div>
        </SectionCard>
      </div>
    </div>
  );
}
