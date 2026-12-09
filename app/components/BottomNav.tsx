"use client";

import { usePathname, useRouter } from "next/navigation";
import { site, nav } from "@/lib/site";

const ICONS: Record<string, string> = {
  Home: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg>`,
  Services: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="3" width="7" height="14" rx="2"/><rect x="15" y="8" width="7" height="9" rx="2"/><rect x="8" y="13" width="9" height="5" rx="2"/></svg>`,
  Portfolio: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="18" height="18" rx="2" ry="2"/><line x1="3" y1="9" x2="21" y2="9"/><line x1="9" y1="21" x2="9" y2="3"/></svg>`,
  About: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>`,
  Contact: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2H4.18a2 2 0 0 1-2-2v-3A2 2 0 0 1 4 12h16a2 2 0 0 1 2 2z"/><path d="M12 7v3"/><path d="M5 19h14"/></svg>`,
};

export default function BottomNav() {
  const pathname = usePathname();
  const router = useRouter();

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname.startsWith(href);
  };

  return (
    <nav
      className="fixed bottom-0 left-0 right-0 z-50 px-4 pb-6 sm:pb-8 lg:hidden pointer-events-auto"
      aria-label="Bottom navigation"
    >
      <div
        className="mx-auto max-w-sm flex items-center justify-between gap-3 bg-white/80 backdrop-blur-md border border-white/30 rounded-full shadow-xl px-4 py-2"
      >
        {nav.map((item: { label: string; href: string }) => (
          <button
            key={item.label}
            onClick={() => router.push(item.href)}
            className={`flex flex-col items-center justify-center gap-1 px-3 py-2 rounded-full transition-colors ${
              isActive(item.href)
                ? "bg-brand text-white"
                : "text-sub hover:bg-white/50 hover:text-brand"
            }`}
            aria-current={isActive(item.href) ? "page" : undefined}
            title={item.label}
          >
            <span
              className="w-5 h-5"
              dangerouslySetInnerHTML={{ __html: ICONS[item.label] ?? "" }}
            />
            <span className="text-[10px] font-medium">{item.label}</span>
          </button>
        ))}
      </div>
    </nav>
  );
}
