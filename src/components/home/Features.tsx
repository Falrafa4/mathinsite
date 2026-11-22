import { Asterisk } from "lucide-react";

export default function Features() {
  return (
    <section className="bg-white">
      <div className="text-center max-w-2xl mx-auto">
        <Asterisk className="w-5 h-5 mx-auto mb-3 text-gray-800" />
        <h1 className="text-2xl md:text-3xl lg:text-4xl">
          MathianSite: Situs Matematika
          <br />
          Terpadu
        </h1>
        <p className="mt-3 text-gray-600 text-sm">
          Yang dikhususkan untuk siswa SMK kelas XII semester Ganjil
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-12 mt-16 max-w-5xl mx-auto">
        <div>
          <Asterisk className="w-4 h-4 mb-3 text-gray-800" />
          <h4 className="text-base font-semibold text-gray-900 mb-2">
            Akses Materi Secara Gratis
          </h4>
          <p className="text-gray-600 text-sm leading-relaxed">
            Dapatkan akses materi pembelajaran dengan cepat secara gratis.
          </p>
        </div>

        <div>
          <Asterisk className="w-4 h-4 mb-3 text-gray-800" />
          <h4 className="text-base font-semibold text-gray-900 mb-2">
            Bahasa Mudah Dipahami
          </h4>
          <p className="text-gray-600 text-sm leading-relaxed">
            Penjelasan materi yang mudah dipahami
          </p>
        </div>

        <div>
          <Asterisk className="w-4 h-4 mb-3 text-gray-800" />
          <h4 className="text-base font-semibold text-gray-900 mb-2">
            Akses ke Modul dan Latihan Soal
          </h4>
          <p className="text-gray-600 text-sm leading-relaxed">
            Dapatkan modul-modul penjelasan serta latihan-latihan soal yang dapat
            diunduh secara gratis pula.
          </p>
        </div>
      </div>
    </section>
  );
}
