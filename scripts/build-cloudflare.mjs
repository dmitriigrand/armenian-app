import { createHash } from "node:crypto";
import { cp, mkdir, readdir, readFile, writeFile } from "node:fs/promises";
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

const releaseHash = createHash("sha256");
async function hashPublishedFile(relativePath) {
  const sourcePath = join(appDirectory, relativePath);
  const entries = await readdir(sourcePath, { withFileTypes: true }).catch((error) => {
    if (error.code === "ENOTDIR") return null;
    throw error;
  });
  if (entries) {
    for (const entry of entries.sort((left, right) => left.name.localeCompare(right.name))) {
      await hashPublishedFile(join(relativePath, entry.name));
    }
    return;
  }

  releaseHash.update(relativePath).update("\0").update(await readFile(sourcePath)).update("\0");
}

for (const file of [...publishFiles].sort()) await hashPublishedFile(file);
const releaseVersion = releaseHash.digest("hex").slice(0, 16);
const builtServiceWorkerPath = join(outputDirectory, "sw.js");
const builtServiceWorker = (await readFile(builtServiceWorkerPath, "utf8"))
  .replaceAll("__BUILD_VERSION__", releaseVersion);
await writeFile(builtServiceWorkerPath, builtServiceWorker);

console.log(`Cloudflare assets prepared in ${outputDirectory}`);
console.log(`Service worker cache version: ${releaseVersion}`);
