"use client";

import { useEffect, useMemo, useState } from "react";

import { NumberField } from "@/components/sim/number-field";
import { recordTool } from "@/lib/progress";

/** Pontos do Grande Prêmio (1º ao 10º) e da sprint (1º ao 8º). */
const RACE_POINTS = [25, 18, 15, 12, 10, 8, 6, 4, 2, 1];
const SPRINT_POINTS = [8, 7, 6, 5, 4, 3, 2, 1];

export type F1Driver = { name: string; points: number };
export type F1Session = { title: string; sprint: boolean; kickoff?: string };

function pointsFor(position: number, sprint: boolean) {
  const table = sprint ? SPRINT_POINTS : RACE_POINTS;
  return position >= 1 && position <= table.length ? table[position - 1]! : 0;
}

function PositionSelect({ id, label, value, onChange }: { id: string; label: string; value: number; onChange: (v: number) => void }) {
  return (
    <label htmlFor={id} className="grid gap-1 text-xs text-mist-400">
      {label}
      <select
        id={id}
        value={value}
        onChange={(event) => onChange(Number(event.target.value))}
        className="min-h-11 rounded-[6px] border border-line bg-ink-900 px-2 text-base text-mist-50"
      >
        {Array.from({ length: 20 }, (_, i) => (
          <option key={i + 1} value={i + 1}>
            {i + 1}º
          </option>
        ))}
        <option value={0}>Abandono</option>
      </select>
    </label>
  );
}

export function F1Calculator({ drivers, sessions }: { drivers: F1Driver[]; sessions: F1Session[] }) {
  // A página é gerada no build: as sessões que já passaram saem aqui, no navegador.
  const [nowMs, setNowMs] = useState<number | null>(null);
  useEffect(() => {
    recordTool("f1");
    setNowMs(Date.now());
  }, []);
  const upcoming = nowMs === null ? sessions : sessions.filter((s) => !s.kickoff || Date.parse(s.kickoff) > nowMs);
  const fallbackSessions: F1Session[] = upcoming.length > 0 ? upcoming : [{ title: "Próxima corrida", sprint: false }];
  const [a, setA] = useState<F1Driver>(drivers[0] ?? { name: "Piloto A", points: 0 });
  const [b, setB] = useState<F1Driver>(drivers[1] ?? { name: "Piloto B", points: 0 });
  const [picks, setPicks] = useState<Record<string, { a: number; b: number }>>({});
  const keyOf = (s: F1Session, i: number) => `${s.title}|${s.kickoff ?? i}`;
  const results = fallbackSessions.map((s, i) => picks[keyOf(s, i)] ?? { a: 1, b: 2 });
  const setResult = (i: number, value: { a: number; b: number }) =>
    setPicks({ ...picks, [keyOf(fallbackSessions[i]!, i)]: value });

  const maxLeft = fallbackSessions.reduce((sum, s) => sum + pointsFor(1, s.sprint), 0);
  const totalA = a.points + results.reduce((sum, r, i) => sum + pointsFor(r.a, fallbackSessions[i]!.sprint), 0);
  const totalB = b.points + results.reduce((sum, r, i) => sum + pointsFor(r.b, fallbackSessions[i]!.sprint), 0);
  const leader = a.points >= b.points ? a : b;
  const chaser = leader === a ? b : a;
  const gap = leader.points - chaser.points;
  const decided = gap > maxLeft;

  const pick = (who: "a" | "b") => (name: string) => {
    const driver = drivers.find((d) => d.name === name);
    if (!driver) return;
    if (who === "a") setA(driver);
    else setB(driver);
  };

  const verdict = useMemo(() => {
    if (totalA === totalB) return `Empate em ${totalA} pontos: decide quem tiver mais vitórias na temporada.`;
    const winner = totalA > totalB ? a : b;
    return `${winner.name} termina na frente: ${Math.max(totalA, totalB)} a ${Math.min(totalA, totalB)}.`;
  }, [a, b, totalA, totalB]);

  return (
    <div className="grid gap-6">
      <div className="grid gap-4 md:grid-cols-2">
        {([
          ["a", a, setA],
          ["b", b, setB],
        ] as const).map(([key, driver, set]) => (
          <fieldset key={key} className="surface grid gap-4 p-5">
            <legend className="sr-only">Piloto {key.toUpperCase()}</legend>
            {drivers.length > 0 ? (
              <label className="grid gap-1.5 text-sm font-semibold text-mist-200" htmlFor={`piloto-${key}`}>
                Piloto
                <select
                  id={`piloto-${key}`}
                  value={driver.name}
                  onChange={(event) => pick(key)(event.target.value)}
                  className="min-h-12 rounded-[6px] border border-line bg-ink-900 px-3 font-display text-lg font-bold text-mist-50"
                >
                  {drivers.map((d) => (
                    <option key={d.name} value={d.name}>
                      {d.name} ({d.points})
                    </option>
                  ))}
                </select>
              </label>
            ) : null}
            <NumberField id={`pontos-${key}`} label="Pontos atuais" value={driver.points} onChange={(v) => set({ ...driver, points: v })} max={2000} />
          </fieldset>
        ))}
      </div>

      <div className={`rounded-card border p-5 ${decided ? "border-gold-500/40 bg-gold-500/[0.07]" : "border-line-soft bg-ink-850"}`}>
        <p className="text-mist-200">
          Ainda há <strong className="text-mist-50">{maxLeft} pontos</strong> em disputa nas sessões que faltam, e a diferença entre
          os dois é de <strong className="text-mist-50">{gap}</strong>.{" "}
          {decided
            ? `Mesmo vencendo tudo, ${chaser.name} não alcança ${leader.name}: entre os dois, a conta já está fechada.`
            : `${chaser.name} ainda pode alcançar ${leader.name} se tirar a diferença nas próximas corridas.`}
        </p>
      </div>

      <section aria-labelledby="sessoes" className="surface p-5 sm:p-6">
        <h2 id="sessoes" className="font-display text-xl font-bold text-mist-50">
          Escolha as posições em cada sessão que falta
        </h2>
        <ul className="mt-4 grid gap-4">
          {fallbackSessions.map((session, i) => (
            <li key={`${session.title}-${i}`} className="grid gap-3 rounded-[6px] bg-ink-900 p-4 sm:grid-cols-[1fr_8rem_8rem] sm:items-end">
              <p className="font-medium text-mist-100">
                {session.title}
                {session.sprint ? <span className="ml-2 rounded-[3px] bg-gold-500/15 px-1.5 text-xs font-semibold text-gold-300">Sprint</span> : null}
              </p>
              <PositionSelect
                id={`s${i}-a`}
                label={a.name}
                value={results[i]!.a}
                onChange={(v) => setResult(i, { ...results[i]!, a: v })}
              />
              <PositionSelect
                id={`s${i}-b`}
                label={b.name}
                value={results[i]!.b}
                onChange={(v) => setResult(i, { ...results[i]!, b: v })}
              />
            </li>
          ))}
        </ul>
      </section>

      <div className="surface p-6" aria-live="polite">
        <p className="font-display text-2xl font-bold text-mist-50">{verdict}</p>
        <p className="mt-2 text-sm text-mist-500">
          Pontuação: Grande Prêmio de 25 a 1 ponto (1º ao 10º); sprint de 8 a 1 (1º ao 8º).
        </p>
      </div>
    </div>
  );
}
