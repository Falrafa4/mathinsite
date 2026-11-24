import { mkdir, readFile, writeFile } from "node:fs/promises";
import { dirname, join } from "node:path";
import { getPageSeo, pagePaths, renderPage, siteOrigin } from "../dist-ssr/entry-prerender.js";

const escape = (value) => value.replace(/[&<>"']/g, (character) => ({
  "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;",
})[character]);

const template = await readFile("dist/index.html", "utf8");
if (!template.includes("<!--page-seo-->") || !template.includes("<!--page-content-->")) {
  throw new Error("Penanda prerender tidak ditemukan di dist/index.html.");
}
const vercel = JSON.parse(await readFile("vercel.json", "utf8"));
const expectedRoutes = pagePaths.map((path) => ({
  src: path === "/" ? "^/$" : `^${path}/?$`,
  dest: path === "/" ? "/index.html" : `${path}.html`,
}));

const actualRoutes = vercel.routes.filter(({ dest }) => dest?.startsWith("/materi/") || dest === "/index.html");
if (expectedRoutes.length !== actualRoutes.length || expectedRoutes.some(({ src, dest }) =>
  !actualRoutes.some((route) => route.src === src && route.dest === dest))) {
  throw new Error("Daftar rute SEO dan vercel.json tidak cocok.");
}

for (const pathname of [...pagePaths, "/404"]) {
  const { title, tags } = getPageSeo(pathname);
  const head = [
    `<title>${escape(title)}</title>`,
    ...tags.map(({ name, attrs, content }) => {
      const attributes = Object.entries(attrs).map(([key, value]) => `${key}="${escape(value)}"`).join(" ");
      const tag = `<${name} data-page-seo ${attributes}>`;
      return name === "script" ? `${tag}${content}</script>` : tag;
    }),
  ].join("\n    ");
  const html = template
    .replace("<!--page-seo-->", () => head)
    .replace("<!--page-content-->", () => renderPage(pathname));
  const file = join("dist", pathname === "/" ? "index.html" : `${pathname.slice(1)}.html`);
  await mkdir(dirname(file), { recursive: true });
  await writeFile(file, html);
}

const sitemap = pagePaths
  .map(getPageSeo)
  .filter(({ indexable }) => indexable)
  .map(({ canonical }) => `  <url><loc>${escape(canonical)}</loc></url>`)
  .join("\n");
await writeFile("dist/sitemap.xml", `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${sitemap}\n</urlset>\n`);
await writeFile("dist/robots.txt", `User-agent: *\nAllow: /\n\nSitemap: ${siteOrigin}/sitemap.xml\n`);
