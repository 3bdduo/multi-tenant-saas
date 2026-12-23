"use client";

import { useEffect } from "react";

/**
 * Holds the brand pulse still while it cannot be seen: an element that scrolls
 * out of view, or a tab that goes to the background, stops painting frames.
 * The CSS only has to react to `data-motion`, so no component needs to know
 * about this. Anyone who asks for reduced motion never gets an observer at
 * all — the media query in globals.css has already made the page still.
 */
export function MotionObserver() {
  useEffect(() => {
    const html = document.documentElement;
    const syncPageVisibility = () => {
      html.dataset.motionPage = document.hidden ? "hidden" : "visible";
    };
    syncPageVisibility();
    document.addEventListener("visibilitychange", syncPageVisibility);

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (reduced.matches) {
      return () => {
        document.removeEventListener("visibilitychange", syncPageVisibility);
      };
    }

    const seen = new WeakSet<Element>();
    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          (entry.target as HTMLElement).dataset.motion = entry.isIntersecting
            ? "in"
            : "out";
        }
      },
      { rootMargin: "120px 0px" }
    );

    let frame = 0;
    const scan = () => {
      frame = 0;
      document.querySelectorAll("[data-motion-watch]").forEach((el) => {
        if (seen.has(el)) return;
        seen.add(el);
        io.observe(el);
      });
    };
    const schedule = () => {
      if (frame) return;
      frame = requestAnimationFrame(scan);
    };

    scan();
    const mo = new MutationObserver(schedule);
    mo.observe(document.body, { childList: true, subtree: true });

    return () => {
      if (frame) cancelAnimationFrame(frame);
      io.disconnect();
      mo.disconnect();
      document.removeEventListener("visibilitychange", syncPageVisibility);
    };
  }, []);

  return null;
}
