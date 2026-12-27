"use client";

import * as React from "react";
import { AppShell } from "@/components/layout/app-shell";
import { ThemeProvider } from "@/components/shared/theme-provider";
import { DemoSessionProvider } from "@/features/auth/demo-session-provider";
import { LibraryDataProvider } from "@/features/library/library-data-provider";
import { PortalDataProvider } from "@/features/portal/portal-data-provider";
import { VirtualLabProvider } from "@/features/virtual-lab/virtual-lab-provider";
import { LocaleProvider } from "@/i18n/use-locale";

export function AppProviders({ children }: { children: React.ReactNode }) {
  return (
    <ThemeProvider>
      <LocaleProvider>
        <DemoSessionProvider>
          <PortalDataProvider>
            <LibraryDataProvider>
              <VirtualLabProvider>
                <AppShell>{children}</AppShell>
              </VirtualLabProvider>
            </LibraryDataProvider>
          </PortalDataProvider>
        </DemoSessionProvider>
      </LocaleProvider>
    </ThemeProvider>
  );
}
