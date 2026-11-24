import Anchor from "../ui/Anchor";
import AnimatedHeading from "../ui/AnimatedHeading";

export default function CtaProfile() {
  return (
    <section className="py-12 md:py-16 px-6 md:px-16 lg:px-48">
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 py-14 px-8 text-center max-w-4xl mx-auto">
        <AnimatedHeading
          as="h2"
          lines={["Ingin Tahu Profil Kami Lebih Jauh?"]}
          className="text-gray-900 mb-6"
        />
        <div>
          <Anchor href="https://naufalrafa.my.id" target="_blank" isButton={true}>
            Buka Profil
          </Anchor>
        </div>
      </div>
    </section>
  );
}
