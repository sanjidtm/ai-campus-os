import type { DemoRole } from "./common";

/**
 * Non-sensitive client-side demo session payload.
 * Never store passwords, tokens, secrets, API keys, or real personal data.
 */
export interface DemoSession {
  accountId: string;
  role: DemoRole;
  email: string;
  displayName: string;
  signedInAt: string;
  isDemoSession: true;
}

export interface ProtectedShellConfig {
  id: string;
  title: string;
  route: string;
  milestone: number;
  allowedRoles: readonly DemoRole[];
  plannedScreenCount: number;
  summary: string;
  scopeBoundaryNote: string;
  plannedFeatures: readonly string[];
}
