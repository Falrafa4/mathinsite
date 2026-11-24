import { Asterisk, Check } from "lucide-react";
import Anchor from "../ui/Anchor";
import Reveal from "../ui/Reveal";

export default function CardRoadmap({
  title,
  materials,
  imageSrc,
  imageAlt,
  isImageLeft,
  link,
}: {
  title: string;
  materials: string[];
  imageSrc: string;
  imageAlt: string;
  isImageLeft: boolean;
  link: string;
}) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-16 items-center">
      <div className={`order-2 ${isImageLeft ? "md:order-2" : "md:order-1"}`}>
        <Reveal>
          <Asterisk className="w-5 h-5 mb-1 text-gray-800" />
          <h3 className="text-xl md:text-2xl mb-4 font-serif">{title}</h3>
          <ul className="space-y-2 text-sm text-gray-700">
            {materials.map((material, index) => (
              <li key={index} className="flex items-start gap-2">
                <Check className="w-4 h-4 text-gray-700 shrink-0 mt-0.5" />
                <span>{material}</span>
              </li>
            ))}
          </ul>
        </Reveal>
        <Anchor href={link} isButton={true} classname="mt-4 inline-block">
          Pelajari Materi
        </Anchor>
      </div>
      <Reveal
        fadeOnly
        className={`order-1 ${isImageLeft ? "md:order-1" : "md:order-2"} bg-white rounded-2xl p-6 shadow-sm border border-gray-100 flex items-center justify-center`}
      >
        <img
          src={imageSrc}
          alt={imageAlt}
          className="max-h-72 w-auto object-contain"
        />
      </Reveal>
    </div>
  );
}
