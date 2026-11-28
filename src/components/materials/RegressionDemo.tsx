import { useState } from "react";
import { learningScores, predictScore } from "../../content/materials/regression-data";
import LessonDemo, { Slider } from "./LessonDemo";
import { Formula } from "./LessonElements";
import LessonPlot from "./LessonPlot";

const numberId = new Intl.NumberFormat("id-ID", { maximumFractionDigits: 2 });
const format = (value: number) => numberId.format(value);
const asTex = (value: number) => format(value).replace(",", "{,}");

export default function RegressionDemo() {
  const [hours, setHours] = useState(3.5);
  const score = predictScore(hours);
  const inRange = hours >= learningScores[0][0] && hours <= learningScores[learningScores.length - 1][0];
  const predictionType = inRange ? "Dalam rentang data (interpolasi)" : "Di luar rentang data (ekstrapolasi)";

  return (
    <LessonDemo title="Geser jam belajar, lihat prediksinya">
      <div className="lesson-controls">
        <Slider label="Jam belajar" min={0} max={7} step={0.5} value={hours} valueLabel={format(hours) + " jam"} onChange={setHours} />
      </div>
      <LessonPlot
        title="Diagram pencar jam belajar dan nilai"
        description="Lima titik data aktual, satu garis regresi, dan titik prediksi pada garis."
        xLabel="Jam belajar"
        yLabel="Nilai"
        xTicks={[0, 1, 2, 3, 4, 5, 6, 7]}
        yTicks={[40, 50, 60, 70, 80]}
        lines={[{ kind: "result", points: [[0, predictScore(0)], [7, predictScore(7)]] }]}
        dots={[
          ...learningScores.map((point) => ({ point, kind: "original" as const })),
          { point: [hours, score], kind: "marker", animate: true },
        ]}
      />
      <p className="text-center text-gray-700">Titik gelap = data aktual · Garis biru = model · Titik besar = prediksi</p>
      <Formula
        math={String.raw`\hat y = 46{,}5 + 4{,}5x = 46{,}5 + 4{,}5(` + asTex(hours) + ") = " + asTex(score)}
        explanation={[
          [String.raw`\hat y`, "nilai ujian yang diprediksi (poin)"],
          ["46{,}5", "intersep atau prediksi saat lama belajar 0 jam (poin)"],
          ["4{,}5", "kenaikan prediksi per tambahan satu jam belajar (poin per jam)"],
          ["x", "lama belajar, diganti dengan nilai slider " + format(hours) + " jam dalam rumus di atas"],
        ]}
      />
      <output className="block text-center font-semibold text-gray-900">
        Prediksi {format(score)} poin. {predictionType}.
      </output>
    </LessonDemo>
  );
}
