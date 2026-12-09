import { cp, mkdir, readFile, readdir, rm, writeFile, access } from "node:fs/promises";
import path from "node:path";
import { SITE } from "../src/content";
import workspace from "../src/assets/workspace.asset.json";
const candidates = ["dist/client", ".output/public"];
let source = "";
for (const candidate of candidates) {
  try {
    await access(path.join(candidate, "index.html"));
    source = candidate;
    break;
  } catch {}
}
if (!source) throw new Error("Chybí předrenderovaný index.html. Zkontrolujte build.");
const destination = "pages-dist";
await rm(destination, { recursive: true, force: true });
await mkdir(destination, { recursive: true });
await cp(source, destination, { recursive: true });
// The generated illustration is also supplied as a portable public file for GitHub Pages.
await cp("public/workspace.webp", path.join(destination, "workspace.webp"));
async function rewrite(directory: string) {
  for (const entry of await readdir(directory, { withFileTypes: true })) {
    const file = path.join(directory, entry.name);
    if (entry.isDirectory()) await rewrite(file);
    else if (/\.(html|js|css)$/.test(entry.name)) {
      let text = await readFile(file, "utf8");
      text = text.replaceAll(workspace.url, "./workspace.webp").replaceAll("/assets/", "./assets/");
      if (entry.name.endsWith(".js")) {
        // Start hydration overrides router basepath with its compile-time empty value.
        text = text.replaceAll(
          "basepath:``,serializationAdapters:",
          "basepath:(location.pathname.replace(/\\/index\\.html$/,`/`).replace(/\\/$/,``)||`/`),serializationAdapters:",
        );
      }
      if (entry.name.endsWith(".html"))
        text = text
          .replace("<head>", '<head><meta name="static-pages" content="true"/>')
          .replace(/((?:src|href)=['"])\/assets\//g, "$1./assets/")
          .replace(/((?:src|href)=['"])\/favicon.svg/g, "$1./favicon.svg");
      await writeFile(file, text);
    }
  }
}
await rewrite(destination);
await writeFile(path.join(destination, ".nojekyll"), "");
if (SITE.domain) {
  const url = new URL(SITE.domain);
  await writeFile(path.join(destination, "CNAME"), url.hostname + "\n");
  await writeFile(
    path.join(destination, "sitemap.xml"),
    `<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"><url><loc>${url.href.replaceAll("&", "&amp;")}</loc></url></urlset>`,
  );
  await writeFile(
    path.join(destination, "robots.txt"),
    `User-agent: *\nAllow: /\nSitemap: ${new URL("sitemap.xml", url).href}\n`,
  );
} else {
  await rm(path.join(destination, "CNAME"), { force: true });
  console.log("Doména není nastavena: CNAME a sitemap se doplní po zadání veřejné URL.");
}
console.log(`Statický web připraven: ${destination}`);
