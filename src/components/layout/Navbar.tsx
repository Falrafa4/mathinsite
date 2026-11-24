import { motion, useReducedMotion } from "motion/react";
import Anchor from "../ui/Anchor";

export default function Navbar() {
  const reduceMotion = useReducedMotion();

  return (
    <motion.nav
      initial={reduceMotion ? false : { y: -100 }}
      animate={{ y: 0 }}
      transition={reduceMotion ? { duration: 0 } : { duration: 1, delay: 0.5 }}
      className="sticky top-0 z-50 bg-[#f9f9f9]/90 backdrop-blur-xs border-b border-gray-200"
    >
      <div className="mx-auto px-6 md:px-16 lg:px-48">
        <div className="flex items-center justify-between h-16">
          <div className="shrink-0">
            <h4 className="font-serif">
              <a href="#">MathinSite</a>
            </h4>
          </div>
          <div>
            <div className="flex items-baseline space-x-4">
              <Anchor href="#tentang">Tentang</Anchor>
            </div>
          </div>
        </div>
      </div>
    </motion.nav>
  );
}
