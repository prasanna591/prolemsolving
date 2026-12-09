import type { Metadata } from "next";
import { PsmHome } from "@/app/components/psm-home";
import { HomeBoot } from "@/app/components/home-boot";
import { pageMetadata } from "@/lib/seo";
import { site } from "@/lib/site";

export const metadata: Metadata = pageMetadata({
  description: site.shortDescription,
  path: "/",
});

export default function HomePage() {
  return (
    <>
      <HomeBoot />
      <PsmHome />
    </>
  );
}
