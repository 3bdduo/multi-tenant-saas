"use client";

import { useEffect, useState } from "react";
import { IMAGE_MANIFEST } from "@/lib/assetManifest";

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
            <div className="flex items-center gap-6">
              <div className="flex flex-col items-center gap-3">
                <span className="flex h-24 w-24 items-center justify-center overflow-hidden rounded-3xl border border-[#E4DCC9] bg-surface shadow-[0_16px_34px_-26px_rgba(18,53,40,0.45)]">
                  <img
                    src="/images/nabd-logo.webp"
                    alt="شعار نبض"
                    className="h-full w-full select-none object-cover"
                  />
                </span>
                <span className="text-center">
                  <strong className="block font-display text-xl font-extrabold text-text-primary">
                    نبض
                  </strong>
                  <span className="text-[11px] text-text-muted">Nabd</span>
                </span>
              </div>

              <span aria-hidden="true" className="h-16 w-px bg-[#E4DCC9]" />

              <div className="flex flex-col items-center gap-3">
                <span className="flex h-24 w-24 items-center justify-center overflow-hidden rounded-full border border-[#E4DCC9] bg-surface">
                  <img
                    src="/logo/arc-logo.webp"
                    alt="شعار ARC"
                    className="h-full w-full select-none rounded-full object-cover"
                  />
                </span>
                <span className="text-center">
                  <strong className="block font-display text-base font-bold text-text-primary">
                    ARC
                  </strong>
                  <span className="text-[11px] text-text-muted">Community</span>
                </span>
              </div>
            </div>

            <p className="text-center text-[13.5px] text-text-muted">
              مجتمع ARC يُقدّم لكم منصة نبض لإدارة العيادات الطبية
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
