"use client";

import { Check, RotateCcw, X } from "lucide-react";
import { useEffect, useState } from "react";

import { recordTool } from "@/lib/progress";

type Kick = boolean; // true = gol

/**
 * Estado da disputa pela regra da IFAB: cinco cobranças alternadas (A começa),
 * encerrando antes se um lado não puder mais alcançar o outro; depois, morte
 * súbita em séries de uma cobrança para cada lado.
 */
function status(a: Kick[], b: Kick[]) {
  const ga = a.filter(Boolean).length;
  const gb = b.filter(Boolean).length;
  const inRegular = a.length <= 5 && b.length <= 5;
  if (inRegular) {
    const leftA = 5 - a.length;
    const leftB = 5 - b.length;
    if (ga > gb + leftB) return { done: true, winner: "A" as const, ga, gb };
    if (gb > ga + leftA) return { done: true, winner: "B" as const, ga, gb };
    if (a.length === 5 && b.length === 5 && ga !== gb) return { done: true, winner: ga > gb ? ("A" as const) : ("B" as const), ga, gb };
    return { done: false, winner: null, ga, gb };
  }
  // Morte súbita: decide ao fim de cada série completa.
  if (a.length === b.length && ga !== gb) return { done: true, winner: ga > gb ? ("A" as const) : ("B" as const), ga, gb };
  return { done: false, winner: null, ga, gb };
}

function Row({ name, kicks, total }: { name: string; kicks: Kick[]; total: number }) {
  return (
    <div className="flex items-center gap-3">
      <span className="w-24 shrink-0 truncate font-display text-lg font-bold text-mist-50">{name}</span>
      <ol className="flex flex-wrap gap-1.5">
        {Array.from({ length: total }, (_, i) => {
          const kick = kicks[i];
          return (
            <li
              key={i}
              className={`grid size-9 place-items-center rounded-full border ${
                kick === undefined
                  ? "border-line text-mist-600"
                  : kick
                    ? "border-pitch-500/60 bg-pitch-500/15 text-pitch-400"
                    : "border-live-500/60 bg-live-500/15 text-live-400"
              } ${i >= 5 ? "ring-1 ring-gold-500/40" : ""}`}
            >
              {kick === undefined ? (
                <span className="text-xs">{i + 1}</span>
              ) : kick ? (
                <Check className="size-4" aria-label="Gol" />
              ) : (
                <X className="size-4" aria-label="Errou" />
              )}
            </li>
          );
        })}
      </ol>
    </div>
  );
}

export function PenaltySimulator() {
  const [a, setA] = useState<Kick[]>([]);
  const [b, setB] = useState<Kick[]>([]);
  useEffect(() => recordTool("penaltis"), []);

  const s = status(a, b);
  const turn: "A" | "B" = a.length === b.length ? "A" : "B";
  const round = Math.max(a.length, b.length);
  const total = Math.max(5, a.length, b.length);
  const sudden = a.length > 5 || (a.length === 5 && b.length === 5 && !s.done);

  const kick = (goal: boolean) => {
    if (s.done) return;
    if (turn === "A") setA([...a, goal]);
    else setB([...b, goal]);
  };

  let message: string;
  if (s.done) {
    const early = a.length + b.length < 10 && a.length <= 5;
    message = `Time ${s.winner} vence por ${Math.max(s.ga, s.gb)} a ${Math.min(s.ga, s.gb)}${
      early ? ", antes de completar as cinco cobranças: o adversário já não alcançava" : ""
    }${a.length > 5 ? ", na morte súbita" : ""}.`;
  } else if (sudden) {
    message = `Morte súbita, série ${round + (turn === "A" ? 1 : 0) - 5}: cobra o time ${turn}.`;
  } else {
    message = `Cobrança ${(turn === "A" ? a.length : b.length) + 1} do time ${turn}.`;
  }

  return (
    <div className="grid gap-6">
      <div className="surface grid gap-4 p-5 sm:p-6">
        <p className="score text-5xl text-mist-50" aria-live="polite">
          {s.ga} <span className="text-2xl text-mist-600">×</span> {s.gb}
        </p>
        <Row name="Time A" kicks={a} total={total} />
        <Row name="Time B" kicks={b} total={total} />
        <p className="text-sm text-mist-500">As cobranças com contorno dourado são de morte súbita.</p>
      </div>

      <div className="surface p-5 sm:p-6" aria-live="polite">
        <p className={`font-display text-2xl font-bold ${s.done ? "text-pitch-400" : "text-mist-50"}`}>{message}</p>
        {!s.done ? (
          <div className="mt-5 grid grid-cols-2 gap-3">
            <button
              type="button"
              onClick={() => kick(true)}
              className="inline-flex min-h-14 items-center justify-center gap-2 rounded-[6px] bg-pitch-500 font-display text-xl font-bold text-white hover:bg-pitch-500/90"
            >
              <Check className="size-6" aria-hidden="true" /> Gol
            </button>
            <button
              type="button"
              onClick={() => kick(false)}
              className="inline-flex min-h-14 items-center justify-center gap-2 rounded-[6px] bg-live-500 font-display text-xl font-bold text-white hover:bg-live-500/90"
            >
              <X className="size-6" aria-hidden="true" /> Errou
            </button>
          </div>
        ) : null}
        <button
          type="button"
          onClick={() => {
            setA([]);
            setB([]);
          }}
          className="mt-4 inline-flex min-h-11 items-center gap-2 rounded-[6px] border border-line px-4 text-sm font-semibold text-mist-200 hover:bg-ink-800"
        >
          <RotateCcw className="size-4" aria-hidden="true" /> Recomeçar
        </button>
      </div>
    </div>
  );
}
