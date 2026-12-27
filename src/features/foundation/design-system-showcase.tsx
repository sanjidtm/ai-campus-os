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
  const { locale, toggleLocale, t, tf } = useLocale();
  const [sampleName, setSampleName] = React.useState("");
  const [showError, setShowError] = React.useState(false);
  const [notificationsEnabled, setNotificationsEnabled] = React.useState(true);
  const [emptyActionClicked, setEmptyActionClicked] = React.useState(false);

  return (
    <div className="flex flex-col gap-6">
      <DemoModeBanner compact />

      <PageHeader
        eyebrow={t("ds.eyebrow")}
        title={t("ds.title")}
        description={t("ds.desc")}
        actions={
          <>
            <Button variant="outline" size="sm" onClick={toggleLocale}>
              {tf("ds.localeLabel", { locale: locale.toUpperCase() })}
            </Button>
            <Button variant="outline" size="sm" onClick={toggleTheme}>
              {tf("ds.themeLabel", {
                theme: theme === "dark" ? t("ds.themeDark") : t("ds.themeLight"),
              })}
            </Button>
          </>
        }
      />

      <SectionCard title={t("ds.colorsTitle")} description={t("ds.colorsDesc")}>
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
        <SectionCard title={t("ds.typoTitle")} description={t("ds.typoDesc")}>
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

        <SectionCard title={t("ds.buttonsTitle")} description={t("ds.buttonsDesc")}>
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
        <SectionCard title={t("ds.formsTitle")} description={t("ds.formsDesc")}>
          <div className="space-y-4">
            <div className="space-y-1.5">
              <Label htmlFor="demo-name">{t("ds.sampleLabel")}</Label>
              <Input
                id="demo-name"
                value={sampleName}
                onChange={(e) => {
                  setSampleName(e.target.value);
                  if (showError && e.target.value.trim().length > 0) {
                    setShowError(false);
                  }
                }}
                placeholder={t("ds.samplePlaceholder")}
                hasError={showError}
              />
              {showError ? (
                <p className="text-xs font-medium text-danger">{t("ds.sampleRequired")}</p>
              ) : (
                <p className="text-xs text-muted-foreground">{t("ds.sampleHint")}</p>
              )}
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="demo-select">{t("ds.pilotScopeLabel")}</Label>
              <Select id="demo-select" defaultValue="pilot-ee">
                <option value="pilot-ee">Electrical Department (Configurable Pilot)</option>
                <option value="future" disabled>
                  Additional departments (Phase 2)
                </option>
              </Select>
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="demo-notes">{t("ds.notesLabel")}</Label>
              <Textarea id="demo-notes" placeholder={t("ds.notesPlaceholder")} />
            </div>

            <div className="flex items-center justify-between gap-3 rounded-lg border border-border bg-background/60 p-3">
              <div>
                <p className="text-sm font-medium text-foreground">{t("ds.switchTitle")}</p>
                <p className="text-xs text-muted-foreground">
                  {notificationsEnabled ? t("ds.switchEnabled") : t("ds.switchDisabled")}
                </p>
              </div>
              <Switch
                checked={notificationsEnabled}
                onCheckedChange={setNotificationsEnabled}
                label={t("ds.switchAria")}
              />
            </div>

            <Button
              variant="secondary"
              size="sm"
              onClick={() => setShowError(sampleName.trim().length === 0)}
            >
              {t("ds.testValidation")}
            </Button>
          </div>
        </SectionCard>

        <SectionCard title={t("ds.feedbackTitle")} description={t("ds.feedbackDesc")}>
          <div className="space-y-3">
            <Alert variant="info" title={t("ds.alertArchTitle")}>
              {t("ds.alertArchBody")}
            </Alert>
            <Alert variant="warning" title={t("ds.alertBoundaryTitle")}>
              {t("ds.alertBoundaryBody")}
            </Alert>
            <Alert variant="success" title={t("ds.alertAccessTitle")}>
              {t("ds.alertAccessBody")}
            </Alert>

            <div className="space-y-2 rounded-lg border border-border bg-background/60 p-3.5">
              <p className="text-xs font-medium text-muted-foreground">{t("ds.skeletonLabel")}</p>
              <Skeleton className="h-4 w-2/3" />
              <Skeleton className="h-4 w-full" />
              <Skeleton className="h-4 w-1/2" />
            </div>

            <EmptyState
              icon={<Inbox className="h-5 w-5" />}
              title={t("ds.emptyTitle")}
              description={t("ds.emptyDesc")}
              action={
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setEmptyActionClicked((prev) => !prev)}
                >
                  <Sparkles className="h-3.5 w-3.5" />
                  {emptyActionClicked ? t("ds.emptyActionDone") : t("ds.emptyAction")}
                </Button>
              }
            />
          </div>
        </SectionCard>
      </div>
    </div>
  );
}
