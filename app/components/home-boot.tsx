"use client";

import { useEffect, useLayoutEffect, useRef } from "react";

/*
 * The home page animations are driven by legacy theme scripts that only run
 * their initializers on the first document load (DOMContentLoaded). When the
 * home route is reached through Next.js client-side navigation those scripts
 * are never executed again, so the hero, typing, cursors and parallax stay
 * frozen. They also keep module-level state and cannot be safely re-run in
 * place, and a scroll-lock class can be left behind on <html>.
 *
 * The robust fix is to force a single real document load when the home page is
 * entered via client-side routing. The first genuine load is left untouched so
 * the site still behaves normally on initial visits.
 */

let homeBootCount = 0;

const useIsomorphicLayoutEffect =
  typeof window !== "undefined" ? useLayoutEffect : useEffect;

export function HomeBoot() {
  const handled = useRef(false);

  useIsomorphicLayoutEffect(() => {
    if (typeof window === "undefined") return;

    if (!handled.current) {
      handled.current = true;
      homeBootCount += 1;

      const w = window as unknown as { __psmInitialPath?: string };
      const initialPath = w.__psmInitialPath;
      const initialHomeLoad =
        homeBootCount === 1 &&
        (initialPath === "/" ||
          (initialPath === undefined && window.location.pathname === "/"));

      if (!initialHomeLoad) {
        window.location.reload();
        return;
      }
    }

    // Clean up any scroll lock left behind when leaving the home page so other
    // routes (and the next visit) are not stuck with a frozen scroll.
    return () => {
      document.documentElement.classList.remove("is-hero-scroll-lock");
      window.dispatchEvent(new CustomEvent("onlines:lenis-start"));
    };
  }, []);

  return null;
}
