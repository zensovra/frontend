import { access, cp, mkdir, rm } from "node:fs/promises";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const source = resolve(root, ".output/public");
const destination = resolve(root, "dist");

try {
  await access(source);
} catch {
  throw new Error("Static build not found at .output/public. Run the build first.");
}

await rm(destination, { recursive: true, force: true });
await mkdir(destination, { recursive: true });
await cp(source, destination, { recursive: true });

console.log(`Prepared ${destination} for FTP upload.`);
