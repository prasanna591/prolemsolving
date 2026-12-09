import Link from "next/link";
import type { ReactNode } from "react";
import { site } from "@/lib/site";
import styles from "./reference-page.module.css";

export type ReferenceCard = {
  eyebrow?: string;
  title: string;
  body: string;
  image?: string;
  imageAlt?: string;
  tags?: string[];
};

export type ReferenceStep = {
  label?: string;
  title: string;
  body: string;
};

type SectionProps = {
  eyebrow: string;
  title: string;
  intro?: string;
  variant?: "light" | "dark";
  id?: string;
  children: ReactNode;
};

export function ReferenceHero({
  eyebrow,
  title,
  lead,
  image,
  imageAlt,
  tag = "Problem Solving Mind",
}: {
  eyebrow: string;
  title: string;
  lead: string;
  image: string;
  imageAlt: string;
  tag?: string;
}) {
  return (
    <section className={styles.hero}>
      <div className={styles.heroInner}>
        <div>
          <span className={styles.eyebrow}>{eyebrow}</span>
          <h1 className={styles.heroTitle}>{title}</h1>
          <p className={styles.heroLead}>{lead}</p>
        </div>
        <div className={styles.heroArt}>
          <img src={image} alt={imageAlt} />
          <span className={styles.heroTag}>{tag}</span>
        </div>
      </div>
    </section>
  );
}

export function ReferenceSection({
  eyebrow,
  title,
  intro,
  variant = "light",
  id,
  children,
}: SectionProps) {
  return (
    <section
      id={id}
      className={`${styles.section} ${variant === "dark" ? styles.sectionDark : styles.sectionLight}`}
    >
      <div className={styles.sectionInner}>
        <div className={styles.sectionHead}>
          <div>
            <span className={styles.sectionEyebrow}>{eyebrow}</span>
            <h2 className={styles.sectionTitle}>{title}</h2>
          </div>
          {intro ? <p className={styles.sectionIntro}>{intro}</p> : null}
        </div>
        {children}
      </div>
    </section>
  );
}

export function ReferenceCardGrid({
  cards,
  compact = false,
  dark = false,
}: {
  cards: ReferenceCard[];
  compact?: boolean;
  dark?: boolean;
}) {
  return (
    <div className={`${styles.cardGrid} ${compact ? styles.compact : ""}`}>
      {cards.map((card, index) => (
        <article
          key={`${card.title}-${index}`}
          className={`${styles.card} ${dark ? styles.cardDark : ""}`}
        >
          {card.image ? (
            <div className={styles.cardMedia}>
              <img src={card.image} alt={card.imageAlt ?? card.title} loading="lazy" />
            </div>
          ) : null}
          <div className={styles.cardBody}>
            {card.eyebrow ? <span className={styles.cardEyebrow}>{card.eyebrow}</span> : null}
            <h3 className={styles.cardTitle}>{card.title}</h3>
            <p className={styles.cardText}>{card.body}</p>
            {card.tags?.length ? (
              <ul className={styles.tagList}>
                {card.tags.slice(0, 6).map((tag) => (
                  <li key={tag} className={styles.tag}>
                    {tag}
                  </li>
                ))}
              </ul>
            ) : null}
          </div>
        </article>
      ))}
    </div>
  );
}

export function ReferenceSteps({ steps }: { steps: ReferenceStep[] }) {
  return (
    <div className={styles.stepGrid}>
      {steps.map((step, index) => (
        <article key={`${step.title}-${index}`} className={styles.step}>
          <span className={styles.stepNumber}>{step.label ?? String(index + 1).padStart(2, "0")}</span>
          <h3 className={styles.stepTitle}>{step.title}</h3>
          <p className={styles.stepText}>{step.body}</p>
        </article>
      ))}
    </div>
  );
}

export function ReferenceImageGrid({ images }: { images: { src: string; alt: string }[] }) {
  return (
    <div className={styles.imageGrid}>
      {images.map((image, index) => (
        <div key={`${image.src}-${index}`} className={styles.imageTile}>
          <img src={image.src} alt={image.alt} loading="lazy" />
        </div>
      ))}
    </div>
  );
}

export function ReferenceStatementGrid({ statements }: { statements: string[] }) {
  return (
    <div className={styles.statementGrid}>
      {statements.map((statement, index) => (
        <div key={`${statement}-${index}`} className={styles.statement}>
          {statement}
        </div>
      ))}
    </div>
  );
}

export function ReferenceContactPanel({ lines }: { lines?: string[] }) {
  return (
    <div className={styles.contactPanel}>
      {lines?.length ? (
        <ul className={styles.contactLines}>
          {lines.map((line, index) => (
            <li key={`${line}-${index}`}>{line}</li>
          ))}
        </ul>
      ) : (
        <p className={styles.sectionIntro}>{site.supportLine}</p>
      )}
      <div className={styles.contactMethods}>
        <div className={styles.method}>
          <span className={styles.methodLabel}>Email</span>
          {site.emails.map((email) => (
            <a key={email.address} className={styles.methodLink} href={`mailto:${email.address}`}>
              {email.address}
            </a>
          ))}
        </div>
        <div className={styles.method}>
          <span className={styles.methodLabel}>Phone</span>
          <a className={styles.methodLink} href={`tel:${site.phoneHref}`}>
            {site.phoneDisplay}
          </a>
        </div>
        <div className={styles.method}>
          <span className={styles.methodLabel}>Location</span>
          <span className={styles.methodLink}>
            {site.locality}, {site.region}, {site.country}
          </span>
        </div>
        <div className={styles.method}>
          <span className={styles.methodLabel}>Social</span>
          <div className={styles.socialRow}>
            {site.socials.map((social) => (
              <a
                key={social.href}
                className={styles.socialLink}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
              >
                {social.label}
              </a>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export function ReferenceCta() {
  return (
    <section className={styles.cta}>
      <div className={styles.ctaInner}>
        <h2 className={styles.ctaTitle}>Let&apos;s build something useful.</h2>
        <p className={styles.ctaText}>
          Tell us the problem. We will tell you honestly whether technology can solve it — and what
          the smallest right build looks like.
        </p>
        <a
          className={styles.ctaButton}
          href={site.whatsappHref}
          target="_blank"
          rel="noopener noreferrer"
        >
          LET&apos;S TALK ↗
        </a>
      </div>
    </section>
  );
}

export function ReferenceFooter() {
  return (
    <footer className={styles.footer}>
      <div className={styles.footerInner}>
        <span>
          © {new Date().getFullYear()} {site.full}. {site.tagline}
        </span>
        <span>
          {site.locality}, {site.region}, {site.country} · <Link href="/about/">About</Link>,{" "}
          <Link href="/services/">Services</Link>, <Link href="/contact/">Contact</Link>
        </span>
      </div>
      <div className={styles.footerWatermark}>PSM INNOVATIONS</div>
    </footer>
  );
}

export default function ReferencePage({
  eyebrow,
  title,
  lead,
  image,
  imageAlt,
  tag,
  showCta = true,
  children,
}: {
  eyebrow: string;
  title: string;
  lead: string;
  image: string;
  imageAlt: string;
  tag?: string;
  showCta?: boolean;
  children: ReactNode;
}) {
  return (
    <main className={styles.page}>
      <ReferenceHero
        eyebrow={eyebrow}
        title={title}
        lead={lead}
        image={image}
        imageAlt={imageAlt}
        tag={tag}
      />
      {children}
      {showCta ? <ReferenceCta /> : null}
      <ReferenceFooter />
    </main>
  );
}
