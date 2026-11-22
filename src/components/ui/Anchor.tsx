import { Link } from "react-router";
import React from "react";

interface AnchorProps {
  href: string;
  children: React.ReactNode;
  isButton?: boolean;
  target?: React.HTMLAttributeAnchorTarget;
}

export default function Anchor({
  href,
  children,
  isButton = false,
  target,
}: AnchorProps) {
  const classname = isButton
    ? "bg-black hover:bg-black/80 text-white text-xs py-2 px-4 rounded"
    : "text-gray-700 hover:text-black text-sm font-medium";

  const isExternal = /^https?:\/\//.test(href);
  const isAnchor = href.startsWith("#");
  const isNewTab = target === "_blank";

  if (isExternal) {
    return (
      <a
        href={href}
        className={classname}
        target={target}
        rel={isNewTab ? "noopener noreferrer" : undefined}
      >
        {children}
      </a>
    );
  }

  if (isAnchor) {
    return (
      <a href={href} className={classname}>
        {children}
      </a>
    );
  }

  return (
    <Link to={href} target={target} className={classname}>
      {children}
    </Link>
  );
}
