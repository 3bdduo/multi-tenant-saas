"use client";

import { useCallback, useEffect, useState } from "react";

/**
 * Light / dark switch.
 *
 * The theme lives on <html data-theme="light|dark"> and is applied by the
 * inline script in the root layout before the first paint, so there is no
 * flash. This component only reads that attribute, flips it, and remembers
 * the choice in localStorage. Without a stored choice the site follows the
 * operating system.
 */

const STORAGE_KEY = "nabd-theme";

type Theme = "light" | "dark";

function currentTheme(): Theme {
  if (typeof document === "undefined") return "light";
  return document.documentElement.getAttribute("data-theme") === "dark"
    ? "dark"
    : "light";
}

function applyTheme(theme: Theme) {
  const root = document.documentElement;
  root.setAttribute("data-theme", theme);
  root.style.colorScheme = theme;
  try {
    window.localStorage.setItem(STORAGE_KEY, theme);
  } catch {
    /* private mode: the theme still applies for this visit */
  }
}

function SunIcon({ className = "" }: { className?: string }) {
  return (
    <svg
      className={className}
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      aria-hidden="true"
    >
      <circle cx="12" cy="12" r="4" />
      <path d="M12 2v2.5M12 19.5V22M2 12h2.5M19.5 12H22M4.9 4.9l1.8 1.8M17.3 17.3l1.8 1.8M19.1 4.9l-1.8 1.8M6.7 17.3l-1.8 1.8" />
    </svg>
  );
}

function MoonIcon({ className = "" }: { className?: string }) {
  return (
    <svg
      className={className}
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M20 14.4A8.2 8.2 0 0 1 9.6 4a8.4 8.4 0 1 0 10.4 10.4Z" />
    </svg>
  );
}

export function ThemeToggle({
  variant = "icon",
  className = "",
}: {
  /** icon: round icon button · row: sidebar row with a label · floating: fixed corner button */
  variant?: "icon" | "row" | "floating";
  className?: string;
}) {
  const [theme, setTheme] = useState<Theme>("light");
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setTheme(currentTheme());
    setMounted(true);
  }, []);

  const toggle = useCallback(() => {
    const next: Theme = currentTheme() === "dark" ? "light" : "dark";
    setTheme(next);
    applyTheme(next);
  }, []);

  const isDark = theme === "dark";
  const label = isDark ? "الوضع النهاري" : "الوضع الليلي";
  const Icon = isDark ? SunIcon : MoonIcon;

  if (variant === "row") {
    return (
      <button
        type="button"
        onClick={toggle}
        aria-label={label}
        aria-pressed={isDark}
        title={label}
        className={`group flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium text-text-secondary transition-colors hover:bg-primary-soft hover:text-primary w-full ${className}`}
      >
        <span className="shrink-0">
          <Icon />
        </span>
        <span className="flex-1 text-start">{label}</span>
        <span
          aria-hidden="true"
          className={`relative h-5 w-9 shrink-0 rounded-full border transition-colors ${
            isDark ? "border-primary bg-primary" : "border-border bg-muted"
          }`}
        >
          <span
            className={`absolute top-1/2 h-3.5 w-3.5 -translate-y-1/2 rounded-full transition-all ${
              isDark ? "start-[18px] bg-surface" : "start-[3px] bg-surface-raised"
            }`}
          />
        </span>
      </button>
    );
  }

  if (variant === "floating") {
    return (
      <button
        type="button"
        onClick={toggle}
        aria-label={label}
        aria-pressed={isDark}
        title={label}
        className={`fixed top-4 z-50 grid h-10 w-10 place-items-center rounded-full border border-border bg-surface text-text-secondary shadow-sm transition-colors hover:border-primary hover:text-primary ${className}`}
        style={{ insetInlineStart: "16px" }}
      >
        <Icon />
      </button>
    );
  }

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={label}
      aria-pressed={isDark}
      title={label}
      className={`inline-flex h-10 w-10 items-center justify-center rounded-full border border-outline text-primary transition-colors hover:border-primary hover:bg-primary-soft ${className}`}
    >
      {/* mounted guard keeps the icon stable through hydration */}
      {mounted ? <Icon /> : <MoonIcon />}
    </button>
  );
}
