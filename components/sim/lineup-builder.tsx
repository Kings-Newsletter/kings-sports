"use client";

import { useEffect, useState } from "react";

import { recordTool } from "@/lib/progress";

type Role = "GOL" | "ZAG" | "LAT" | "ALA" | "VOL" | "MC" | "MEI" | "PON" | "ATA";

const ROLES: Record<Role, { name: string; text: string }> = {
  GOL: { name: "Goleiro", text: "Único que pode usar as mãos, dentro da própria área. Também começa as jogadas com passes curtos ou longos." },
  ZAG: { name: "Zagueiro", text: "Defende pelo meio, disputa bolas aéreas e marca o centroavante. Em muitos times, inicia a saída de bola." },
  LAT: { name: "Lateral", text: "Defende o lado do campo e sobe ao ataque para cruzar ou dar opção de passe aberto." },
  ALA: { name: "Ala", text: "Lateral mais avançado, usado com três zagueiros. Faz o corredor inteiro, do ataque à defesa." },
  VOL: { name: "Volante", text: "Primeiro homem do meio-campo. Protege a zaga, rouba bolas e distribui o jogo." },
  MC: { name: "Meio-campista", text: "Liga a defesa ao ataque: carrega a bola, chega à área e ajuda a marcar." },
  MEI: { name: "Meia", text: "Camisa 10 clássico: joga entre as linhas do adversário e cria as chances de gol." },
  PON: { name: "Ponta", text: "Atacante aberto pelo lado. Dribla, cruza ou corta para dentro para finalizar." },
  ATA: { name: "Centroavante", text: "Referência no ataque: finaliza, segura a bola de costas e disputa com os zagueiros." },
};

/** Posições em % do campo: x da esquerda para a direita, y do ataque (0) para a defesa (100). */
type Slot = { role: Role; x: number; y: number };

const FORMATIONS: Record<string, { text: string; slots: Slot[] }> = {
  "4-4-2": {
    text: "Duas linhas de quatro e dois atacantes. Compacto e fácil de organizar; perde gente no meio contra um trio de meio-campistas.",
    slots: [
      { role: "LAT", x: 12, y: 70 }, { role: "ZAG", x: 37, y: 76 }, { role: "ZAG", x: 63, y: 76 }, { role: "LAT", x: 88, y: 70 },
      { role: "PON", x: 12, y: 44 }, { role: "VOL", x: 37, y: 50 }, { role: "MC", x: 63, y: 50 }, { role: "PON", x: 88, y: 44 },
      { role: "ATA", x: 37, y: 18 }, { role: "ATA", x: 63, y: 18 },
    ],
  },
  "4-3-3": {
    text: "Três no meio e dois pontas abertos. Favorece a pressão alta e o jogo pelos lados; exige pontas que voltem para marcar.",
    slots: [
      { role: "LAT", x: 12, y: 70 }, { role: "ZAG", x: 37, y: 76 }, { role: "ZAG", x: 63, y: 76 }, { role: "LAT", x: 88, y: 70 },
      { role: "VOL", x: 50, y: 56 }, { role: "MC", x: 28, y: 44 }, { role: "MC", x: 72, y: 44 },
      { role: "PON", x: 14, y: 20 }, { role: "ATA", x: 50, y: 14 }, { role: "PON", x: 86, y: 20 },
    ],
  },
  "4-2-3-1": {
    text: "Dois volantes protegem a defesa e um meia joga atrás do centroavante. Muito usado no Brasil pelo equilíbrio.",
    slots: [
      { role: "LAT", x: 12, y: 70 }, { role: "ZAG", x: 37, y: 76 }, { role: "ZAG", x: 63, y: 76 }, { role: "LAT", x: 88, y: 70 },
      { role: "VOL", x: 37, y: 56 }, { role: "VOL", x: 63, y: 56 },
      { role: "PON", x: 14, y: 34 }, { role: "MEI", x: 50, y: 36 }, { role: "PON", x: 86, y: 34 },
      { role: "ATA", x: 50, y: 14 },
    ],
  },
  "3-5-2": {
    text: "Três zagueiros e alas que fazem o corredor todo. Ganha o meio-campo, mas deixa espaço nas costas dos alas.",
    slots: [
      { role: "ZAG", x: 25, y: 76 }, { role: "ZAG", x: 50, y: 78 }, { role: "ZAG", x: 75, y: 76 },
      { role: "ALA", x: 11, y: 46 }, { role: "VOL", x: 50, y: 56 }, { role: "MC", x: 32, y: 44 }, { role: "MC", x: 68, y: 44 }, { role: "ALA", x: 89, y: 46 },
      { role: "ATA", x: 37, y: 18 }, { role: "ATA", x: 63, y: 18 },
    ],
  },
  "5-3-2": {
    text: "Variação defensiva do 3-5-2: os alas ficam na linha da defesa. Usado para segurar resultado ou contra adversários mais fortes.",
    slots: [
      { role: "ALA", x: 11, y: 64 }, { role: "ZAG", x: 29, y: 76 }, { role: "ZAG", x: 50, y: 78 }, { role: "ZAG", x: 71, y: 76 }, { role: "ALA", x: 89, y: 64 },
      { role: "MC", x: 28, y: 48 }, { role: "VOL", x: 50, y: 52 }, { role: "MC", x: 72, y: 48 },
      { role: "ATA", x: 37, y: 20 }, { role: "ATA", x: 63, y: 20 },
    ],
  },
};

export function LineupBuilder() {
  const names = Object.keys(FORMATIONS);
  const [formation, setFormation] = useState("4-3-3");
  const [selected, setSelected] = useState<number | null>(null);
  useEffect(() => recordTool("escalacao"), []);

  const current = FORMATIONS[formation]!;
  const slots: Slot[] = [{ role: "GOL", x: 50, y: 92 }, ...current.slots];
  const picked = selected !== null ? slots[selected] : null;

  return (
    <div className="grid gap-6 lg:grid-cols-[minmax(0,26rem)_1fr]">
      <div>
        <fieldset>
          <legend className="mb-2 text-sm font-semibold text-mist-200">Formação</legend>
          <div className="flex flex-wrap gap-2">
            {names.map((name) => (
              <button
                key={name}
                type="button"
                aria-pressed={formation === name}
                onClick={() => {
                  setFormation(name);
                  setSelected(null);
                }}
                className={`score min-h-11 rounded-full border px-4 text-lg transition-colors ${
                  formation === name ? "border-flood-500 bg-flood-500/15 text-flood-300" : "border-line text-mist-300 hover:border-flood-500/60"
                }`}
              >
                {name}
              </button>
            ))}
          </div>
        </fieldset>

        <div
          className="relative mt-5 aspect-[68/100] w-full overflow-hidden rounded-card border border-pitch-500/30"
          style={{
            background:
              "repeating-linear-gradient(0deg, rgb(22 101 52 / 0.55) 0 10%, rgb(21 128 61 / 0.5) 10% 20%)",
          }}
        >
          {/* Linhas do campo */}
          <div className="pointer-events-none absolute inset-3 rounded-[4px] border border-white/40" aria-hidden="true" />
          <div className="pointer-events-none absolute inset-x-3 top-1/2 h-px bg-white/40" aria-hidden="true" />
          <div className="pointer-events-none absolute left-1/2 top-1/2 size-[24%] -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/40" aria-hidden="true" />
          <div className="pointer-events-none absolute bottom-3 left-1/2 h-[15%] w-[46%] -translate-x-1/2 border border-b-0 border-white/40" aria-hidden="true" />
          <div className="pointer-events-none absolute left-1/2 top-3 h-[15%] w-[46%] -translate-x-1/2 border border-t-0 border-white/40" aria-hidden="true" />

          {slots.map((slot, index) => (
            <button
              key={`${formation}-${index}`}
              type="button"
              aria-pressed={selected === index}
              aria-label={`${ROLES[slot.role].name}: ver função`}
              onClick={() => setSelected(index)}
              className={`absolute grid size-12 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full font-display text-sm font-bold shadow-lg transition-[left,top,background-color] duration-300 motion-reduce:transition-none ${
                selected === index ? "bg-gold-400 text-ink-950 ring-2 ring-white" : slot.role === "GOL" ? "bg-gold-500 text-ink-950" : "bg-flood-500 text-white"
              }`}
              style={{ left: `${slot.x}%`, top: `${slot.y}%` }}
            >
              {slot.role}
            </button>
          ))}
        </div>
      </div>

      <div className="grid content-start gap-4">
        <div className="surface p-5 sm:p-6">
          <h2 className="score text-4xl text-mist-50">{formation}</h2>
          <p className="mt-2 leading-relaxed text-mist-300">{current.text}</p>
        </div>
        <div className="surface p-5 sm:p-6" aria-live="polite">
          {picked ? (
            <>
              <p className="text-sm font-semibold uppercase tracking-wider text-flood-300">{picked.role}</p>
              <h3 className="font-display text-2xl font-bold text-mist-50">{ROLES[picked.role].name}</h3>
              <p className="mt-2 leading-relaxed text-mist-300">{ROLES[picked.role].text}</p>
            </>
          ) : (
            <p className="text-mist-400">Toque em um jogador no campo para ver o que ele faz nessa formação.</p>
          )}
        </div>
        <p className="text-sm leading-relaxed text-mist-500">
          A formação é só o ponto de partida: com a bola e sem ela, os jogadores mudam de lugar. Um 4-3-3 que defende costuma
          virar 4-5-1, com os pontas recuando.
        </p>
      </div>
    </div>
  );
}
