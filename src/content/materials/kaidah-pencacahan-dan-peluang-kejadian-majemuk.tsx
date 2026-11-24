import image from "../../assets/images/peluang.jpg";
import type { Material } from "./types";

export const pencacahanDanPeluang: Material = {
  slug: "kaidah-pencacahan-dan-peluang-kejadian-majemuk",
  title: "Kaidah Pencacahan & Peluang Kejadian Majemuk",
  status: "draft",
  description: "Jelajahi kerangka Kaidah Pencacahan dan Peluang Kejadian Majemuk kelas 12 SMK, dari aturan perkalian hingga peluang majemuk.",
  image: { src: image, width: 6303, height: 4109 },
  sections: [
    { id: "konsep-kaidah-pencacahan-dan-perkalian", title: "Konsep kaidah pencacahan dan perkalian" },
    { id: "metode-dan-rumus-kaidah-pencacahan-dan-perkalian", title: "Metode dan rumus kaidah pencacahan dan perkalian" },
    { id: "peluang-dasar", title: "Peluang dasar" },
    { id: "peluang-kejadian-majemuk", title: "Peluang kejadian majemuk" },
  ],
};
