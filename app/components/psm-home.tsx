import fs from "node:fs";
import path from "node:path";
import { ReferenceScripts } from "@/app/components/reference-scripts";

export function PsmHome() {
  const bodyPath = path.join(process.cwd(), "app/reference/psm-home.body.html");

  if (!fs.existsSync(bodyPath)) {
    throw new Error("Run npm run prepare:home before building the PSM home page.");
  }

  const bodyHtml = fs.readFileSync(bodyPath, "utf8");

  return (
    <>
      <div className="wp-site-blocks" dangerouslySetInnerHTML={{ __html: bodyHtml }} />
      <ReferenceScripts />
    </>
  );
}
