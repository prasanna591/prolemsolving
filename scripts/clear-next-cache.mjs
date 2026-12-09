import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const projectDir = path.dirname(path.dirname(fileURLToPath(import.meta.url)));

for (const target of [".next", "tsconfig.tsbuildinfo"]) {
  fs.rmSync(path.join(projectDir, target), {
    recursive: true,
    force: true,
    maxRetries: 10,
    retryDelay: 200,
  });
}
