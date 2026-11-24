import type { ReactNode } from "react";
import { motion, useReducedMotion } from "motion/react";
import { revealEase, revealViewport } from "./revealMotion";

export default function Reveal({
  as = "div",
  children,
  className,
  delay = 0,
  fadeOnly = false,
  inherit = false,
}: {
  as?: "div" | "p" | "blockquote";
  children: ReactNode;
  className?: string;
  delay?: number;
  fadeOnly?: boolean;
  inherit?: boolean;
}) {
  const reduceMotion = useReducedMotion();
  const Element = motion[as];
  const timing = {
    duration: reduceMotion ? 0 : fadeOnly ? 0.6 : 0.46,
    delay: reduceMotion ? 0 : delay,
  };

  return (
    <Element
      initial={reduceMotion ? false : inherit ? undefined : "hidden"}
      animate={reduceMotion ? "visible" : undefined}
      whileInView={inherit || reduceMotion ? undefined : "visible"}
      viewport={revealViewport}
      variants={{
        hidden: { opacity: 0, y: fadeOnly ? 0 : 10 },
        visible: {
          opacity: 1,
          y: 0,
          transition: {
            default: { ...timing, ease: revealEase },
            opacity: { ...timing, ease: [0.3, 0, 0.4, 1] },
          },
        },
      }}
      className={className}
    >
      {children}
    </Element>
  );
}
