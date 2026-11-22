import { Link } from "react-router";

export default function Articles() {
  return (
    <section className="py-16 md:py-20 px-6 md:px-16 lg:px-48">
      <div className="max-w-5xl mx-auto">
        <h3 className="mb-4 text-left">
          Read, Analyze, Calculate.
        </h3>
        <h2 className="text-left font-serif text-2xl md:text-3xl text-gray-900">
          Daftar Materi Matematika XII SMK Ganjil
        </h2>

        <div className="border-t border-b border-gray-200 py-6 mt-8 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <Link
              href="#"
              className="text-gray-900 font-medium text-base hover:text-black hover:underline"
            >
              Halo Dunia!
            </Link>
          </div>
          <div className="text-xs text-gray-500 sm:text-right space-y-0.5">
            <p>
              Nov 22, 2024 — by{" "}
              <a href="#" className="text-gray-700 hover:underline">
                Muhammad Naufal Rafa Al As&apos;ad
              </a>
            </p>
            <p>
              in{" "}
              <a href="#" className="hover:underline">
                Tidak Dikategorikan
              </a>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
