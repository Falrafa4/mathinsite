import { useId, type ReactNode } from "react";

export default function LessonDemo({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className="space-y-4 rounded-2xl border border-blue-200 bg-blue-50/50 p-4 sm:p-6">
      <h3>{title}</h3>
      {children}
    </div>
  );
}

export function Slider({ label, min, max, step, value, valueLabel, onChange }: {
  label: string;
  min: number;
  max: number;
  step: number;
  value: number;
  valueLabel: string;
  onChange: (value: number) => void;
}) {
  const id = useId();

  return (
    <div className="min-w-0">
      <div className="flex flex-wrap items-baseline justify-between gap-x-4 text-sm">
        <label htmlFor={id} className="font-medium">{label}</label>
        <span className="font-semibold tabular-nums">{valueLabel}</span>
      </div>
      <input
        id={id}
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        aria-valuetext={valueLabel}
        onChange={(event) => onChange(event.currentTarget.valueAsNumber)}
        className="h-9 w-full cursor-pointer accent-blue-800"
      />
    </div>
  );
}
