import { Asterisk, Check } from "lucide-react";
import regressionImg from "../../assets/images/regression-linear.png";
import transformasiImg from "../../assets/images/transformasi.png";
import peluangImg from "../../assets/images/peluang.jpg";
import CardRoadmap from "./CardRoadmap";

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
        <h1 className="text-2xl md:text-3xl lg:text-4xl">
          Roadmap Materi XII SMK Semester Ganjil
        </h1>
        <p className="mt-3 text-gray-600 text-sm">
          Baca materi dengan detail dan lengkap yang telah kami sediakan
        </p>
      </div>

      <div className="space-y-16 md:space-y-24 max-w-5xl mx-auto">
        {/* Card 1: Statistika Regresi */}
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

        {/* Card 2: Transformasi Fungsi (Alternating: image left, text right) */}
        {/* <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-16 items-center">
          <div className="order-2 md:order-1 bg-white rounded-2xl p-6 shadow-sm border border-gray-100 flex items-center justify-center">
            <img
              src={transformasiImg}
              alt="Transformasi Fungsi"
              className="max-h-72 w-auto object-contain"
            />
          </div>
          <div className="order-1 md:order-2">
            <Asterisk className="w-5 h-5 mb-1 text-gray-800" />
            <h3 className="text-xl md:text-2xl mb-4 font-serif">
              Transformasi Fungsi
            </h3>
            <ul className="space-y-2 text-sm text-gray-700">
              <li className="flex items-start gap-2">
                <Check className="w-4 h-4 text-gray-700 shrink-0 mt-0.5" />
                <span>Translasi (Perpindahan)</span>
              </li>
              <li className="flex items-start gap-2">
                <Check className="w-4 h-4 text-gray-700 shrink-0 mt-0.5" />
                <span>Refleksi (Pencerminan)</span>
              </li>
              <li className="flex items-start gap-2">
                <Check className="w-4 h-4 text-gray-700 shrink-0 mt-0.5" />
                <span>Rotasi (Perputaran)</span>
              </li>
              <li className="flex items-start gap-2">
                <Check className="w-4 h-4 text-gray-700 shrink-0 mt-0.5" />
                <span>Dilatasi (Pelebaran/penyempitan)</span>
              </li>
              <li className="flex items-start gap-2">
                <Check className="w-4 h-4 text-gray-700 shrink-0 mt-0.5" />
                <span>Penerapan dalam kehidupan sehari-hari</span>
              </li>
            </ul>
          </div>
        </div> */}

        {/* Card 3: Kaidah Pencacahan & Peluang Kejadian Majemuk */}
        {/* <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-16 items-center">
          <div>
            <Asterisk className="w-5 h-5 mb-1 text-gray-800" />
            <h3 className="text-xl md:text-2xl mb-4 font-serif">
              Kaidah Pencacahan &amp; Peluang Kejadian Majemuk
            </h3>
            <ul className="space-y-2 text-sm text-gray-700">
              <li className="flex items-start gap-2">
                <Check className="w-4 h-4 text-gray-700 shrink-0 mt-0.5" />
                <span>Konsep kaidah pencacahan dan perkalian</span>
              </li>
              <li className="flex items-start gap-2">
                <Check className="w-4 h-4 text-gray-700 shrink-0 mt-0.5" />
                <span>Metode dan rumus kaidah pencacahan dan perkalian</span>
              </li>
              <li className="flex items-start gap-2">
                <Check className="w-4 h-4 text-gray-700 shrink-0 mt-0.5" />
                <span>Peluang dasar</span>
              </li>
              <li className="flex items-start gap-2">
                <Check className="w-4 h-4 text-gray-700 shrink-0 mt-0.5" />
                <span>Peluang kejadian majemuk</span>
              </li>
            </ul>
          </div>
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 flex items-center justify-center w-fit">
            <img
              src={peluangImg}
              alt="Kaidah Pencacahan & Peluang Kejadian Majemuk"
              className="max-h-72 w-fit object-contain rounded-lg"
            />
          </div>
        </div> */}
      </div>
    </section>
  );
}
