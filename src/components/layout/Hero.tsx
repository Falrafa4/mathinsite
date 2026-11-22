import Link from "../ui/Link";

export default function Hero() {
  return (
    <header>
      <div className="mx-auto px-48 text-center">
        <h1 className="leading-tight">Belajar Matematika Tanpa Mati-matian.<br />Di MathianSite aja!</h1>
        <p className="my-2">
          Situs Pembelajaran Materi Matematika kelas XII SMK Semester Ganjil
        </p>
        <Link href="#" isButton={true}>
          Pelajari Lebih Lanjut
        </Link>
      </div>
    </header>
  );
}
