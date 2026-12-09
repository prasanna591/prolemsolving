import type { ReactNode } from "react";

const WHATSAPP_HREF =
  "https://wa.me/919360207861?text=Hi%20PSM%2C%20I%27d%20like%20to%20discuss%20a%20problem%20we%27re%20trying%20to%20solve.%20Could%20we%20chat%3F";

const SOCIALS: { label: string; href: string }[] = [
  { label: "LinkedIn", href: "https://www.linkedin.com/company/problem-solving-minds/" },
  { label: "Instagram", href: "https://www.instagram.com/problemsolvingmind" },
  { label: "WhatsApp", href: WHATSAPP_HREF },
];

export const site = {
  name: "PSM Innovations",
  full: "PSM Innovations Private Limited",
  legacyBrand: "Problem Solving Mind (PSM)",
  tagline: "Building Products. Solving Problems.",
  url: "https://www.problemsolvingmind.com",
  routeUrl(path: string): string {
    const clean = path.replace(/\/+$/, "");
    return `${this.url}${clean}/`;
  },
  email: "hello@problemsolvingmind.com",
  phone: "+91 93602 07861",
  phoneDisplay: "+91 93602 07861",
  phoneHref: "+919360207861",
  whatsappHref: WHATSAPP_HREF,
  emails: [{ label: "General", address: "hello@problemsolvingmind.com" }],
  locality: "Pondicherry",
  region: "Tamil Nadu",
  country: "India",
  areaServed: "Worldwide",
  teamSize: 20,
  serviceAreas: ["Pondicherry", "Puducherry", "Tamil Nadu", "India", "Worldwide"],
  serviceKeywords: [
    "Custom software development",
    "AI automation for business",
    "Business workflow automation",
    "ERP and CRM integration",
    "Web application development",
    "Mobile app development",
    "SaaS and MVP product development",
  ],
  positioning:
    "Problem-first software company in Pondicherry building custom business software, practical AI and workflow automation for clients across India and worldwide.",
  supportLine:
    "We turn real-world problems into practical technology — building products, AI-powered systems and intelligent platforms that make businesses actually work better.",
  shortDescription:
    "PSM Innovations Private Limited (Problem Solving Mind) is a product-first software company based in Pondicherry, India. We design and build practical software products, AI-powered systems and intelligent business platforms for organisations with manual, disconnected operations.",
  socials: SOCIALS,
  sameAs: SOCIALS.map((s) => s.href),
  founderSameAs: {
    "prasanna-venkatesan": ["https://www.linkedin.com/in/prasanna-venkatesan-r-580583287"],
    maniyarasan: [],
  },
  _internal: {
    entryLevelCTCLpa: 3.6,
  },
};

export const nav: { label: string; href: string }[] = [
  { label: "Home", href: "/" },
  { label: "Services", href: "/services/" },
  { label: "Portfolio", href: "/portfolio/" },
  { label: "About", href: "/about/" },
  { label: "Contact", href: "/contact/" },
];

export const brandMark: ReactNode = (
  <span className="text-2xl font-bold tracking-tight">PSM Innovations</span>
);

export const brandFavicon: ReactNode = (
  <span className="text-xl font-bold" aria-hidden="true">
    P
  </span>
);

export const brandNav: ReactNode = brandFavicon;

export const brandLockup: ReactNode = (
  <span className="text-4xl font-bold">PSM Innovations Private Limited — Problem Solving Mind</span>
);
