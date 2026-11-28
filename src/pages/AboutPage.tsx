import { useLayoutEffect } from "react";
import PageLayout from "../components/layout/PageLayout";
import Anchor from "../components/ui/Anchor";
import AnimatedHeading from "../components/ui/AnimatedHeading";
import { Link } from "react-router";

export default function AboutPage() {
  useLayoutEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" });
  }, []);

  return (
    <PageLayout>
      <article className="mx-auto max-w-3xl px-6 py-12 sm:px-8 md:py-16">
        <AnimatedHeading as="h1" lines={["Tentang Mathree"]} trigger="mount" />

        <div className="mt-8 divide-y divide-gray-200 border-y border-gray-200">
          <div className="py-6 sm:py-8">
            <h2>Asal-usul Nama Mathree</h2>
            <p className="mt-3 leading-relaxed text-gray-700">
              Nama <strong>Mathree</strong> berasal dari <em>Math</em> dan{" "}
              <em>Three</em>. <em>Math</em> adalah sebutan untuk matematika dalam
              bahasa Inggris. <em>Three</em> berarti tiga dan merujuk pada kelas
              3 SMK, yaitu kelas XII.
            </p>
          </div>

          <div className="py-6 sm:py-8">
            <h2>Latar Belakang Pembuatan</h2>
            <p className="mt-3 leading-relaxed text-gray-700">
              Mathree dibuat untuk memenuhi tugas pengganti mata pelajaran
              Matematika kelas XII SIJA di SMK Telkom Sidoarjo dalam rangka
              Kegiatan Pengganti Pembelajaran (KPP). Situs ini menyediakan ruang
              belajar matematika untuk siswa kelas XII SMK semester ganjil.
            </p>
          </div>

          <div className="py-6 sm:py-8">
            <h2>Profil Pengembang</h2>
            <p className="mt-3 leading-relaxed text-gray-700">
              Mathree dikembangkan oleh <strong>Muhammad Naufal Rafa Al As'ad</strong>, seorang
              siswa SMK Telkom Sidoarjo yang memiliki minat dalam pengembangan
              web dan pendidikan matematika. Untuk informasi lebih lanjut, kunjungi{" "}
              <Link className="underline" to="https://naufalrafa.my.id" target="_blank">
                profil pembuat
              </Link>
              .
            </p>
          </div>
        </div>

        <Anchor href="/#materi" isButton classname="mt-8 inline-block">
          Lihat Materi
        </Anchor>
      </article>
    </PageLayout>
  );
}
