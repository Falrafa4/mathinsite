import Anchor from "../ui/Anchor";
import heroImg from "../../assets/images/hero.png";
import { motion } from "motion/react";
import { Link } from "react-router";

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.12, // Jeda antar kata (dalam detik)
    },
  },
};

const wordVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.4, ease: "easeOut" },
  },
};

const words = [
  "Belajar",
  "Matematika",
  "Tanpa",
  "Mati-matian.",
  "Di",
  "MathinSite",
  "aja!",
];

export default function Hero() {
  return (
    <header className="px-6 md:px-16 lg:px-48 py-16 md:py-24 space-y-12 md:space-y-16">
      <div className="sticky top-40 py-40 z-10 mx-auto max-w-3xl text-center">
        <motion.h1
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="max-w-xl mx-auto text-3xl md:text-4xl lg:text-5xl leading-tight"
        >
          {words.map((word, index) => (
            <motion.span
              key={index}
              variants={wordVariants}
              className="inline-block mr-2"
            >
              {word}{" "}
            </motion.span>
          ))}
        </motion.h1>
        <p className="mt-3 mb-6 text-gray-600">
          Situs Pembelajaran Materi Matematika kelas XII SMK Semester Ganjil
        </p>
        <Anchor href="#materi" isButton={true}>
          Pelajari Lebih Lanjut
        </Anchor>
      </div>
      <div className="sticky z-20 w-full flex justify-center">
        <img
          src={heroImg}
          className="rounded-2xl shadow-sm border border-gray-100 max-w-full h-auto"
          alt="Hero Preview Matematika"
        />
      </div>
    </header>
  );
}
