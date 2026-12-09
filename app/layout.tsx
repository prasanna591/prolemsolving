import "@/app/globals.css";
import "@/app/reference.css";
import "@/app/components/island-nav.css";
import type { Metadata } from "next";
import { site } from "@/lib/site";
import { AppBoot } from "@/app/components/app-boot";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    template: "%s — PSM Innovations",
    default: site.full,
  },
  description: site.shortDescription,
  authors: [{ name: site.full, url: site.url }],
  openGraph: {
    title: site.full,
    description: site.shortDescription,
    url: site.url,
    siteName: site.full,
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: site.full,
    description: site.shortDescription,
  },
  icons: [{ rel: "icon", url: "/favicon.svg" }],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="home">
        <AppBoot />
        {children}
      </body>
    </html>
  );
}
