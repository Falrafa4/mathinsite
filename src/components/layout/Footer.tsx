import Link from "../ui/Link";

export default function Footer() {
  return (
    <div className="px-48 py-16 space-y-5 text-sm border-t border-gray-200">
      <div className="flex justify-between items-center">
        <div>
          <p className="font-semibold">MathianSite</p>
          <p className="text-gray-600">
            Situs pembelajaran matematika SMK kelas XII semester ganjil
          </p>
        </div>
        <div>
          <p className="font-medium mb-3">Navigasi Halaman</p>
          <div className="flex flex-col links gap-1">
            <Link href="#">
              Tentang
            </Link>
            <Link href="#">
              Statistika Regresi
            </Link>
          </div>
        </div>
      </div>
      <div className="text-gray-600">
        &copy; {new Date().getFullYear()} My Website. All rights reserved.
      </div>
    </div>
  );
}
