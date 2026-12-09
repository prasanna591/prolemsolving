import { PsmPortfolio } from "@/app/components/psm-portfolio";
import { PortfolioLinks } from "@/app/components/portfolio-links";
import { pageMetadata } from "@/lib/seo";
import styles from "./portfolio.module.css";

export const metadata = pageMetadata({
  title: "Portfolio",
  description:
    "Care in every detail. Design and engineering are inseparable in our process. We shape products around the people who use them and the outcomes they need.",
  path: "/portfolio/",
});

export default function PortfolioPage() {
  return (
    <div className={styles.root}>
      <PsmPortfolio />
      <PortfolioLinks />
    </div>
  );
}
