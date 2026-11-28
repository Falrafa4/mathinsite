import { useLayoutEffect } from "react";
import { useParams } from "react-router";
import PageLayout from "../components/layout/PageLayout";
import Anchor from "../components/ui/Anchor";
import AnimatedHeading from "../components/ui/AnimatedHeading";
import Reveal from "../components/ui/Reveal";
import { materials } from "../content/materials";
import NotFoundPage from "./NotFoundPage";
import ArticleContents from "../components/materials/ArticleContents";

export default function MaterialPage() {
  const { slug } = useParams();
  const material = materials.find((entry) => entry.slug === slug);

  useLayoutEffect(() => {
    if (!material) return;
    const id = window.location.hash.slice(1);
    const target = material.sections.some((section) => section.id === id)
      ? document.getElementById(id)
      : null;
    if (target) {
      target.scrollIntoView({ behavior: "instant" });
    } else {
      window.scrollTo({ top: 0, behavior: "instant" });
    }
  }, [material, slug]);

  if (!material) return <NotFoundPage />;

  return (
    <PageLayout>
      <div className="mx-auto max-w-6xl px-6 py-12 sm:px-8 md:py-16">
        <Anchor href="/#materi" classname="inline-block underline underline-offset-4">
          Kembali ke Roadmap
        </Anchor>
        <article key={material.slug} className="mx-auto mt-8 max-w-3xl lg:grid lg:max-w-none lg:grid-cols-[15rem_minmax(0,1fr)] lg:gap-x-10">
          <header className="min-w-0 lg:col-start-2">
            <AnimatedHeading as="h1" lines={[material.title]} trigger="mount" />
            {material.hook && <p className="material-hook mt-4">{material.hook}</p>}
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

          <ArticleContents key={material.slug} material={material} />

          {material.sections.some(({ body }) => body === undefined) && (
            <p className="mt-8 text-gray-600 lg:col-start-2">Isi materi sedang disiapkan.</p>
          )}

          <div className="mt-8 min-w-0 divide-y divide-gray-200 lg:col-start-2">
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
                  <div className="material-body mt-4 space-y-4 text-gray-700">{body}</div>
                )}
              </section>
            ))}
          </div>
        </article>
      </div>
    </PageLayout>
  );
}
