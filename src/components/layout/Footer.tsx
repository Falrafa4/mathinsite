import { materials, materialPath } from "../../content/materials";
import Anchor from "../ui/Anchor";

export default function Footer() {
  return (
    <footer
      id="tentang"
      className="relative z-30 page-x py-16 space-y-12 text-sm border-t border-gray-200 bg-surface"
    >
      <div className="mx-auto flex max-w-5xl flex-col justify-between gap-8 sm:flex-row">
        <div>
          <h3 className="mb-2">Mathree</h3>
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
            </div>
          </div>
          <div>
            <p className="font-medium text-gray-900 mb-3">Materi</p>
            <div className="flex flex-col gap-2 text-xs text-gray-600">
              {materials.map(({ slug, title }) => (
                <Anchor key={slug} href={materialPath(slug)}>
                  {title}
                </Anchor>
              ))}
            </div>
          </div>
        </div>
      </div>
      <div className="pt-8 text-xs text-gray-500 max-w-5xl mx-auto">
        <span>
          &copy; {new Date().getFullYear()} Mathree. All rights reserved.
        </span>
      </div>
    </footer>
  );
}
