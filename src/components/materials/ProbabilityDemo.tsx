import { useState } from "react";
import LessonDemo from "./LessonDemo";
import { Formula } from "./LessonElements";

type Mode = "union" | "intersection" | "conditional";
const faces = [1, 2, 3, 4, 5, 6];
const outcomes = faces.flatMap((first) => faces.map((second) => ({ first, second })));
const inA = (first: number) => first % 2 === 0;
const inB = (first: number, second: number) => first + second >= 9;

const isSelected = (mode: Mode, first: number, second: number) =>
  mode === "union" ? inA(first) || inB(first, second) : inA(first) && inB(first, second);

export default function ProbabilityDemo() {
  const [mode, setMode] = useState<Mode>("union");
  const isConditional = mode === "conditional";
  const eligible = isConditional ? outcomes.filter(({ first }) => inA(first)) : outcomes;
  const selected = eligible.filter(({ first, second }) => isSelected(mode, first, second)).length;
  const label = { union: "Gabungan", intersection: "Irisan", conditional: "B dengan syarat A" }[mode];
  const symbol = { union: String.raw`A\cup B`, intersection: String.raw`A\cap B`, conditional: String.raw`B\mid A` }[mode];
  const eventMeaning = {
    union: "peluang sedikitnya satu dari A atau B terjadi",
    intersection: "peluang A dan B terjadi bersama",
    conditional: "peluang B terjadi jika sudah diketahui A terjadi",
  }[mode];

  return (
    <LessonDemo title="Hitung peluang dari kisi dua dadu">
      <p>A berarti dadu pertama genap (18 hasil). B berarti jumlah kedua dadu minimal 9 (10 hasil). Dua dadu adil dilempar secara bebas.</p>
      <label className="lesson-controls block space-y-1.5 text-sm font-medium">
        <span>Kejadian yang dihitung</span>
        <select
          value={mode}
          onChange={(event) => setMode(event.currentTarget.value as Mode)}
          className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm"
        >
          <option value="union">Gabungan A atau B</option>
          <option value="intersection">Irisan A dan B</option>
          <option value="conditional">Peluang B dengan syarat A</option>
        </select>
      </label>
      <div className="max-w-full overflow-x-auto">
        <table className="mx-auto w-full max-w-sm table-fixed border-separate border-spacing-1 text-center text-sm">
          <caption className="mb-2 text-left text-sm">Baris = dadu pertama. Kolom = dadu kedua. Angka di sel = jumlah.</caption>
          <thead>
            <tr>
              <td><span className="sr-only">Dadu pertama dan dadu kedua</span></td>
              {faces.map((face) => <th key={face} scope="col">{face}</th>)}
            </tr>
          </thead>
          <tbody>
            {faces.map((first) => (
              <tr key={first}>
                <th scope="row">{first}</th>
                {faces.map((second) => {
                  const included = !isConditional || inA(first);
                  const chosen = isSelected(mode, first, second);
                  const style = chosen ? "bg-blue-800 font-semibold text-white" : included ? "bg-white text-gray-800" : "bg-gray-100 text-gray-500";
                  return (
                    <td key={second} className={"rounded px-0.5 py-1 " + style}>
                      {included ? first + second : "—"}
                      {chosen && <span className="block text-xs"><span aria-hidden="true">✓</span><span className="sr-only"> dihitung</span></span>}
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p>✓ menandai hasil yang masuk pembilang. Tanda — menandai hasil di luar ruang sampel saat syarat A berlaku.</p>
      <Formula
        math={"P(" + symbol + String.raw`) = \frac{` + selected + "}{" + eligible.length + "}"}
        explanation={[
          ["A", "dadu pertama menunjukkan angka genap"],
          ["B", "jumlah kedua dadu minimal 9"],
          ["P(" + symbol + ")", eventMeaning],
          [String(selected), "jumlah sel bertanda centang yang memenuhi kejadian"],
          [String(eligible.length), isConditional
            ? "jumlah pasangan hasil yang memenuhi syarat A"
            : "jumlah semua pasangan hasil dua dadu yang sama mungkin"],
        ]}
      />
      <output className="block text-center font-semibold text-gray-900">
        {label}: {selected} dari {eligible.length} hasil.
      </output>
    </LessonDemo>
  );
}
