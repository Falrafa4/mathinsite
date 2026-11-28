import { useLayoutEffect, useRef, useState } from "react";
import type { Material } from "../../content/materials/types";

interface Entry {
  id: string;
  title: string;
  children: { id: string; title: string }[];
}

function headingText(heading: HTMLElement) {
  const copy = heading.cloneNode(true) as HTMLElement;
  copy.querySelectorAll(".katex").forEach((math) => {
    math.replaceWith(math.querySelector("annotation")?.textContent ?? math.textContent ?? "");
  });
  return copy.textContent?.replace(/\s+/g, " ").trim() ?? "";
}

export default function ArticleContents({ material }: { material: Material }) {
  const [entries, setEntries] = useState<Entry[]>(() =>
    material.sections.map(({ id, title }) => ({ id, title, children: [] })),
  );
  const [activeId, setActiveId] = useState("");
  const navRef = useRef<HTMLElement>(null);

  useLayoutEffect(() => {
    const entries: Entry[] = material.sections.map(({ id, title }) => {
      const section = document.getElementById(id);
      const used = new Map<string, number>();
      const children = Array.from(section?.querySelectorAll<HTMLElement>("h3") ?? []).map((heading) => {
        const text = headingText(heading);
        const slug = text.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
        const count = (used.get(slug) ?? 0) + 1;
        used.set(slug, count);
        heading.id = id + "--" + slug + (count > 1 ? "-" + count : "");
        heading.classList.add("scroll-mt-24");
        heading.tabIndex = -1;
        return { id: heading.id, title: text };
      });
      return { id, title, children };
    });
    const targets = entries.flatMap((entry) => [
      document.getElementById(entry.id),
      ...entry.children.map(({ id }) => document.getElementById(id)),
    ]).filter((element): element is HTMLElement => element !== null);

    let frame = 0;
    function updateActive() {
      frame = 0;
      let active = "";
      for (const target of targets) {
        if (target.getBoundingClientRect().top > 128) break;
        active = target.id;
      }
      setActiveId(active);
    }
    function scheduleUpdate() {
      if (!frame) frame = requestAnimationFrame(updateActive);
    }
    const setup = requestAnimationFrame(() => {
      setEntries(entries);
      const hash = window.location.hash.slice(1);
      if (entries.some((entry) => entry.children.some(({ id }) => id === hash))) {
        document.getElementById(hash)?.scrollIntoView({ behavior: "instant" });
      }
      updateActive();
    });
    window.addEventListener("scroll", scheduleUpdate, { passive: true });
    window.addEventListener("resize", scheduleUpdate);
    return () => {
      cancelAnimationFrame(setup);
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", scheduleUpdate);
      window.removeEventListener("resize", scheduleUpdate);
    };
  }, [material]);

  useLayoutEffect(() => {
    const nav = navRef.current;
    if (!nav || getComputedStyle(nav).position !== "sticky") return;
    const active = nav.querySelector<HTMLElement>('[aria-current="location"]');
    if (!active) return;
    const bounds = nav.getBoundingClientRect();
    const link = active.getBoundingClientRect();
    if (link.top < bounds.top) nav.scrollTop -= bounds.top - link.top;
    else if (link.bottom > bounds.bottom) nav.scrollTop += link.bottom - bounds.bottom;
  }, [activeId]);

  function link(id: string, title: string, parentActive = false) {
    const active = id === activeId;
    return (
      <a
        href={"#" + id}
        aria-current={active ? "location" : undefined}
        className={"block py-1 text-sm leading-relaxed transition-colors hover:text-black focus-visible:text-black " +
          (active || parentActive ? "font-medium text-black" : "text-black/50")}
      >
        {title}
      </a>
    );
  }

  return (
    <nav ref={navRef} aria-labelledby="daftar-isi" className="mt-10 border-y border-gray-200 py-6 lg:sticky lg:top-24 lg:col-start-1 lg:row-start-1 lg:row-span-3 lg:mt-0 lg:max-h-[calc(100dvh-7rem)] lg:self-start lg:overflow-y-auto lg:border-y-0 lg:border-r lg:py-0 lg:pr-6">
      <h2 id="daftar-isi">Daftar Isi</h2>
      <ol className="mt-3 space-y-2">
        {entries.map(({ id, title, children }) => (
          <li key={id}>
            {link(id, title, children.some((child) => child.id === activeId))}
            {children.length > 0 && (
              <ol className="ml-2 border-l border-gray-200 pl-3">
                {children.map((child) => <li key={child.id}>{link(child.id, child.title)}</li>)}
              </ol>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}
