import { pageMetadata } from "@/lib/seo";
import { AboutClient } from "./about-client";

export const metadata = pageMetadata({
  title: "About",
  description:
    "Learn how PSM Innovations Private Limited turns real problems into practical software products, AI systems and intelligent platforms.",
  path: "/about/",
});

export default function AboutPage() {
  return <AboutClient />;
}
