import Link from "../ui/Link";
import heroImg from "../../assets/images/hero.png";

export default function Hero() {
  return (
    <header className="px-48 py-24 space-y-16">
      <div className="mx-auto px-48 text-center">
        <h1 className="leading-tight">Belajar Matematika Tanpa Mati-matian.<br />Di MathianSite aja!</h1>
        <p className="mt-2 mb-4">
          Situs Pembelajaran Materi Matematika kelas XII SMK Semester Ganjil
        </p>
        <Link href="#" isButton={true}>
          Pelajari Lebih Lanjut
        </Link>
      </div>
      <img src={heroImg} className="rounded-2xl shadow" alt="Hero" />
    </header>
  );
}
