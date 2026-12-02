"use client";

/** Campo numérico grande, fácil de tocar no celular. */
export function NumberField({
  id,
  label,
  value,
  onChange,
  min = 0,
  max = 999,
  hint,
}: {
  id: string;
  label: string;
  value: number;
  onChange: (value: number) => void;
  min?: number;
  max?: number;
  hint?: string;
}) {
  return (
    <div className="grid gap-1.5">
      <label htmlFor={id} className="text-sm font-semibold text-mist-200">
        {label}
      </label>
      <input
        id={id}
        type="number"
        inputMode="numeric"
        min={min}
        max={max}
        value={Number.isFinite(value) ? value : ""}
        onChange={(event) => {
          const next = Number.parseInt(event.target.value, 10);
          onChange(Number.isFinite(next) ? Math.min(max, Math.max(min, next)) : min);
        }}
        className="score min-h-12 w-full rounded-[6px] border border-line bg-ink-900 px-3 text-xl text-mist-50 focus:border-flood-500"
      />
      {hint ? <p className="text-xs text-mist-500">{hint}</p> : null}
    </div>
  );
}
