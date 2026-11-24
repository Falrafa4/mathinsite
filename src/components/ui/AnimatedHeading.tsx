import { motion, useReducedMotion, type Variants } from "motion/react";
import { Fragment } from "react";
import Reveal from "./Reveal";
import { revealEase, revealViewport } from "./revealMotion";

export default function AnimatedHeading({
  as,
  lines,
  className,
  trigger = "inView",
  description,
}: {
  as: "h1" | "h2";
  lines: readonly string[];
  className?: string;
  trigger?: "mount" | "inView";
  description?: string;
}) {
  const reduceMotion = useReducedMotion();
  const Heading = motion[as];
  const onMount = trigger === "mount";
  const wordVariants: Variants = {
    hidden: { opacity: 0, y: onMount ? 20 : 18 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: reduceMotion ? 0 : onMount ? 0.4 : 0.5,
        ease: onMount ? "easeOut" : revealEase,
      },
    },
  };

  return (
    <motion.div
      initial={reduceMotion ? false : "hidden"}
      animate={onMount || reduceMotion ? "visible" : undefined}
      whileInView={!onMount && !reduceMotion ? "visible" : undefined}
      viewport={revealViewport}
    >
      <Heading
        className={className}
        variants={{
          hidden: onMount ? { opacity: 0 } : {},
          visible: {
            opacity: 1,
            transition: { staggerChildren: reduceMotion ? 0 : onMount ? 0.12 : 0.085 },
          },
        }}
      >
        {lines.map((line, lineIndex) => (
          <Fragment key={lineIndex}>
            {lineIndex > 0 && <br />}
            {line.split(" ").map((word, wordIndex) => (
              <Fragment key={wordIndex}>
                {wordIndex > 0 && !onMount && " "}
                <motion.span
                  className={onMount ? "inline-block mr-2" : "inline-block"}
                  variants={wordVariants}
                >
                  {word}
                  {onMount && " "}
                </motion.span>
              </Fragment>
            ))}
          </Fragment>
        ))}
      </Heading>
      {description && (
        <Reveal as="p" delay={0.08} inherit className="mt-3 text-gray-600 text-sm">
          {description}
        </Reveal>
      )}
    </motion.div>
  );
}
