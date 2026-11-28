import Anchor from "../ui/Anchor";
import AnimatedHeading from "../ui/AnimatedHeading";
import heroImg from "../../assets/images/hero.png";

export default function Hero() {
  return (
    <>
      <header className="sticky top-16 z-10 flex min-h-[calc(100svh-4rem)] items-center justify-center px-6 py-8 md:px-16 lg:px-48">
        <div className="mx-auto max-w-3xl text-center">
          <AnimatedHeading
            as="h1"
            lines={["Belajar Matematika Tanpa Mati-matian. Di Mathree aja!"]}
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
      </header>
      <div className="sticky top-24 z-20 flex w-full justify-center px-6 pb-16 md:px-16 md:pb-24 lg:px-48 bg-[#f9f9f9]">
        <img
          src={heroImg}
          width={1570}
          height={736}
          className="rounded-2xl shadow-sm border border-gray-100 max-w-full h-auto bg-white"
          alt="Hero Preview Matematika"
        />
      </div>
    </>
  );
}
