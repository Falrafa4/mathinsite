import Link from "../ui/Link";

export default function CtaProfile() {
  return (
    <section className="py-12 md:py-16 px-6 md:px-16 lg:px-48">
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 py-14 px-8 text-center max-w-4xl mx-auto">
        <h2 className="text-2xl md:text-3xl font-serif text-gray-900 mb-6">
          Ingin Tahu Profil Kami Lebih Jauh?
        </h2>
        <div>
          <Link href="#profil" isButton={true}>
            Buka Profil
          </Link>
        </div>
      </div>
    </section>
  );
}
