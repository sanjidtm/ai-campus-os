import { SITE_CONFIG } from "@/config/site";
import { findDemoAccountById } from "@/data/demo-accounts";
import type { DemoSession, Locale, ThemeMode } from "@/types";

/**
 * Safe client-side storage helpers for non-sensitive demo preferences and
 * the fictional demo session identifier ONLY.
 * Never store passwords, tokens, API keys, or real personal data in localStorage.
 */

export function readStoredTheme(): ThemeMode | null {
  if (typeof window === "undefined") return null;
  try {
    const value = window.localStorage.getItem(SITE_CONFIG.themeStorageKey);
    return value === "light" || value === "dark" ? value : null;
  } catch {
    return null;
  }
}

export function writeStoredTheme(theme: ThemeMode): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(SITE_CONFIG.themeStorageKey, theme);
  } catch {
    // Ignore storage quota or privacy-mode errors
  }
}

export function readStoredLocale(): Locale | null {
  if (typeof window === "undefined") return null;
  try {
    const value = window.localStorage.getItem(SITE_CONFIG.localeStorageKey);
    return value === "en" || value === "ml" ? value : null;
  } catch {
    return null;
  }
}

export function writeStoredLocale(locale: Locale): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(SITE_CONFIG.localeStorageKey, locale);
  } catch {
    // Ignore storage quota or privacy-mode errors
  }
}

export function readStoredDemoSession(): DemoSession | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = window.localStorage.getItem(SITE_CONFIG.sessionStorageKey);
    if (!raw) return null;
    const parsed: unknown = JSON.parse(raw);
    if (!parsed || typeof parsed !== "object") return null;

    const candidate = parsed as Record<string, unknown>;
    const accountId = typeof candidate.accountId === "string" ? candidate.accountId : "";
    const signedInAt = typeof candidate.signedInAt === "string" ? candidate.signedInAt : "";
    const account = findDemoAccountById(accountId);
    if (!account) {
      window.localStorage.removeItem(SITE_CONFIG.sessionStorageKey);
      return null;
    }

    // Re-hydrate strictly from the known fictional account registry; ignore any extra fields.
    return {
      accountId: account.id,
      role: account.role,
      email: account.email,
      displayName: account.displayName,
      signedInAt: signedInAt || new Date().toISOString(),
      isDemoSession: true,
    };
  } catch {
    return null;
  }
}

export function writeStoredDemoSession(session: DemoSession): void {
  if (typeof window === "undefined") return;
  try {
    const safePayload: DemoSession = {
      accountId: session.accountId,
      role: session.role,
      email: session.email,
      displayName: session.displayName,
      signedInAt: session.signedInAt,
      isDemoSession: true,
    };
    window.localStorage.setItem(
      SITE_CONFIG.sessionStorageKey,
      JSON.stringify(safePayload)
    );
  } catch {
    // Ignore storage errors
  }
}

export function clearStoredDemoSession(): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.removeItem(SITE_CONFIG.sessionStorageKey);
  } catch {
    // Ignore storage errors
  }
}

export function resetDemoPreferences(): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.removeItem(SITE_CONFIG.themeStorageKey);
    window.localStorage.removeItem(SITE_CONFIG.localeStorageKey);
    window.localStorage.removeItem(SITE_CONFIG.sessionStorageKey);
  } catch {
    // Ignore storage errors
  }
}
