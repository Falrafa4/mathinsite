import Anchor from "../ui/Anchor";

export default function Footer() {
  return (
    <footer
      id="tentang"
      className="px-6 md:px-16 lg:px-48 py-16 space-y-12 text-sm border-t border-gray-200 bg-[#f9f9f9]"
    >
      <div className="mx-auto flex max-w-5xl flex-col justify-between gap-8 sm:flex-row">
        <div>
          <h3 className="mb-2">MathinSite</h3>
          <p className="text-gray-500 text-xs leading-relaxed max-w-xs">
            Situs pembelajaran matematika SMK kelas XII semester ganjil
          </p>
        </div>
        <div className="social-links flex flex-wrap gap-8 lg:gap-32">
          <div>
            <p className="font-medium text-gray-900 mb-3">Tentang</p>
            <div className="flex flex-col gap-2 text-xs text-gray-600">
              <Anchor href="https://naufalrafa.my.id" target="_blank">
                Profil Pembuat
              </Anchor>
              <Anchor href="/tentang">Tentang Situs</Anchor>
              <Anchor href="/kontak">Kontak</Anchor>
            </div>
          </div>
          <div>
            <p className="font-medium text-gray-900 mb-3">Sumber</p>
            <div className="flex flex-col gap-2 text-xs text-gray-600">
              <Anchor href="https://mathsisfun.com" target="_blank">
                Math is Fun
              </Anchor>
              <Anchor href="https://khanacademy.org" target="_blank">
                Khan Academy
              </Anchor>
              <Anchor href="https://wikipedia.org" target="_blank">
                Wikipedia
              </Anchor>
            </div>
          </div>
        </div>
      </div>
      <div className="pt-8 text-xs text-gray-500 max-w-5xl mx-auto">
        <span>
          &copy; {new Date().getFullYear()} MathinSite. All rights reserved.
        </span>
      </div>
    </footer>
  );
}
