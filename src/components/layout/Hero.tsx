import Link from "../ui/Link";
import heroImg from "../../assets/images/hero.png";

export default function Hero() {
  return (
    <header className="px-6 md:px-16 lg:px-48 py-16 md:py-24 space-y-12 md:space-y-16">
      <div className="mx-auto max-w-3xl text-center">
        <h1 className="text-3xl md:text-4xl lg:text-5xl leading-tight">
          Belajar Matematika Tanpa Mati-matian.
          <br />
          Di MathianSite aja!
        </h1>
        <p className="mt-3 mb-6 text-gray-600">
          Situs Pembelajaran Materi Matematika kelas XII SMK Semester Ganjil
        </p>
        <Link href="#materi" isButton={true}>
          Pelajari Lebih Lanjut
        </Link>
      </div>
      <div className="w-full flex justify-center">
        <img
          src={heroImg}
          className="rounded-2xl shadow-sm border border-gray-100 max-w-full h-auto"
          alt="Hero Preview Matematika"
        />
      </div>
    </header>
  );
}
