import { useLayoutEffect } from "react";
import { useParams } from "react-router";
import PageLayout from "../components/layout/PageLayout";
import Anchor from "../components/ui/Anchor";
import AnimatedHeading from "../components/ui/AnimatedHeading";
import Reveal from "../components/ui/Reveal";
import { materials } from "../content/materials";

export default function MaterialPage() {
  const { slug } = useParams();
  const material = materials.find((entry) => entry.slug === slug);

  useLayoutEffect(() => {
    const previousTitle = document.title;
    document.title = `${material?.title ?? "Materi tidak ditemukan"} – MathinSite`;

    const id = window.location.hash.slice(1);
    const target = material?.sections.some((section) => section.id === id)
      ? document.getElementById(id)
      : null;
    if (target) {
      target.scrollIntoView({ behavior: "instant" });
    } else {
      window.scrollTo({ top: 0, behavior: "instant" });
    }

    return () => {
      document.title = previousTitle;
    };
  }, [material, slug]);

  return (
    <PageLayout>
      <div className="mx-auto max-w-3xl px-6 py-12 sm:px-8 md:py-16">
        <Anchor href="/#materi" classname="inline-block underline underline-offset-4">
          Kembali ke Roadmap
        </Anchor>
        {material ? (
          <article key={material.slug} className="mt-8">
            <header>
              <AnimatedHeading as="h1" lines={[material.title]} trigger="mount" />
              <Reveal fadeOnly className="mx-auto mt-8 max-w-lg overflow-hidden rounded-2xl border border-gray-200 bg-white">
                <img
                  src={material.image.src}
                  alt={material.title}
                  width={material.image.width}
                  height={material.image.height}
                  className="h-auto w-full"
                />
              </Reveal>
            </header>

            <nav aria-labelledby="daftar-isi" className="mt-10 border-y border-gray-200 py-6">
              <h2 id="daftar-isi">Daftar Isi</h2>
              <ol className="mt-3 list-decimal space-y-2 pl-5 text-sm text-gray-700">
                {material.sections.map(({ id, title }) => (
                  <li key={id}>
                    <Anchor href={`#${id}`} classname="underline underline-offset-4">
                      {title}
                    </Anchor>
                  </li>
                ))}
              </ol>
            </nav>

            {material.sections.some(({ body }) => body === undefined) && (
              <p className="mt-8 text-gray-600">Isi materi sedang disiapkan.</p>
            )}

            <div className="mt-8 divide-y divide-gray-200">
              {material.sections.map(({ id, title, body }) => (
                <section
                  key={id}
                  id={id}
                  aria-labelledby={`${id}-judul`}
                  tabIndex={-1}
                  className="scroll-mt-20 px-0! py-6!"
                >
                  <Reveal>
                    <h2 id={`${id}-judul`}>{title}</h2>
                  </Reveal>
                  {body !== undefined && (
                    <div className="mt-4 space-y-4 leading-relaxed text-gray-700">{body}</div>
                  )}
                </section>
              ))}
            </div>
          </article>
        ) : (
          <h1 className="mt-8">Materi tidak ditemukan</h1>
        )}
      </div>
    </PageLayout>
  );
}
