// Injects the server-rendered app into dist/index.html so the page has real
// content before JavaScript runs (faster first paint, crawlable, works without JS).
import { readFile, writeFile, rm } from "node:fs/promises";
import { fileURLToPath, pathToFileURL } from "node:url";
import { dirname, join } from "node:path";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const { render } = await import(pathToFileURL(join(root, "dist-ssr/entry-server.js")).href);
const file = join(root, "dist/index.html");
const html = await readFile(file, "utf8");
const marker = '<div id="root"></div>';
if (!html.includes(marker)) throw new Error("Root marker not found in dist/index.html");
await writeFile(file, html.replace(marker, `<div id="root">${render()}</div>`));
await rm(join(root, "dist-ssr"), { recursive: true, force: true });
console.log("Prerendered dist/index.html");
