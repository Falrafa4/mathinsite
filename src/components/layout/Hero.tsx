import Anchor from "../ui/Anchor";
import AnimatedHeading from "../ui/AnimatedHeading";
import heroImg from "../../assets/images/hero.png";

export default function Hero() {
  return (
    <header className="px-6 md:px-16 lg:px-48 py-16 md:py-24 space-y-12 md:space-y-16">
      <div className="sticky top-40 py-40 z-10 mx-auto max-w-3xl text-center">
        <AnimatedHeading
          as="h1"
          lines={["Belajar Matematika Tanpa Mati-matian. Di MathinSite aja!"]}
          trigger="mount"
          className="max-w-xl mx-auto text-3xl md:text-4xl lg:text-5xl leading-tight"
        />
        <p className="mt-3 mb-6 text-gray-600">
          Belajar matematika kelas 12 SMK semester ganjil melalui tiga topik: Statistika Regresi, Transformasi Fungsi, serta Kaidah Pencacahan dan Peluang Kejadian Majemuk.
        </p>
        <Anchor href="#materi" isButton={true}>
          Pelajari Lebih Lanjut
        </Anchor>
      </div>
      <div className="sticky z-20 w-full flex justify-center">
        <img
          src={heroImg}
          width={1570}
          height={736}
          className="rounded-2xl shadow-sm border border-gray-100 max-w-full h-auto"
          alt="Hero Preview Matematika"
        />
      </div>
    </header>
  );
}
