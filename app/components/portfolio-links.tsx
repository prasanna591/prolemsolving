import styles from "@/app/components/reference-page.module.css";

const sites = [
  { label: "Pondy Villa", url: "pondyvilla.netlify.app", href: "https://pondyvilla.netlify.app/" },
  { label: "Cennzo", url: "www.cennzo.com", href: "https://www.cennzo.com/" },
  { label: "NM Research Global", url: "www.nmreserachglobal.com", href: "https://www.nmreserachglobal.com/" },
  { label: "Nevar Systems", url: "prasanna591.github.io/Nevar_systems", href: "https://prasanna591.github.io/Nevar_systems" },
  { label: "Aksan", url: "prasanna591.github.io/Aksan", href: "https://prasanna591.github.io/Aksan/" },
  { label: "Medicare", url: "prasanna591.github.io/medicare", href: "https://prasanna591.github.io/medicare/" },
  { label: "EH Project", url: "prasanna591.github.io/eh_project", href: "https://prasanna591.github.io/eh_project/" },
  { label: "LSE Global", url: "prasanna591.github.io/LSE_GLOBAL", href: "https://prasanna591.github.io/LSE_GLOBAL/" },
  { label: "MLH Project", url: "prasanna591.github.io/MLH_PROJECT", href: "https://prasanna591.github.io/MLH_PROJECT/" },
  { label: "Iyswariya Saloon", url: "prasanna591.github.io/iyswariya_saloon", href: "https://prasanna591.github.io/iyswariya_saloon" },
  { label: "Pondicherr", url: "pondicherr.netlify.app", href: "https://pondicherr.netlify.app/" },
  { label: "Villa Pondy", url: "villapondy.netlify.app", href: "https://villapondy.netlify.app/" },
  { label: "Resort Pondy", url: "resortpondy.netlify.app", href: "https://resortpondy.netlify.app/" },
  { label: "Pondy Resort", url: "pondyresort.netlify.app", href: "https://pondyresort.netlify.app/" },
];

export function PortfolioLinks() {
  return (
    <section className={`${styles.section} ${styles.sectionLight}`} id="websites" aria-labelledby="websites-title">
      <div className={styles.sectionInner}>
        <div className={styles.sectionHead}>
          <div>
            <span className={styles.sectionEyebrow}>Live websites</span>
            <h2 id="websites-title" className={styles.sectionTitle}>Selected work online.</h2>
          </div>
          <p className={styles.sectionIntro}>
            A few sites we have designed and built. Open a card to visit the live project.
          </p>
        </div>
        <div className={styles.cardGrid}>
          {sites.map((site) => (
            <a
              key={site.href}
              className={`${styles.card} ${styles.cardLight}`}
              href={site.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Visit ${site.label}`}
            >
              <div className={styles.cardBody}>
                <span className={styles.cardEyebrow}>Live site</span>
                <h3 className={styles.cardTitle}>{site.label}</h3>
                <p className={styles.cardText}>{site.url}</p>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
