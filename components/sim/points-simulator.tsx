"use client";

import { useEffect, useMemo, useState } from "react";

import { NumberField } from "@/components/sim/number-field";
import { recordTool } from "@/lib/progress";

const PRESETS = [
  { label: "Escapar do rebaixamento", value: 45 },
  { label: "Vaga na Libertadores", value: 60 },
  { label: "Brigar pelo título", value: 75 },
];

function pct(value: number) {
  return `${(value * 100).toLocaleString("pt-BR", { maximumFractionDigits: 1 })}%`;
}

/**
 * Caminhos possíveis (vitórias e empates) para somar `needed` pontos em `left`
 * jogos: do que usa menos jogos (só vitórias) ao que depende de mais empates.
 */
function paths(needed: number, left: number) {
  const feasible: { wins: number; draws: number }[] = [];
  for (let wins = Math.ceil(needed / 3); wins >= 0; wins -= 1) {
    const draws = Math.max(0, needed - wins * 3);
    if (wins + draws <= left) feasible.push({ wins, draws });
  }
  if (feasible.length <= 4) return feasible;
  const step = (feasible.length - 1) / 3;
  return [0, 1, 2, 3].map((i) => feasible[Math.round(i * step)]!);
}

export function PointsSimulator() {
  const [played, setPlayed] = useState(20);
  const [points, setPoints] = useState(28);
  const [rounds, setRounds] = useState(38);
  const [target, setTarget] = useState(45);

  useEffect(() => recordTool("pontos"), []);

  const safePlayed = Math.min(played, rounds);
  const left = rounds - safePlayed;
  const needed = target - points;
  const max = points + left * 3;
  const pace = safePlayed > 0 ? points / (safePlayed * 3) : 0;
  const projection = safePlayed > 0 ? Math.round((points / safePlayed) * rounds) : points;
  const options = useMemo(() => (needed > 0 ? paths(needed, left) : []), [needed, left]);

  let verdict: { tone: string; text: string };
  if (needed <= 0) verdict = { tone: "text-pitch-400", text: `A meta de ${target} pontos já foi alcançada.` };
  else if (needed > left * 3)
    verdict = { tone: "text-live-400", text: `Não dá mais: mesmo vencendo os ${left} jogos restantes, o time chega a ${max} pontos.` };
  else
    verdict = {
      tone: "text-mist-50",
      text: `Faltam ${needed} pontos em ${left} jogos: ${pct(needed / (left * 3))} de aproveitamento daqui até o fim.`,
    };

  return (
    <div className="grid gap-8 lg:grid-cols-[minmax(0,22rem)_1fr]">
      <form className="surface grid content-start gap-5 p-5 sm:p-6" onSubmit={(event) => event.preventDefault()}>
        <div className="grid grid-cols-2 gap-4">
          <NumberField id="jogos" label="Jogos disputados" value={played} onChange={setPlayed} max={rounds} />
          <NumberField id="pontos" label="Pontos do time" value={points} onChange={setPoints} max={rounds * 3} />
          <NumberField id="rodadas" label="Total de rodadas" value={rounds} onChange={setRounds} min={1} max={60} hint="Série A: 38." />
          <NumberField id="meta" label="Meta de pontos" value={target} onChange={setTarget} max={rounds * 3} />
        </div>
        <fieldset>
          <legend className="mb-2 text-sm font-semibold text-mist-200">Metas de referência</legend>
          <div className="flex flex-wrap gap-2">
            {PRESETS.map((preset) => (
              <button
                key={preset.label}
                type="button"
                aria-pressed={target === preset.value}
                onClick={() => setTarget(preset.value)}
                className={`min-h-10 rounded-full border px-3 text-sm transition-colors ${
                  target === preset.value ? "border-flood-500 bg-flood-500/15 text-flood-300" : "border-line text-mist-300 hover:border-flood-500/60"
                }`}
              >
                {preset.label} ({preset.value})
              </button>
            ))}
          </div>
          <p className="mt-2 text-xs leading-relaxed text-mist-500">
            São números redondos que o noticiário costuma citar, não regra. A pontuação de corte muda a cada temporada.
          </p>
        </fieldset>
      </form>

      <div className="grid content-start gap-5">
        <div className="surface p-6" aria-live="polite">
          <p className={`font-display text-2xl font-bold leading-snug ${verdict.tone}`}>{verdict.text}</p>
          {options.length > 0 ? (
            <>
              <p className="mt-5 text-sm font-semibold text-mist-300">Alguns caminhos possíveis:</p>
              <ul className="mt-2 grid gap-2 sm:grid-cols-2">
                {options.map((o) => (
                  <li key={`${o.wins}-${o.draws}`} className="rounded-[6px] bg-ink-900 px-4 py-3 text-mist-200">
                    <span className="score text-lg text-mist-50">{o.wins}</span> {o.wins === 1 ? "vitória" : "vitórias"}
                    {o.draws > 0 ? (
                      <>
                        {" "}e <span className="score text-lg text-mist-50">{o.draws}</span> {o.draws === 1 ? "empate" : "empates"}
                      </>
                    ) : null}
                  </li>
                ))}
              </ul>
            </>
          ) : null}
        </div>

        <dl className="grid gap-4 sm:grid-cols-3">
          {[
            { label: "Aproveitamento até aqui", value: safePlayed > 0 ? pct(pace) : "–" },
            { label: "Se mantiver o ritmo", value: `${projection} pontos` },
            { label: "Máximo possível", value: `${max} pontos` },
          ].map((item) => (
            <div key={item.label} className="surface p-5">
              <dt className="text-sm text-mist-400">{item.label}</dt>
              <dd className="score mt-1 text-3xl text-mist-50">{item.value}</dd>
            </div>
          ))}
        </dl>
        <p className="text-sm leading-relaxed text-mist-500">
          O &quot;ritmo&quot; multiplica a média de pontos por jogo pelo total de rodadas. É uma conta simples: não leva em
          conta a força dos adversários que faltam nem os jogos em casa e fora.
        </p>
      </div>
    </div>
  );
}
