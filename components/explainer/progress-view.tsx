"use client";

import { Award, CheckCircle2, Circle, Lock } from "lucide-react";
import { useEffect, useState } from "react";

import Link from "@/components/ui/link";
import { explainers } from "@/lib/explainers";
import { loadProgress, type Progress } from "@/lib/progress";

/** Painel do "Meu progresso". Lê só o navegador; no HTML do build sai vazio. */
export function ProgressView() {
  const [progress, setProgress] = useState<Progress | null>(null);
  useEffect(() => setProgress(loadProgress()), []);

  if (!progress) return <div className="skeleton h-64 rounded-card" aria-hidden="true" />;

  const earned = progress.badges.filter((b) => b.earned).length;

  return (
    <div className="grid gap-12">
      <dl className="grid gap-4 sm:grid-cols-3">
        {[
          { label: "Explicadores lidos", value: `${progress.read.length} de ${explainers.length}` },
          { label: "Testes feitos", value: String(Object.keys(progress.quizzes).length) },
          { label: "Selos", value: `${earned} de ${progress.badges.length}` },
        ].map((item) => (
          <div key={item.label} className="surface p-5">
            <dt className="text-sm text-mist-400">{item.label}</dt>
            <dd className="score mt-1 text-3xl text-mist-50">{item.value}</dd>
          </div>
        ))}
      </dl>

      <section aria-labelledby="selos">
        <h2 id="selos" className="mb-5 border-b border-line pb-3 font-display text-[1.75rem] font-extrabold text-mist-50">
          Selos
        </h2>
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {progress.badges.map((badge) => (
            <li
              key={badge.id}
              className={`flex gap-4 rounded-card border p-5 ${badge.earned ? "border-gold-500/40 bg-gold-500/[0.07]" : "border-line-soft bg-ink-900/50"}`}
            >
              <span
                className={`grid size-11 shrink-0 place-items-center rounded-full ${badge.earned ? "bg-gold-500/20 text-gold-300" : "bg-ink-800 text-mist-600"}`}
              >
                {badge.earned ? <Award className="size-5" aria-hidden="true" /> : <Lock className="size-5" aria-hidden="true" />}
              </span>
              <span>
                <span className={`block font-display text-lg font-bold ${badge.earned ? "text-mist-50" : "text-mist-400"}`}>{badge.title}</span>
                <span className="block text-sm text-mist-500">{badge.text}</span>
                <span className="sr-only">{badge.earned ? "Conquistado" : "Ainda não conquistado"}</span>
              </span>
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="trilha">
        <h2 id="trilha" className="mb-5 border-b border-line pb-3 font-display text-[1.75rem] font-extrabold text-mist-50">
          Explicadores
        </h2>
        <ul className="grid gap-2">
          {explainers.map((e) => {
            const read = progress.read.includes(e.slug);
            const quiz = progress.quizzes[e.slug];
            return (
              <li key={e.slug}>
                <Link href={`/explica/${e.slug}`} className="surface card-lift flex items-center gap-4 p-4">
                  {read ? (
                    <CheckCircle2 className="size-5 shrink-0 text-pitch-400" aria-label="Lido" />
                  ) : (
                    <Circle className="size-5 shrink-0 text-mist-600" aria-label="Ainda não lido" />
                  )}
                  <span className="min-w-0 flex-1 font-medium text-mist-100">{e.title}</span>
                  {quiz ? (
                    <span className="score shrink-0 rounded-[3px] bg-ink-800 px-2 py-0.5 text-sm text-mist-200">
                      {quiz.correct}/{quiz.total}
                    </span>
                  ) : null}
                </Link>
              </li>
            );
          })}
        </ul>
      </section>
    </div>
  );
}
