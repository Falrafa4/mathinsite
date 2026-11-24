import { matchPath } from "react-router";
import heroImage from "../assets/images/hero.png";
import { materials, materialPath } from "../content/materials";

export const siteOrigin = "https://mathinsite.naufalrafa.my.id";
const homeTitle = "MathinSite | Matematika Kelas 12 SMK Semester Ganjil";
const homeDescription = "MathinSite adalah situs belajar matematika kelas 12 SMK semester ganjil. Jelajahi Statistika Regresi, Transformasi Fungsi, serta Kaidah Pencacahan dan Peluang.";

export const pagePaths = ["/", ...materials.map(({ slug }) => materialPath(slug))];

export function getPageSeo(pathname: string) {
  const isHome = pathname === "/";
  const slug = matchPath("/materi/:slug", pathname)?.params.slug;
  const material = materials.find((entry) => entry.slug === slug);
  const canonical = isHome || material
    ? new URL(material ? materialPath(material.slug) : "/", siteOrigin).href
    : null;
  const indexable = isHome || material?.status === "published";
  const title = isHome ? homeTitle : material
    ? `${material.title} | MathinSite`
    : "404 – Halaman tidak ditemukan | MathinSite";
  const description = isHome ? homeDescription : material?.description;
  const tags: { name: "meta" | "link" | "script"; attrs: Record<string, string>; content?: string }[] = [];

  if (!indexable) tags.push({ name: "meta", attrs: { name: "robots", content: "noindex" } });
  if (canonical && description) {
    tags.push(
      { name: "link", attrs: { rel: "canonical", href: canonical } },
      { name: "meta", attrs: { name: "description", content: description } },
      { name: "meta", attrs: { property: "og:site_name", content: "MathinSite" } },
      { name: "meta", attrs: { property: "og:locale", content: "id_ID" } },
      { name: "meta", attrs: { property: "og:type", content: material ? "article" : "website" } },
      { name: "meta", attrs: { property: "og:title", content: title } },
      { name: "meta", attrs: { property: "og:description", content: description } },
      { name: "meta", attrs: { property: "og:url", content: canonical } },
      { name: "meta", attrs: { property: "og:image", content: new URL(material?.image.src ?? heroImage, siteOrigin).href } },
    );
  }
  if (isHome) {
    tags.push({
      name: "script",
      attrs: { type: "application/ld+json" },
      content: JSON.stringify({ "@context": "https://schema.org", "@type": "WebSite", name: "MathinSite", url: canonical }).replaceAll("<", "\\u003c"),
    });
  }

  return { title, canonical, indexable, tags };
}
