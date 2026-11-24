import { Link } from "react-router";
import Anchor from "../ui/Anchor";
import AnimatedHeading from "../ui/AnimatedHeading";
import Reveal from "../ui/Reveal";
import { materials, materialPath } from "../../content/materials";

export default function Articles() {
  return (
    <section className="py-16 md:py-20 px-6 md:px-16 lg:px-48">
      <div className="max-w-5xl mx-auto">
        <p className="article-intro mb-4 text-left">Read, Analyze, Calculate.</p>
        <AnimatedHeading
          as="h2"
          lines={["Daftar Materi Matematika XII SMK Ganjil"]}
          className="text-left text-gray-900"
        />

        <div className="mt-8 divide-y divide-gray-200 border-y border-gray-200">
          {materials.map(({ slug, title, publication }) => (
            <Reveal
              key={slug}
              className="reveal-on-focus flex flex-col gap-3 py-6 sm:flex-row sm:items-center sm:justify-between"
            >
              <Link
                to={materialPath(slug)}
                className="font-medium text-gray-900 hover:text-black hover:underline"
              >
                {title}
              </Link>
              {publication && (
                <p className="text-gray-500 sm:text-right">
                  <time dateTime={publication.date}>{publication.label}</time>
                  {" — "}
                  <Anchor href={publication.authorUrl} target="_blank">
                    {publication.author}
                  </Anchor>
                </p>
              )}
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
