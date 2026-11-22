export default function Footer() {
  return (
    <footer
      id="tentang"
      className="px-6 md:px-16 lg:px-48 py-16 space-y-12 text-sm border-t border-gray-200 bg-[#f9f9f9]"
    >
      <div className="grid grid-cols-1 md:grid-cols-4 gap-8 max-w-5xl mx-auto">
        <div>
          <p className="font-semibold text-gray-900 mb-2">MathinSite</p>
          <p className="text-gray-500 text-xs leading-relaxed max-w-xs">
            Situs pembelajaran matematika SMK kelas XII semester ganjil
          </p>
        </div>
        <div>
          <p className="font-medium text-gray-900 mb-3">Tentang</p>
          <div className="flex flex-col gap-2 text-xs text-gray-600">
            <a href="#" className="hover:text-black transition-colors">
              Tim
            </a>
            <a href="#" className="hover:text-black transition-colors">
              Sejarah
            </a>
            <a href="#" className="hover:text-black transition-colors">
              Karier
            </a>
          </div>
        </div>
        <div>
          <p className="font-medium text-gray-900 mb-3">Privasi</p>
          <div className="flex flex-col gap-2 text-xs text-gray-600">
            <a href="#" className="hover:text-black transition-colors">
              Kebijakan Privasi
            </a>
            <a href="#" className="hover:text-black transition-colors">
              Syarat dan Ketentuan
            </a>
            <a href="#" className="hover:text-black transition-colors">
              Hubungi Kami
            </a>
          </div>
        </div>
        <div>
          <p className="font-medium text-gray-900 mb-3">Sosial</p>
          <div className="flex flex-col gap-2 text-xs text-gray-600">
            <a href="#" className="hover:text-black transition-colors">
              Facebook
            </a>
            <a href="#" className="hover:text-black transition-colors">
              Instagram
            </a>
            <a href="#" className="hover:text-black transition-colors">
              Twitter/X
            </a>
          </div>
        </div>
      </div>
      <div className="pt-8 text-xs text-gray-500 max-w-5xl mx-auto">
        <a
          href="https://wordpress.com"
          target="_blank"
          rel="noreferrer"
          className="underline hover:text-gray-700 transition-colors"
        >
          Buat situs web atau blog gratis di WordPress.com.
        </a>
      </div>
    </footer>
  );
}
