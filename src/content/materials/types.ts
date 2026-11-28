import type { ReactNode } from "react";

export interface MaterialSection {
  id: string;
  title: string;
  body?: ReactNode;
}

export interface Material {
  slug: string;
  title: string;
  status: "draft" | "published";
  description: string;
  hook?: string;
  image: { src: string; width: number; height: number };
  sections: readonly MaterialSection[];
  publication?: { date: string; label: string; author: string; authorUrl: string };
}

export function materialPath(slug: string) {
  return `/materi/${slug}`;
}
