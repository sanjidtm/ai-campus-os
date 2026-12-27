import {
  findDemoAccountByEmail,
  findDemoAccountById,
  findDemoAccountByRole,
  type DemoAccountRecord,
} from "@/data/demo-accounts";
import {
  clearStoredDemoSession,
  readStoredDemoSession,
  writeStoredDemoSession,
} from "@/services/demo-storage";
import type { IDemoAuthService } from "@/services/interfaces";
import type { DemoRole, DemoSession } from "@/types";

function toDemoSession(account: DemoAccountRecord): DemoSession {
  return {
    accountId: account.id,
    role: account.role,
    email: account.email,
    displayName: account.displayName,
    signedInAt: new Date().toISOString(),
    isDemoSession: true,
  };
}

/**
 * Client-side demo auth service for Phase 1 ONLY.
 * Phase 2 replaces this implementation with Supabase Auth + server-side RLS.
 */
export const demoAuthService: IDemoAuthService = {
  getSession(): DemoSession | null {
    return readStoredDemoSession();
  },

  signInWithRole(role: DemoRole): DemoSession {
    const account = findDemoAccountByRole(role);
    if (!account) {
      throw new Error(`Unknown demo role: ${role}`);
    }
    const session = toDemoSession(account);
    writeStoredDemoSession(session);
    return session;
  },

  signInWithEmail(email: string): DemoSession | null {
    const account = findDemoAccountByEmail(email);
    if (!account) return null;
    const session = toDemoSession(account);
    writeStoredDemoSession(session);
    return session;
  },

  signOut(): void {
    clearStoredDemoSession();
  },
};

export function signInDemoByAccountId(accountId: string): DemoSession | null {
  const account = findDemoAccountById(accountId);
  if (!account) return null;
  const session = toDemoSession(account);
  writeStoredDemoSession(session);
  return session;
}

/**
 * Validates that a `?next=` redirect target is a safe, relative internal path
 * and prevents open redirects.
 */
export function sanitizeNextPath(nextPath: string | null): string | null {
  if (!nextPath) return null;
  const trimmed = nextPath.trim();
  if (!trimmed.startsWith("/") || trimmed.startsWith("//") || trimmed.includes("\\")) {
    return null;
  }
  return trimmed;
}
