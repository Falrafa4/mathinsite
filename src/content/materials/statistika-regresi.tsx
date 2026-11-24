import image from "../../assets/images/regression-linear.png";
import type { Material } from "./types";

export const statistikaRegresi: Material = {
  slug: "statistika-regresi",
  title: "Statistika Regresi",
  status: "draft",
  description: "Jelajahi kerangka materi Statistika Regresi untuk kelas 12 SMK, dari konsep dasar dan rumus regresi hingga penerapan pada machine learning.",
  image: { src: image, width: 600, height: 480 },
  publication: {
    date: "2024-11-23",
    label: "Nov 23, 2024",
    author: "Muhammad Naufal Rafa Al As'ad",
    authorUrl: "https://naufalrafa.my.id",
  },
  sections: [
    { id: "konsep-dasar-statistika-regresi", title: "Konsep dasar statistika regresi" },
    { id: "rumus-perhitungan-regresi", title: "Rumus perhitungan regresi" },
    { id: "penerapan-pada-machine-learning", title: "Penerapan pada machine learning" },
  ],
};
