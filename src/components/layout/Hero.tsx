import Anchor from "../ui/Anchor";
import AnimatedHeading from "../ui/AnimatedHeading";
import heroImg from "../../assets/images/hero.png";

export default function Hero() {
  return (
    <>
      <header className="sticky top-16 z-10 flex min-h-[calc(100svh-4rem)] items-center justify-center page-x py-8">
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
      <div className="sticky top-24 z-20 flex w-full justify-center page-x pb-16 md:pb-24 bg-surface">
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
