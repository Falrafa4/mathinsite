import { Asterisk } from "lucide-react";
import regressionImg from "../../assets/images/regression-linear.png";
import transformasiImg from "../../assets/images/transformasi.png";
import peluangImg from "../../assets/images/peluang.jpg";
import CardRoadmap from "./CardRoadmap";
import AnimatedHeading from "../ui/AnimatedHeading";

const roadmapData = [
  {
    title: "Statistika Regresi",
    materials: [
      "Konsep dasar statistika regresi",
      "Rumus perhitungan regresi",
      "Penerapan pada machine learning",
    ],
    imageSrc: regressionImg,
    imageAlt: "Statistika Regresi",
    isImageLeft: false,
    link: "/materi/statistika-regresi",
  },
  {
    title: "Transformasi Fungsi",
    materials: [
      "Translasi (Perpindahan)",
      "Refleksi (Pencerminan)",
      "Rotasi (Perputaran)",
      "Dilatasi (Pelebaran/penyempitan)",
      "Penerapan dalam kehidupan sehari-hari",
    ],
    imageSrc: transformasiImg,
    imageAlt: "Transformasi Fungsi",
    isImageLeft: true,
    link: "/materi/transformasi-fungsi",
  },
  {
    title: "Kaidah Pencacahan & Peluang Kejadian Majemuk",
    materials: [
      "Konsep kaidah pencacahan dan perkalian",
      "Metode dan rumus kaidah pencacahan dan perkalian",
      "Peluang dasar",
      "Peluang kejadian majemuk",
    ],
    imageSrc: peluangImg,
    imageAlt: "Kaidah Pencacahan & Peluang Kejadian Majemuk",
    isImageLeft: false,
    link: "/materi/kaidah-pencacahan-dan-peluang-kejadian-majemuk",
  },
];

export default function Roadmap() {
  return (
    <section id="materi" className="space-y-16">
      <div className="text-center max-w-2xl mx-auto">
        <Asterisk className="w-6 h-6 mx-auto mb-1 text-gray-800" />
        <AnimatedHeading
          as="h2"
          lines={["Roadmap Materi XII SMK Semester Ganjil"]}
          className="section-heading"
          description="Baca materi dengan detail dan lengkap yang telah kami sediakan"
        />
      </div>

      <div className="space-y-16 md:space-y-24 max-w-5xl mx-auto">
        {roadmapData.map((card, index) => (
          <CardRoadmap
            key={index}
            title={card.title}
            materials={card.materials}
            imageSrc={card.imageSrc}
            imageAlt={card.imageAlt}
            isImageLeft={card.isImageLeft}
            link={card.link}
          />
        ))}
      </div>
    </section>
  );
}
