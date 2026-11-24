import { motion, useReducedMotion } from "motion/react";
import avatarImg from "../../assets/images/me.jpeg";
import Reveal from "../ui/Reveal";
import { revealViewport } from "../ui/revealMotion";

export default function Quote() {
  const reduceMotion = useReducedMotion();

  return (
    <section className="bg-[#111111] text-white py-20! md:py-40! px-6 md:px-16 lg:px-48">
      <motion.div
        className="max-w-2xl mx-auto text-center"
        initial={reduceMotion ? false : "hidden"}
        whileInView={reduceMotion ? undefined : "visible"}
        viewport={revealViewport}
      >
        <Reveal as="blockquote" inherit className="home-quote max-w-md mx-auto text-gray-100">
          “Hidup itu seperti matematika, selalu ada cara lain untuk menyelesaikan
          masalah.”
        </Reveal>
        <Reveal fadeOnly inherit delay={0.1} className="mt-8 flex flex-col items-center">
          <img
            src={avatarImg}
            alt="Muhammad Naufal Rafa Al As'ad"
            className="w-12 h-12 rounded-full object-cover border border-gray-700 mb-3 shadow"
          />
          <p className="text-white text-xs md:text-sm font-medium">
            Muhammad Naufal Rafa Al As&apos;ad
          </p>
          <p className="text-gray-400 text-xs mt-0.5">Pengembang Situs</p>
        </Reveal>
      </motion.div>
    </section>
  );
}
