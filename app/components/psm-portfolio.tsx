import fs from "node:fs";
import path from "node:path";
import { ReferenceScripts } from "@/app/components/reference-scripts";

export function PsmPortfolio() {
  const bodyPath = path.join(process.cwd(), "app/reference/portfolio.body.html");
  if (!fs.existsSync(bodyPath)) {
    throw new Error("Portfolio reference markup is missing.");
  }
  const bodyHtml = fs.readFileSync(bodyPath, "utf8");
  return (
    <>
      <div className="wp-site-blocks" dangerouslySetInnerHTML={{ __html: bodyHtml }} />
      <ReferenceScripts />
    </>
  );
}
