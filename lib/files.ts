import fs from "node:fs";
import path from "node:path";

const pub = path.join(process.cwd(), "public");

/** URL of a file in /public if it exists, otherwise null. Checked at build time. */
export function optional(file: string): string | null {
  return fs.existsSync(path.join(pub, file)) ? "/" + file : null;
}

/** Every page image in public/notebooks/<folder>, in filename order. */
export function notebookPages(folder: string): string[] {
  const dir = path.join(pub, "notebooks", folder);
  if (!fs.existsSync(dir)) return [];
  return fs
    .readdirSync(dir)
    .filter((f) => /\.(jpe?g|png|webp)$/i.test(f))
    .sort((a, b) => a.localeCompare(b, undefined, { numeric: true }))
    .map((f) => `/notebooks/${folder}/${encodeURIComponent(f)}`);
}
