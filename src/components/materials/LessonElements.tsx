import type { ReactNode } from "react";
import { BlockMath, InlineMath } from "react-katex";

type FormulaExplanation = string | readonly (readonly [symbol: string, meaning: string])[];

export function FormulaNotes({ explanation }: { explanation: FormulaExplanation }) {
  return (
    <div className="lesson-formula-notes rounded-md border-l-2 border-blue-200 bg-white/70 px-3 py-2.5 text-sm leading-relaxed text-gray-800">
      <p className="font-semibold">Dengan:</p>
      {typeof explanation === "string" ? (
        <p>{explanation}</p>
      ) : (
        <dl className="space-y-1">
          {explanation.map(([symbol, meaning]) => (
            <div key={symbol}>
              <dt className="inline"><InlineMath math={symbol} renderError={(error) => { throw error; }} /></dt>
              <dd className="inline"> = {meaning}</dd>
            </div>
          ))}
        </dl>
      )}
    </div>
  );
}

export function Formula({ math, explanation }: { math: string; explanation: FormulaExplanation }) {
  return (
    <div className="lesson-formula min-w-0">
      <div className="max-w-full overflow-x-auto px-2">
        <div className="w-max min-w-full">
          <BlockMath math={math} renderError={(error) => { throw error; }} />
        </div>
      </div>
      <FormulaNotes explanation={explanation} />
    </div>
  );
}

export function WorkedExample({ title, question, children }: {
  title: string;
  question: ReactNode;
  children: ReactNode;
}) {
  return (
    <div className="space-y-3 rounded-xl border border-gray-200 bg-white p-4 sm:p-5">
      <h3>{title}</h3>
      <p>{question}</p>
      <p><strong>Pembahasan</strong></p>
      <div className="space-y-2">{children}</div>
    </div>
  );
}

export function LessonFigure({ src, alt, width, height, caption, credit, source }: {
  src: string;
  alt: string;
  width: number;
  height: number;
  caption: string;
  credit: string;
  source: string;
}) {
  return (
    <figure className="mx-auto max-w-md">
      <img
        src={src}
        alt={alt}
        width={width}
        height={height}
        loading="lazy"
        className="mx-auto h-auto max-h-80 max-w-full rounded-lg border border-gray-200 bg-white object-contain"
      />
      <figcaption className="mt-2 text-center text-xs leading-relaxed text-gray-600">
        {caption}{" "}
        <a href={source} className="underline underline-offset-2">{credit}</a>
      </figcaption>
    </figure>
  );
}

export function LessonSource({ href, children }: { href: string; children: ReactNode }) {
  return (
    <a href={href} className="text-gray-700 underline underline-offset-2 hover:text-black">
      {children}
    </a>
  );
}
