import type { Metadata } from "next";
import { site } from "./site";

interface PageSeo {
  title?: string;
  description: string;
  path: string;
  noindex?: boolean;
  ogType?: "website" | "article" | "profile";
}

export function pageMetadata({ title, description, path, noindex, ogType = "website" }: PageSeo): Metadata {
  const url = `${site.url}${path === "/" ? "/" : path}`;
  const ogTitle = title ? `${title} — ${site.name}` : `${site.full} — ${site.tagline}`;

  return {
    ...(title ? { title } : {}),
    description,
    alternates: { canonical: path },
    openGraph: {
      title: ogTitle,
      description,
      url,
      siteName: site.full,
      locale: "en_US",
      type: ogType,
    },
    twitter: {
      card: "summary_large_image",
      title: ogTitle,
      description,
    },
    ...(noindex ? { robots: { index: false, follow: true } } : {}),
  };
}
