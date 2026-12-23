"use client";

import { useEffect, useState } from "react";
import { IMAGE_MANIFEST } from "@/lib/assetManifest";
import { Logo } from "@/components/ui/Logo";

// Was 1800ms fixed + a 400ms exit fade = ~2.2s of guaranteed waiting on every
// first visit, no matter how fast assets actually loaded. Now: wait for the
// real preload tasks OR this cap, whichever comes first — and the cap itself
// is much lower, since a splash this short barely needs a safety net.
const SPLASH_MAX_MS = 350;
const SPLASH_MIN_MS = 80;
const SPLASH_KEY = "clinic-preloaded-at";
const SPLASH_TTL_MS = 6 * 60 * 60 * 1000;

function hasSeenSplash(): boolean {
  try {
    const at = Number(localStorage.getItem(SPLASH_KEY) || 0);
    return at > 0 && Date.now() - at < SPLASH_TTL_MS;
  } catch {
    return false;
  }
}

function markSplashSeen() {
  try {
    localStorage.setItem(SPLASH_KEY, String(Date.now()));
  } catch {
    // ignore
  }
}

function preloadImage(src: string): Promise<void> {
  return new Promise((resolve) => {
    const img = new window.Image();
    img.onload = () => resolve();
    img.onerror = () => resolve();
    img.src = src;
  });
}

export function Preloader({ children }: { children: React.ReactNode }) {
  const [progress, setProgress] = useState(0);
  const [done, setDone] = useState(false);
  const [mounted, setMounted] = useState(false);
  const [skip, setSkip] = useState(false);

  useEffect(() => {
    setMounted(true);
    const alreadyLoaded = hasSeenSplash();
    if (alreadyLoaded) {
      setSkip(true);
      setDone(true);
      return;
    }

    let cancelled = false;

    const startTime = Date.now();
    // Progress bar animates against the (short) max cap, purely as a visual
    // cue — it no longer gates when the splash actually ends.
    const interval = setInterval(() => {
      if (cancelled) return;
      const elapsed = Date.now() - startTime;
      const newProgress = Math.min(96, (elapsed / SPLASH_MAX_MS) * 100);
      setProgress(newProgress);
    }, 50);

    // Real work only: preload the hero images. (Route prefetching already
    // happens for real, immediately, in <GlobalPreloader />.)
    const tasks = IMAGE_MANIFEST.map((src) => preloadImage(src));
    const realWork = Promise.all(tasks).catch(() => { });
    const minWait = new Promise<void>((resolve) => setTimeout(resolve, SPLASH_MIN_MS));
    const cap = new Promise<void>((resolve) => setTimeout(resolve, SPLASH_MAX_MS));

    Promise.race([Promise.all([realWork, minWait]), cap]).then(() => {
      if (cancelled) return;
      clearInterval(interval);
      setProgress(100);
      markSplashSeen();
      // One quick frame so the bar visibly reaches 100% before the fade-out
      // animation (see .animate-fade-scale-out) takes over.
      requestAnimationFrame(() => {
        if (!cancelled) setDone(true);
      });
    });

    return () => {
      cancelled = true;
      clearInterval(interval);
    };
  }, []);

  if (!mounted) {
    return <>{children}</>;
  }

  return (
    <>
      {!skip && (
        <div
          aria-hidden={done}
          role="status"
          aria-live="polite"
          className={`fixed inset-0 z-[100] flex flex-col items-center justify-center overflow-hidden bg-bg px-6 ${
            done ? "pointer-events-none animate-fade-scale-out" : ""
          }`}
        >
          <div className="flex flex-col items-center gap-5">
            <Logo size="xl" />

            <p className="text-center text-[13.5px] text-text-muted">
              منصة نبض لإدارة العيادات الطبية
            </p>

            <div className="h-1.5 w-56 overflow-hidden rounded-full bg-band sm:w-72">
              <div
                className="h-full rounded-full bg-primary transition-all duration-75 ease-linear"
                style={{ width: `${progress}%` }}
              />
            </div>
          </div>
        </div>
      )}
      <div>{children}</div>
    </>
  );
}
