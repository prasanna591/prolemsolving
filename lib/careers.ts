import { site } from "./site";

export type RoleType = "Full-time" | "Part-time" | "Internship" | "Freelance / Contract";

export interface Role {
  slug: string;
  title: string;
  type: RoleType;
  location: string;
  summary: string;
  responsibilities: string[];
  requirements: string[];
  datePosted?: string;
  validThrough?: string;
}

export const openRoles: Role[] = [];

export const hasOpenRoles = openRoles.length > 0;

export const careersEmail = site.email;

export function applyHref(role?: Pick<Role, "title">): string {
  const subject = role ? `Application — ${role.title} at ${site.full}` : `Open application — ${site.full}`;
  const body = [
    `Hi ${site.name},`,
    "",
    role ? `I'd like to apply for the ${role.title} role.` : "I'd like to apply to work with you.",
    "",
    `What I want to build:`,
    "",
    `Links (portfolio, GitHub, anything you've shipped):`,
    "",
    `Where I'm based, and my timezone:`,
    "",
    `A problem I'd like to solve:`,
    "",
  ].join("\n");
  return `mailto:${careersEmail}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

export const disciplines: { title: string; detail: string }[] = [
  {
    title: "Product and full-stack engineering",
    detail:
      "Owning a system end to end — schema, APIs, background jobs and the interface people actually use in it.",
  },
  {
    title: "AI and workflow automation",
    detail:
      "Document intelligence, automation and the unglamorous plumbing that makes any of it reliable on real data.",
  },
  {
    title: "Product design and design engineering",
    detail:
      "Interfaces for operational software: dense, fast and legible for people who live in them all day.",
  },
  {
    title: "Client-side problem solving",
    detail:
      "Sitting with a business, understanding how the work really happens, and turning it into requirements that survive contact with reality.",
  },
  {
    title: "Internships and apprenticeships",
    detail:
      "Structured, with real work and real review, for people early in their careers in or near Pondicherry.",
  },
];

export const traits: { title: string; detail: string; accent: string }[] = [
  {
    title: "You want to finish things",
    detail:
      "Twenty-plus people means work outlives your attention span. Owning something means seeing it through to shipped and actually used — not handing it on half-done.",
    accent: "var(--color-brand)",
  },
  {
    title: "You think before you build",
    detail:
      "We would rather hear the wrong question early than review the wrong code late. Reasoning out loud is a habit here, not a performance for the interview panel.",
    accent: "var(--color-brand)",
  },
  {
    title: "You like problems nobody has written down",
    detail:
      "A lot of our work starts in discovery. The specification usually does not exist yet when you are asked to help write it.",
    accent: "var(--color-brand)",
  },
  {
    title: "You would rather be useful than correct",
    detail:
      "Client work means talking to people, being wrong in front of them, and changing your mind without defensiveness.",
    accent: "var(--color-brand)",
  },
  {
    title: "You can work without supervision",
    detail:
      "We are not looking for someone to be managed. We are looking for someone who does not need to be.",
    accent: "var(--color-brand)",
  },
  {
    title: "Distributed works, but hours have to overlap",
    detail:
      "We serve clients across India and worldwide and are used to working that way. Expect some overlap with IST — not 24/7.",
    accent: "var(--color-brand)",
  },
];

export const benefits: { title: string; detail: string }[] = [
  {
    title: "Work you can point at",
    detail: "Things that ship and get used. EYD, Lecom, Boowa and Aura are ours, not a client's.",
  },
  {
    title: "A short line to the decision",
    detail: "You talk to the people deciding the work, not through three layers to find out who they are.",
  },
  {
    title: "Hard problems, no enterprise politics",
    detail: "Ambiguity and scale problems without a committee to navigate before you can start.",
  },
  {
    title: "A real say in scope",
    detail: "Say what should not be built as often as what should. That is cheaper than the alternative.",
  },
];

export const process: { n: string; title: string; detail: string }[] = [
  { n: "01", title: "Send an email", detail: "Tell us what you want to build. Links beat cover letters." },
  { n: "02", title: "A real conversation", detail: "Half an hour with a founder. Bring questions." },
  { n: "03", title: "A problem, not a test", detail: "We give you a genuine problem and watch how you think about it." },
  { n: "04", title: "A short piece of work", detail: "Scoped small. If it turns out to be real work, it gets paid." },
  { n: "05", title: "A clear answer", detail: "Either way you hear from us. We do not leave people waiting." },
  { n: "06", title: "Build it together", detail: "The reliable way to know is to build something together." },
];
