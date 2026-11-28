import { useState } from "react";
import LessonDemo, { Slider } from "./LessonDemo";
import { Formula } from "./LessonElements";
import LessonPlot from "./LessonPlot";

type Point = readonly [number, number];
type Mode = "translation" | "reflection" | "rotation" | "scale";
type Mirror = "xAxis" | "yAxis" | "diagonal" | "negativeDiagonal" | "vertical" | "horizontal";

const numberId = new Intl.NumberFormat("id-ID", { maximumFractionDigits: 2 });
const format = (value: number) => numberId.format(Math.abs(value) < 1e-10 ? 0 : value);
const asTex = (value: number) => format(value).replace(",", "{,}");
const offset = (value: number) => value < 0 ? " - " + asTex(-value) : value > 0 ? " + " + asTex(value) : "";
const original = Array.from({ length: 61 }, (_, i): Point => {
  const x = (i - 30) / 10;
  return [x, x * (x + 2) / 4];
});
const ticks = [-8, -6, -4, -2, 0, 2, 4, 6, 8];
const bound = 8;
const selectClass = "w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm";
const demoTitles = {
  translation: "Coba translasi",
  reflection: "Coba refleksi",
  rotation: "Coba rotasi",
  scale: "Coba dilatasi",
};

function getMirrors(h: number, k: number) {
  return {
    xAxis: {
      label: "Sumbu X",
      guide: [[-bound, 0], [bound, 0]],
      reflect: ([x, y]: Point): Point => [x, -y],
      math: "y=-f(x)",
      definition: ["-f(x)", "tinggi titik asal dibalik tandanya terhadap sumbu X"],
    },
    yAxis: {
      label: "Sumbu Y",
      guide: [[0, -bound], [0, bound]],
      reflect: ([x, y]: Point): Point => [-x, y],
      math: "y=f(-x)",
      definition: ["-x", "koordinat horizontal asal yang berlawanan tanda dengan x pada bayangan"],
    },
    diagonal: {
      label: "Garis y = x",
      guide: [[-bound, -bound], [bound, bound]],
      reflect: ([x, y]: Point): Point => [y, x],
      math: "x=f(y)",
      definition: ["f(y)", "nilai fungsi asal setelah koordinat horizontal dan vertikal bertukar"],
    },
    negativeDiagonal: {
      label: "Garis y = −x",
      guide: [[-bound, bound], [bound, -bound]],
      reflect: ([x, y]: Point): Point => [-y, -x],
      math: "x=-f(-y)",
      definition: ["-f(-y)", "nilai fungsi asal dengan input dan output yang sama-sama dibalik tandanya"],
    },
    vertical: {
      label: "Garis x = h",
      guide: [[h, -bound], [h, bound]],
      reflect: ([x, y]: Point): Point => [2 * h - x, y],
      math: String.raw`y=f(2h-x),\qquad h=` + asTex(h),
      definition: ["h", "posisi garis cermin pada arah horizontal (" + format(h) + " satuan)"],
    },
    horizontal: {
      label: "Garis y = k",
      guide: [[-bound, k], [bound, k]],
      reflect: ([x, y]: Point): Point => [x, 2 * k - y],
      math: String.raw`y=2k-f(x),\qquad k=` + asTex(k),
      definition: ["k", "posisi garis cermin pada arah vertikal (" + format(k) + " satuan)"],
    },
  } as const;
}

export default function TransformationDemo({ fixedMode }: { fixedMode?: Mode }) {
  const [selectedMode, setSelectedMode] = useState<Mode>("translation");
  const mode = fixedMode ?? selectedMode;
  const [a, setA] = useState(2);
  const [b, setB] = useState(1);
  const [mirror, setMirror] = useState<Mirror>("yAxis");
  const [mirrorH, setMirrorH] = useState(1);
  const [mirrorK, setMirrorK] = useState(1);
  const [angle, setAngle] = useState(90);
  const [direction, setDirection] = useState<"horizontal" | "vertical">("horizontal");
  const [scale, setScale] = useState(1.5);

  const radians = angle * Math.PI / 180;
  const cos = Math.cos(radians);
  const sin = Math.sin(radians);
  const mirrors = getMirrors(mirrorH, mirrorK);
  const reflection = mirrors[mirror];
  const isDiagonal = mirror === "diagonal" || mirror === "negativeDiagonal";
  const mirrorLabel = mirror === "vertical" ? "garis x = " + format(mirrorH)
    : mirror === "horizontal" ? "garis y = " + format(mirrorK)
    : reflection.label.toLowerCase();

  function transform([x, y]: Point): Point {
    switch (mode) {
      case "translation": return [x + a, y + b];
      case "reflection": return reflection.reflect([x, y]);
      case "rotation": return [x * cos - y * sin, x * sin + y * cos];
      case "scale": return direction === "horizontal" ? [scale * x, y] : [x, scale * y];
    }
  }

  const functions = [
    ["x", "koordinat horizontal pada grafik bayangan"],
    ["f", "fungsi asal sebelum transformasi"],
    ["g", "fungsi bayangan"],
  ] as const;
  const formula = ({
    translation: {
      math: "g(x) = f(x-a)+b = f(x" + offset(-a) + ")" + offset(b),
      explanation: [
        ...functions,
        ["a", "pergeseran horizontal (" + format(a) + " satuan)"],
        ["b", "pergeseran vertikal (" + format(b) + " satuan)"],
      ],
    },
    reflection: {
      math: reflection.math,
      explanation: [
        ["x", "koordinat horizontal pada grafik bayangan"],
        ["y", "koordinat vertikal pada grafik bayangan"],
        ["f", "fungsi asal sebelum pencerminan"],
        reflection.definition,
      ],
    },
    rotation: {
      math: String.raw`(x',y')=(x\cos\theta-y\sin\theta,\ x\sin\theta+y\cos\theta),\quad \theta=` + angle + String.raw`^{\circ}`,
      explanation: [
        ["(x,y)", "koordinat titik pada grafik asal"],
        ["(x',y')", "koordinat titik setelah diputar terhadap titik asal"],
        [String.raw`\theta`, "sudut rotasi berlawanan arah jarum jam (" + angle + " derajat)"],
        [String.raw`\cos\theta`, "kosinus sudut rotasi"],
        [String.raw`\sin\theta`, "sinus sudut rotasi"],
      ],
    },
    scale: {
      math: direction === "horizontal"
        ? String.raw`g(x)=f(x/k)=f\!\left(\frac{x}{` + asTex(scale) + String.raw`}\right)`
        : "g(x)=kf(x)=" + asTex(scale) + "f(x)",
      explanation: [
        ...functions,
        ["k", "faktor skala " + (direction === "horizontal" ? "horizontal" : "vertikal") + " (" + format(scale) + " kali)"],
      ],
    },
  } as const)[mode];

  const [px, py] = transform([2, 2]);

  return (
    <LessonDemo title={fixedMode ? demoTitles[fixedMode] : "Bandingkan grafik asal dan bayangan"}>
      <div className="lesson-controls space-y-3">
        {!fixedMode && (
          <label className="block space-y-1.5 text-sm font-medium">
            <span>Jenis transformasi</span>
            <select className={selectClass} value={mode} onChange={(event) => setSelectedMode(event.currentTarget.value as Mode)}>
              <option value="translation">Translasi</option>
              <option value="reflection">Refleksi</option>
              <option value="rotation">Rotasi</option>
              <option value="scale">Dilatasi</option>
            </select>
          </label>
        )}
        {mode === "translation" && (
          <div className="grid gap-x-5 sm:grid-cols-2">
            <Slider label="Geser horizontal" min={-3} max={3} step={1} value={a} valueLabel={format(a) + " satuan"} onChange={setA} />
            <Slider label="Geser vertikal" min={-3} max={3} step={1} value={b} valueLabel={format(b) + " satuan"} onChange={setB} />
          </div>
        )}
        {mode === "reflection" && (
          <>
            <label className="block space-y-1.5 text-sm font-medium">
              <span>Garis refleksi</span>
              <select className={selectClass} value={mirror} onChange={(event) => setMirror(event.currentTarget.value as Mirror)}>
                {Object.entries(mirrors).map(([value, { label }]) => (
                  <option key={value} value={value}>{label}</option>
                ))}
              </select>
            </label>
            {mirror === "vertical" && (
              <Slider label="Posisi garis x = h" min={-2} max={2} step={0.5} value={mirrorH} valueLabel={format(mirrorH) + " satuan"} onChange={setMirrorH} />
            )}
            {mirror === "horizontal" && (
              <Slider label="Posisi garis y = k" min={-2} max={2} step={0.5} value={mirrorK} valueLabel={format(mirrorK) + " satuan"} onChange={setMirrorK} />
            )}
          </>
        )}
        {mode === "rotation" && (
          <Slider label="Sudut berlawanan arah jarum jam" min={0} max={360} step={15} value={angle} valueLabel={angle + "°"} onChange={setAngle} />
        )}
        {mode === "scale" && (
          <div className="space-y-3">
            <label className="block space-y-1.5 text-sm font-medium">
              <span>Arah dilatasi</span>
              <select className={selectClass} value={direction} onChange={(event) => setDirection(event.currentTarget.value === "horizontal" ? "horizontal" : "vertical")}>
                <option value="horizontal">Horizontal</option>
                <option value="vertical">Vertikal</option>
              </select>
            </label>
            <Slider label="Faktor skala geometris" min={0.5} max={2} step={0.25} value={scale} valueLabel={format(scale) + " kali"} onChange={setScale} />
          </div>
        )}
      </div>
      <Formula
        math={String.raw`f(x)=\frac{x(x+2)}4,\qquad -3\le x\le3`}
        explanation={[
          ["x", "koordinat horizontal pada potongan grafik asal yang ditampilkan"],
          ["f(x)", "tinggi grafik asal pada posisi x"],
        ]}
      />
      <LessonPlot
        title="Grafik asal dan grafik bayangan"
        description={"Garis putus-putus menandai grafik asal. Garis utuh menandai bayangan. " +
          (mode === "reflection" ? "Garis bertitik menandai garis cermin, yaitu " + mirrorLabel + "." : "")}
        xLabel="x"
        yLabel="y"
        xTicks={ticks}
        yTicks={ticks}
        lines={[
          ...(mode === "reflection" ? [{ kind: "guide" as const, points: reflection.guide }] : []),
          { kind: "original", points: original },
          { kind: "result", points: original.map(transform) },
        ]}
        dots={[
          { point: [2, 2], kind: "original" },
          { point: [px, py], kind: "marker", animate: true },
        ]}
      />
      <p className="text-center">Putus-putus = grafik asal · Garis utuh = bayangan · Titik besar = bayangan titik contoh</p>
      {mode === "reflection" && <p className="text-center">Garis bertitik = garis cermin ({mirrorLabel})</p>}
      <Formula math={formula.math} explanation={formula.explanation} />
      <output className="block text-center font-semibold text-gray-900">
        Titik (2; 2) → ({format(px)}; {format(py)}).
      </output>
      {mode === "reflection" && isDiagonal && (
        <p>
          {mirror === "diagonal" && "Titik (2; 2) berada tepat pada garis cermin sehingga tidak berpindah. "}
          Persamaan bayangan menunjukkan relasi antara x dan y. Jika satu x punya beberapa nilai y, grafik tidak lolos uji garis vertikal.
        </p>
      )}
    </LessonDemo>
  );
}
