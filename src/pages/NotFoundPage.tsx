import { useLayoutEffect } from "react";
import { useLocation } from "react-router";
import PageLayout from "../components/layout/PageLayout";
import Anchor from "../components/ui/Anchor";
import AnimatedHeading from "../components/ui/AnimatedHeading";

export default function NotFoundPage() {
  const { pathname } = useLocation();

  useLayoutEffect(() => {
    const previousTitle = document.title;
    document.title = "404 – Halaman tidak ditemukan | MathinSite";
    window.scrollTo({ top: 0, behavior: "instant" });

    return () => {
      document.title = previousTitle;
    };
  }, [pathname]);

  return (
    <PageLayout>
      <div className="mx-auto max-w-2xl px-6 py-16 text-center md:py-24">
        <div className="border-y border-gray-200 py-10 sm:py-14">
          <p className="mb-3 text-gray-600">404</p>
          <AnimatedHeading as="h1" lines={["Halaman tidak ditemukan"]} trigger="mount" />
          <p className="mt-3 text-gray-600">Periksa kembali alamat halaman atau kembali ke beranda.</p>
          <div className="mt-6">
            <Anchor href="/" isButton classname="inline-block">
              Kembali ke Beranda
            </Anchor>
          </div>
        </div>
      </div>
    </PageLayout>
  );
}
