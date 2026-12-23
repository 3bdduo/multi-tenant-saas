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
      fill="currentColor"
      aria-hidden="true"
    >
      <circle cx="12" cy="12" r="4.6" />
      <path
        d="M11 1.6h2v3.1h-2zM11 19.3h2v3.1h-2zM1.6 11h3.1v2H1.6zM19.3 11h3.1v2h-3.1zM4.4 2.7l1.5 1.5L3.7 6.4 2.2 4.9zM18.1 16.4l1.5 1.5 2.2-2.2-1.5-1.5zM2.2 19.1l2.2-2.2 1.5 1.5-2.2 2.2zM18.1 7.6l2.2-2.2 1.5 1.5-2.2 2.2z"
      />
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
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M20.6 14.6A8.9 8.9 0 0 1 9.4 3.4 8.9 8.9 0 1 0 20.6 14.6Z" />
      <circle cx="17.4" cy="5.4" r="1.15" />
      <circle cx="20.9" cy="8.6" r="0.8" />
    </svg>
  );
}

export function ThemeToggle({
  variant = "icon",
  className = "",
}: {
  /** header: labelled pill · icon: round icon button · row: sidebar row · floating: fixed corner button */
  variant?: "header" | "icon" | "row" | "floating";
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

  if (variant === "header") {
    return (
      <button
        type="button"
        onClick={toggle}
        aria-label={label}
        aria-pressed={isDark}
        title={label}
        className={`inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full border border-outline px-3 py-2 text-[13.5px] font-semibold text-primary transition-colors hover:border-primary hover:bg-primary-soft ${className}`}
      >
        <Icon className="h-4 w-4 shrink-0" />
        <span>{isDark ? "نهاري" : "ليلي"}</span>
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
      className={`inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-outline text-primary transition-colors hover:border-primary hover:bg-primary-soft ${className}`}
    >
      {mounted ? <Icon /> : <MoonIcon />}
    </button>
  );
}
