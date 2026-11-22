import { motion } from "motion/react";

export default function Navbar() {
  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 1, delay: 0.5 }}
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
              <a
                href="#tentang"
                className="text-gray-700 hover:text-black text-sm font-medium"
              >
                Tentang
              </a>
            </div>
          </div>
        </div>
      </div>
    </motion.nav>
  );
}
