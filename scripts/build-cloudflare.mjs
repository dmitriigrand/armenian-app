import { cp, mkdir } from "node:fs/promises";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const appDirectory = dirname(dirname(fileURLToPath(import.meta.url)));
const outputDirectory = join(appDirectory, "dist");
const publishFiles = [
  "index.html",
  "styles.css",
  "extended.css",
  "app.js",
  "manifest.webmanifest",
  "sw.js",
  "icons"
];

await mkdir(outputDirectory, { recursive: true });
for (const file of publishFiles) {
  await cp(join(appDirectory, file), join(outputDirectory, file), { recursive: true });
}

console.log(`Cloudflare Pages assets prepared in ${outputDirectory}`);
