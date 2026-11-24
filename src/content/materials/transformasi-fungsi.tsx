import image from "../../assets/images/transformasi.png";
import type { Material } from "./types";

export const transformasiFungsi: Material = {
  slug: "transformasi-fungsi",
  title: "Transformasi Fungsi",
  status: "draft",
  description: "Jelajahi kerangka Transformasi Fungsi kelas 12 SMK yang mencakup translasi, refleksi, rotasi, dilatasi, dan penerapannya.",
  image: { src: image, width: 389, height: 310 },
  sections: [
    { id: "translasi", title: "Translasi (Perpindahan)" },
    { id: "refleksi", title: "Refleksi (Pencerminan)" },
    { id: "rotasi", title: "Rotasi (Perputaran)" },
    { id: "dilatasi", title: "Dilatasi (Pelebaran/penyempitan)" },
    { id: "penerapan-dalam-kehidupan-sehari-hari", title: "Penerapan dalam kehidupan sehari-hari" },
  ],
};
