import type { ReactNode } from "react";

export interface MaterialSection {
  id: string;
  title: string;
  body?: ReactNode;
}

export interface MaterialPublication {
  date: string;
  label: string;
  author: string;
  authorUrl: string;
}

export const defaultPublication: MaterialPublication = {
  date: "2026-11-28",
  label: "28 Nov 2026",
  author: "Muhammad Naufal Rafa Al As'ad",
  authorUrl: "https://naufalrafa.my.id",
};

export interface Material {
  slug: string;
  title: string;
  status: "draft" | "published";
  description: string;
  hook?: string;
  image: { src: string; width: number; height: number };
  sections: readonly MaterialSection[];
  publication?: MaterialPublication;
}

export function materialPath(slug: string) {
  return `/materi/${slug}`;
}
