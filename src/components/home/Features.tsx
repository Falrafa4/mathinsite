import { Asterisk } from "lucide-react";
import AnimatedHeading from "../ui/AnimatedHeading";
import Reveal from "../ui/Reveal";

export default function Features() {
  return (
    <section className="bg-white">
      <div className="text-center max-w-2xl mx-auto">
        <Asterisk className="w-5 h-5 mx-auto mb-3 text-gray-800" />
        <AnimatedHeading
          as="h2"
          lines={["Mathree: Situs Matematika", "Terpadu"]}
          className="section-heading"
          description="Yang dikhususkan untuk siswa SMK kelas XII semester Ganjil"
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-12 mt-16 max-w-5xl mx-auto">
        <Reveal>
          <Asterisk className="w-4 h-4 mb-3 text-gray-800" />
          <h3 className="feature-title text-gray-900 mb-2">
            Akses Materi Secara Gratis
          </h3>
          <p className="text-gray-600 text-sm leading-relaxed">
            Dapatkan akses materi pembelajaran dengan cepat secara gratis.
          </p>
        </Reveal>

        <Reveal>
          <Asterisk className="w-4 h-4 mb-3 text-gray-800" />
          <h3 className="feature-title text-gray-900 mb-2">
            Bahasa Mudah Dipahami
          </h3>
          <p className="text-gray-600 text-sm leading-relaxed">
            Penjelasan materi yang mudah dipahami
          </p>
        </Reveal>

        <Reveal>
          <Asterisk className="w-4 h-4 mb-3 text-gray-800" />
          <h3 className="feature-title text-gray-900 mb-2">
            Contoh Soal dan Simulasi Interaktif
          </h3>
          <p className="text-gray-600 text-sm leading-relaxed">
            Pelajari rumus, contoh soal beserta pembahasannya, dan coba langsung
            simulasi grafik interaktif di setiap materi.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
