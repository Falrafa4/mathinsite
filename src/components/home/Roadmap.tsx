import { Asterisk } from "lucide-react";
import { materials, materialPath } from "../../content/materials";
import CardRoadmap from "./CardRoadmap";
import AnimatedHeading from "../ui/AnimatedHeading";

export default function Roadmap() {
  return (
    <section id="materi" className="scroll-mt-16 space-y-16">
      <div className="text-center max-w-2xl mx-auto">
        <Asterisk className="w-6 h-6 mx-auto mb-1 text-gray-800" />
        <AnimatedHeading
          as="h2"
          lines={["Roadmap Materi XII SMK Semester Ganjil"]}
          className="section-heading"
          description="Baca materi dengan detail dan lengkap yang telah kami sediakan"
        />
      </div>

      <div className="space-y-16 md:space-y-24 max-w-5xl mx-auto">
        {materials.map((material, index) => (
          <CardRoadmap
            key={material.slug}
            title={material.title}
            materials={material.sections.map(({ title }) => title)}
            imageSrc={material.image.src}
            imageAlt={material.title}
            isImageLeft={index % 2 === 1}
            link={materialPath(material.slug)}
          />
        ))}
      </div>
    </section>
  );
}
