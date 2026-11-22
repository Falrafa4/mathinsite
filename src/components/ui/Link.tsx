import React from "react";

export default function Link({
  href,
  children,
  isButton = false,
}: {
  href: string;
  children: React.ReactNode;
  isButton?: boolean;
}) {
  return (
    <a
      href={href}
      className={
        isButton
          ? "bg-black hover:bg-black/80 text-white text-xs py-2 px-4 rounded"
          : "text-gray-700 hover:text-black text-sm font-medium"
      }
    >
      {children}
    </a>
  );
}
