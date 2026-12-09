export type ProductStatus = "brand" | "accp" | "accg" | "neutral";

export interface Product {
  id: string;
  name: string;
  category: string;
  status: string;
  statusTone: ProductStatus;
  tagline: string;
  description: string;
  seoDescription: string;
  tone: string;
  visual: "lecom" | "eyd" | "boowa" | "aura" | "founder";
  focus: string[];
  media?: { src: string; alt: string }[];
}

export const featured: Product[] = [
  {
    id: "eyd",
    name: "EYD",
    category: "Real estate · 3D · Construction",
    status: "In Production",
    statusTone: "brand",
    tagline: "Explore Your Dreams.",
    description:
      "A complete digital ecosystem for discovering, buying, building, and selling homes — immersive 3D property experiences with the full home-building journey in one connected platform.",
    seoDescription:
      "EYD is PSM Innovation's real estate and construction ecosystem — 3D property viewing, buying, selling and building in one platform. Built by PSM Innovation, Pondicherry.",
    tone: "product-visual__tone--brand",
    visual: "eyd",
    focus: ["3D Property Viewing", "Buy & Sell", "Construction", "Materials", "Professionals"],
  },
  {
    id: "lecom",
    name: "LECOM",
    category: "Communication · Learning · Personal Development",
    status: "In Development",
    statusTone: "accp",
    tagline: "Communication. Learning. Growth.",
    description:
      "A communication and learning platform designed to help people communicate better, learn effectively, and continuously improve — bringing communication, learning experiences, and personal development into one connected platform.",
    seoDescription:
      "LECOM is PSM Innovation's communication and learning platform — communication skills, learning and personal development in one place. Built by PSM Innovation, Pondicherry.",
    tone: "product-visual__tone--accp",
    visual: "lecom",
    focus: ["Communication", "Learning", "Personal Development"],
  },
  {
    id: "boowa",
    name: "BOOWA",
    category: "Hyperlocal commerce · Scheduled delivery · Local businesses",
    status: "In Testing",
    statusTone: "accg",
    tagline: "Local Delivery, On Your Schedule.",
    description:
      "A hyperlocal scheduled-delivery platform connecting customers, local businesses, and delivery operations through a more organized, predictable delivery experience. Boowa is built around planned local delivery — what you need, when you need it.",
    seoDescription:
      "Boowa is PSM Innovation's hyperlocal delivery platform — scheduled delivery connecting customers with local businesses. Custom software by PSM Innovation, Pondicherry, Tamil Nadu.",
    tone: "product-visual__tone--accg",
    visual: "boowa",
    focus: ["Hyperlocal Commerce", "Scheduled Delivery", "Local Businesses"],
  },
];

export const inDevelopment: Product[] = [
  {
    id: "aura",
    name: "Aura",
    category: "Health awareness · Intelligent assistance · Preventive care",
    status: "In Development",
    statusTone: "brand",
    tagline: "Your Proactive Health Companion.",
    description:
      "A proactive healthcare assistant designed to help people become more aware of their health and take action before problems become bigger — continuous assistance, intelligent insights, and a more proactive approach to personal health management.",
    seoDescription:
      "Aura is PSM Innovation's proactive health companion — health awareness, intelligent assistance and preventive care. Practical AI and app development by PSM Innovation, Pondicherry.",
    tone: "product-visual__tone--brand",
    visual: "aura",
    focus: ["Health Awareness", "Intelligent Assistance", "Preventive Care"],
  },
  {
    id: "founder-os",
    name: "Founder OS",
    category: "Founder productivity · Organization · Time · Business management",
    status: "In Development",
    statusTone: "neutral",
    tagline: "Run Your Company. Protect Your Time.",
    description:
      "A mobile platform for founders and entrepreneurs to organize their work, manage priorities, improve productivity, and protect the quality of their personal and professional time. A better-organized founder can build a better company.",
    seoDescription:
      "Founder OS is PSM Innovation's productivity platform for founders — organisation, priorities and time management. Mobile app development by PSM Innovation, Pondicherry, Tamil Nadu.",
    tone: "product-visual__tone--accp",
    visual: "founder",
    focus: ["Founder Productivity", "Organization", "Time", "Business Management"],
  },
];

export const allProducts = [...featured, ...inDevelopment];

export const productPath = (_p: Product) => "/portfolio/";

export function stageNote(p: Product): string {
  switch (p.status) {
    case "In Production":
      return `${p.name} is in production and in real use. We build deliberately, validate with real use, and only put a product in front of real users once it genuinely solves the problem it was started for.`;
    case "In Testing":
      return `${p.name} is in testing — in front of real users before it is out for everyone. We build deliberately, validate with real use, and only put a product in front of real users once it genuinely solves the problem it was started for.`;
    default:
      return `${p.name} is currently in development. We build deliberately, validate with real use, and only put the product in front of real users when it genuinely solves the problem it was started for.`;
  }
}
