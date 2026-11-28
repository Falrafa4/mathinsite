import Footer from "./Footer";
import Hero from "./Hero";
import Navbar from "./Navbar";

export default function PageLayout({
  children,
  withHero = false,
}: {
  children: React.ReactNode;
  withHero?: boolean;
}) {
  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      {withHero && (
        <Hero />
      )}
      <main className="relative z-30 grow bg-[#f9f9f9]">{children}</main>
      <Footer />
    </div>
  );
}
