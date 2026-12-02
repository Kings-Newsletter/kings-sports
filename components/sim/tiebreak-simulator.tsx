"use client";

import { useEffect, useState } from "react";

import { NumberField } from "@/components/sim/number-field";
import { recordTool } from "@/lib/progress";

type Team = {
  name: string;
  points: number;
  wins: number;
  goalDiff: number;
  goalsFor: number;
  red: number;
  yellow: number;
};

type Criterion = {
  label: string;
  /** Diferença A − B no critério; positivo favorece A. */
  compare: (a: Team, b: Team, h2h: "a" | "b" | "empate") => number;
  describe: (a: Team, b: Team) => string;
};

// Ordem do regulamento recente da Série A (confira o da temporada no site da CBF).
const CRITERIA: Criterion[] = [
  { label: "Pontos", compare: (a, b) => a.points - b.points, describe: (a, b) => `${a.points} × ${b.points}` },
  { label: "Vitórias", compare: (a, b) => a.wins - b.wins, describe: (a, b) => `${a.wins} × ${b.wins}` },
  { label: "Saldo de gols", compare: (a, b) => a.goalDiff - b.goalDiff, describe: (a, b) => `${a.goalDiff} × ${b.goalDiff}` },
  { label: "Gols marcados", compare: (a, b) => a.goalsFor - b.goalsFor, describe: (a, b) => `${a.goalsFor} × ${b.goalsFor}` },
  {
    label: "Confronto direto",
    compare: (_a, _b, h2h) => (h2h === "a" ? 1 : h2h === "b" ? -1 : 0),
    describe: () => "resultado somado dos jogos entre os dois",
  },
  { label: "Menos cartões vermelhos", compare: (a, b) => b.red - a.red, describe: (a, b) => `${a.red} × ${b.red}` },
  { label: "Menos cartões amarelos", compare: (a, b) => b.yellow - a.yellow, describe: (a, b) => `${a.yellow} × ${b.yellow}` },
];

function TeamForm({ id, team, onChange }: { id: string; team: Team; onChange: (team: Team) => void }) {
  const set = (key: keyof Team) => (value: number) => onChange({ ...team, [key]: value });
  return (
    <fieldset className="surface grid gap-4 p-5">
      <legend className="sr-only">{team.name}</legend>
      <div className="grid gap-1.5">
        <label htmlFor={`${id}-nome`} className="text-sm font-semibold text-mist-200">
          Nome do time
        </label>
        <input
          id={`${id}-nome`}
          value={team.name}
          maxLength={30}
          onChange={(event) => onChange({ ...team, name: event.target.value || "Time" })}
          className="min-h-12 rounded-[6px] border border-line bg-ink-900 px-3 font-display text-xl font-bold text-mist-50 focus:border-flood-500"
        />
      </div>
      <div className="grid grid-cols-2 gap-4">
        <NumberField id={`${id}-pontos`} label="Pontos" value={team.points} onChange={set("points")} />
        <NumberField id={`${id}-vitorias`} label="Vitórias" value={team.wins} onChange={set("wins")} />
        <NumberField id={`${id}-saldo`} label="Saldo" value={team.goalDiff} onChange={set("goalDiff")} min={-200} />
        <NumberField id={`${id}-gols`} label="Gols pró" value={team.goalsFor} onChange={set("goalsFor")} />
        <NumberField id={`${id}-vermelhos`} label="Vermelhos" value={team.red} onChange={set("red")} />
        <NumberField id={`${id}-amarelos`} label="Amarelos" value={team.yellow} onChange={set("yellow")} />
      </div>
    </fieldset>
  );
}

export function TiebreakSimulator() {
  const [a, setA] = useState<Team>({ name: "Time A", points: 60, wins: 18, goalDiff: 15, goalsFor: 50, red: 3, yellow: 70 });
  const [b, setB] = useState<Team>({ name: "Time B", points: 60, wins: 17, goalDiff: 20, goalsFor: 55, red: 2, yellow: 65 });
  const [h2h, setH2h] = useState<"a" | "b" | "empate">("empate");

  useEffect(() => recordTool("desempate"), []);

  const decisive = CRITERIA.findIndex((c) => c.compare(a, b, h2h) !== 0);
  const winner = decisive === -1 ? null : CRITERIA[decisive]!.compare(a, b, h2h) > 0 ? a : b;

  return (
    <div className="grid gap-8">
      <div className="grid gap-4 md:grid-cols-2">
        <TeamForm id="a" team={a} onChange={setA} />
        <TeamForm id="b" team={b} onChange={setB} />
      </div>
      <fieldset className="surface p-5">
        <legend className="mb-3 text-sm font-semibold text-mist-200">Quem levou a melhor no confronto direto?</legend>
        <div className="flex flex-wrap gap-2">
          {(
            [
              ["a", a.name],
              ["empate", "Empataram"],
              ["b", b.name],
            ] as const
          ).map(([key, label]) => (
            <button
              key={key}
              type="button"
              aria-pressed={h2h === key}
              onClick={() => setH2h(key)}
              className={`min-h-11 rounded-full border px-4 text-sm transition-colors ${
                h2h === key ? "border-flood-500 bg-flood-500/15 text-flood-300" : "border-line text-mist-300 hover:border-flood-500/60"
              }`}
            >
              {label}
            </button>
          ))}
        </div>
      </fieldset>

      <section aria-live="polite" className="surface p-6">
        <h2 className="font-display text-2xl font-bold text-mist-50">
          {winner
            ? decisive === 0
              ? `${winner.name} fica à frente por ter mais pontos.`
              : `${winner.name} fica à frente no critério "${CRITERIA[decisive]!.label.toLowerCase()}".`
            : "Empate em tudo: o regulamento manda decidir por sorteio."}
        </h2>
        <ol className="mt-5 grid gap-2">
          {CRITERIA.map((c, index) => {
            const diff = c.compare(a, b, h2h);
            const state = decisive === -1 || index < decisive ? "tied" : index === decisive ? "decides" : "unused";
            return (
              <li
                key={c.label}
                className={`flex flex-wrap items-center justify-between gap-2 rounded-[6px] px-4 py-3 text-sm ${
                  state === "decides" ? "bg-flood-500/15 text-mist-50 ring-1 ring-flood-500/50" : state === "tied" ? "bg-ink-900 text-mist-300" : "text-mist-600"
                }`}
              >
                <span className="font-semibold">
                  {index + 1}. {c.label}
                </span>
                <span>
                  {c.describe(a, b)}
                  {state === "tied" ? " · empate" : state === "decides" ? ` · ${diff > 0 ? a.name : b.name}` : " · não precisou"}
                </span>
              </li>
            );
          })}
        </ol>
      </section>
    </div>
  );
}
