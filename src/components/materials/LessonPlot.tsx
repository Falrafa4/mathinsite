import { useId } from "react";
import { motion, useReducedMotion } from "motion/react";

type Point = readonly [number, number];

const plotStart = 44;
const plotEnd = 332;
const colors = {
  original: "var(--color-plot-original)",
  result: "var(--color-plot-result)",
  marker: "var(--color-plot-marker)",
  guide: "var(--color-plot-guide)",
};
const linePatterns = { original: "5 4", result: undefined, guide: "2 4" };

export default function LessonPlot({ title, description, xLabel, yLabel, xTicks, yTicks, lines, dots = [] }: {
  title: string;
  description: string;
  xLabel: string;
  yLabel: string;
  xTicks: readonly number[];
  yTicks: readonly number[];
  lines: readonly { points: readonly Point[]; kind: keyof typeof linePatterns }[];
  dots?: readonly { point: Point; kind: "original" | "marker"; animate?: boolean }[];
}) {
  const id = useId();
  const reduced = useReducedMotion();
  const xMin = xTicks[0];
  const xMax = xTicks[xTicks.length - 1];
  const yMin = yTicks[0];
  const yMax = yTicks[yTicks.length - 1];
  const size = plotEnd - plotStart;
  const x = (value: number) => plotStart + ((value - xMin) / (xMax - xMin)) * size;
  const y = (value: number) => plotEnd - ((value - yMin) / (yMax - yMin)) * size;
  const axisX = x(Math.max(xMin, 0));
  const axisY = y(Math.max(yMin, 0));

  return (
    <svg viewBox="0 0 360 370" role="img" aria-labelledby={id + "-title " + id + "-desc"} className="mx-auto block w-full max-w-sm rounded-xl bg-white">
      <title id={id + "-title"}>{title}</title>
      <desc id={id + "-desc"}>{description}</desc>
      <g stroke="var(--color-plot-grid)" strokeWidth="1">
        {xTicks.map((tick) => <line key={tick} x1={x(tick)} y1={plotStart} x2={x(tick)} y2={plotEnd} />)}
        {yTicks.map((tick) => <line key={tick} x1={plotStart} y1={y(tick)} x2={plotEnd} y2={y(tick)} />)}
      </g>
      <g stroke="var(--color-plot-axis)" strokeWidth="1.5">
        <line x1={plotStart} y1={axisY} x2={plotEnd} y2={axisY} />
        <line x1={axisX} y1={plotStart} x2={axisX} y2={plotEnd} />
      </g>
      <g fill="var(--color-plot-original)" fontSize="12" textAnchor="middle">
        {xTicks.map((tick) => <text key={tick} x={x(tick)} y={plotEnd + 17}>{tick}</text>)}
        {yTicks.map((tick) => <text key={tick} x={plotStart - 10} y={y(tick) + 4} textAnchor="end">{tick}</text>)}
        <text x="188" y="365">{xLabel}</text>
        <text x="17" y="29">{yLabel}</text>
      </g>
      {lines.map(({ points, kind }) => (
        <polyline
          key={kind}
          points={points.map(([px, py]) => x(px) + "," + y(py)).join(" ")}
          fill="none"
          stroke={colors[kind]}
          strokeWidth="2.5"
          strokeDasharray={linePatterns[kind]}
        />
      ))}
      {dots.map(({ point, kind, animate }, index) => (
        <motion.circle
          key={index}
          cx={x(point[0])}
          cy={y(point[1])}
          initial={false}
          animate={animate && !reduced ? { cx: x(point[0]), cy: y(point[1]) } : undefined}
          transition={{ duration: 0.14, ease: "easeOut" }}
          r={kind === "marker" ? 6 : 4}
          fill={colors[kind]}
          stroke="white"
          strokeWidth="1.5"
        />
      ))}
    </svg>
  );
}
