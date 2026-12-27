import { SITE_CONFIG } from "@/config/site";
import type { Locale, ThemeMode } from "@/types";

/**
 * Safe client-side storage helpers for non-sensitive demo preferences only.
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

export function resetDemoPreferences(): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.removeItem(SITE_CONFIG.themeStorageKey);
    window.localStorage.removeItem(SITE_CONFIG.localeStorageKey);
  } catch {
    // Ignore storage errors
  }
}
