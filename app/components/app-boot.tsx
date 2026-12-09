"use client";

/*
 * Records the path the browser document was first loaded on. This persists on
 * `window` across Next.js client-side navigations (it only resets on a real
 * document load), which lets the home page tell "fresh load" apart from
 * "arrived here through client-side routing".
 */
if (typeof window !== "undefined") {
  const w = window as unknown as { __psmInitialPath?: string };
  if (typeof w.__psmInitialPath === "undefined") {
    w.__psmInitialPath = window.location.pathname;
  }
}

export function AppBoot() {
  return null;
}
