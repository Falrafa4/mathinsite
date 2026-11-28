import { matchPath } from "react-router";
import heroImage from "../assets/images/hero.png";
import { materials, materialPath } from "../content/materials";

export const siteOrigin = "https://mathinsite.naufalrafa.my.id";
const homeTitle = "Mathree | Matematika Kelas 12 SMK Semester Ganjil";
const homeDescription = "Mathree adalah situs belajar matematika kelas 12 SMK semester ganjil. Jelajahi Statistika Regresi, Transformasi Fungsi, serta Kaidah Pencacahan dan Peluang.";
const aboutTitle = "Tentang Mathree | Matematika Kelas 12 SMK";
const aboutDescription = "Kenali asal-usul nama Mathree dan latar belakang pembuatannya sebagai tugas pengganti Matematika kelas XII SIJA di SMK Telkom Sidoarjo.";

export const pagePaths = ["/", "/tentang", ...materials.map(({ slug }) => materialPath(slug))];

export function getPageSeo(pathname: string) {
  const isHome = pathname === "/";
  const isAbout = Boolean(matchPath("/tentang", pathname));
  const slug = matchPath("/materi/:slug", pathname)?.params.slug;
  const material = materials.find((entry) => entry.slug === slug);
  const canonicalPath = isHome ? "/" : isAbout ? "/tentang" : material ? materialPath(material.slug) : null;
  const canonical = canonicalPath ? new URL(canonicalPath, siteOrigin).href : null;
  const indexable = isHome || isAbout || material?.status === "published";
  const title = isHome ? homeTitle : isAbout ? aboutTitle : material
    ? `${material.title} | Mathree`
    : "404 – Halaman tidak ditemukan | Mathree";
  const description = isHome ? homeDescription : isAbout ? aboutDescription : material?.description;
  const tags: { name: "meta" | "link" | "script"; attrs: Record<string, string>; content?: string }[] = [];

  if (!indexable) tags.push({ name: "meta", attrs: { name: "robots", content: "noindex" } });
  if (canonical && description) {
    tags.push(
      { name: "link", attrs: { rel: "canonical", href: canonical } },
      { name: "meta", attrs: { name: "description", content: description } },
      { name: "meta", attrs: { property: "og:site_name", content: "Mathree" } },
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
      content: JSON.stringify({ "@context": "https://schema.org", "@type": "WebSite", name: "Mathree", url: canonical }).replaceAll("<", "\\u003c"),
    });
  }

  return { title, canonical, indexable, tags };
}
