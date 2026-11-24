import { useLayoutEffect } from "react";
import { useLocation } from "react-router";
import { getPageSeo } from "./site";

export default function PageMetadata() {
  const { pathname } = useLocation();

  useLayoutEffect(() => {
    const { title, tags } = getPageSeo(pathname);
    document.title = title;
    document.head.querySelectorAll("[data-page-seo]").forEach((tag) => tag.remove());

    for (const { name, attrs, content } of tags) {
      const tag = document.createElement(name);
      tag.setAttribute("data-page-seo", "");
      for (const [key, value] of Object.entries(attrs)) tag.setAttribute(key, value);
      if (content) tag.textContent = content;
      document.head.append(tag);
    }
  }, [pathname]);

  return null;
}
