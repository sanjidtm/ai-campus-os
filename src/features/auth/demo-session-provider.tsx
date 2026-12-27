"use client";

import * as React from "react";
import { demoAuthService, signInDemoByAccountId } from "@/services/demo-auth.service";
import { resetDemoPreferences } from "@/services/demo-storage";
import type { DemoRole, DemoSession } from "@/types";

interface DemoSessionContextValue {
  session: DemoSession | null;
  isHydrated: boolean;
  isAuthenticated: boolean;
  signInWithRole: (role: DemoRole) => DemoSession;
  signInWithEmail: (email: string) => DemoSession | null;
  signInWithAccountId: (accountId: string) => DemoSession | null;
  signOut: () => void;
  resetDemoSession: () => void;
}

const DemoSessionContext = React.createContext<DemoSessionContextValue | null>(null);

export function DemoSessionProvider({ children }: { children: React.ReactNode }) {
  const [session, setSession] = React.useState<DemoSession | null>(null);
  const [isHydrated, setIsHydrated] = React.useState(false);

  React.useEffect(() => {
    setSession(demoAuthService.getSession());
    setIsHydrated(true);
  }, []);

  const signInWithRole = React.useCallback((role: DemoRole) => {
    const next = demoAuthService.signInWithRole(role);
    setSession(next);
    return next;
  }, []);

  const signInWithEmail = React.useCallback((email: string) => {
    const next = demoAuthService.signInWithEmail(email);
    if (next) {
      setSession(next);
    }
    return next;
  }, []);

  const signInWithAccountId = React.useCallback((accountId: string) => {
    const next = signInDemoByAccountId(accountId);
    if (next) {
      setSession(next);
    }
    return next;
  }, []);

  const signOut = React.useCallback(() => {
    demoAuthService.signOut();
    setSession(null);
  }, []);

  const resetDemoSession = React.useCallback(() => {
    resetDemoPreferences();
    setSession(null);
  }, []);

  const value = React.useMemo<DemoSessionContextValue>(
    () => ({
      session,
      isHydrated,
      isAuthenticated: session !== null,
      signInWithRole,
      signInWithEmail,
      signInWithAccountId,
      signOut,
      resetDemoSession,
    }),
    [
      session,
      isHydrated,
      signInWithRole,
      signInWithEmail,
      signInWithAccountId,
      signOut,
      resetDemoSession,
    ]
  );

  return (
    <DemoSessionContext.Provider value={value}>
      {children}
    </DemoSessionContext.Provider>
  );
}

export function useDemoSession(): DemoSessionContextValue {
  const context = React.useContext(DemoSessionContext);
  if (!context) {
    throw new Error("useDemoSession must be used inside DemoSessionProvider");
  }
  return context;
}
