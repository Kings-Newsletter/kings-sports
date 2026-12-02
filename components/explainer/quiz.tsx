"use client";

import { Check, RotateCcw, X } from "lucide-react";
import { useState } from "react";

import type { QuizQuestion } from "@/lib/explainers";
import { recordQuiz } from "@/lib/progress";

/** Teste rápido de três perguntas no fim do explicador. Roda só no navegador. */
export function Quiz({
  slug,
  questions,
  onFinish,
}: {
  slug: string;
  questions: QuizQuestion[];
  /** Chamado quando todas as perguntas foram respondidas. Sem ele, grava o teste do explicador. */
  onFinish?: (correct: number) => void;
}) {
  const [answers, setAnswers] = useState<(number | null)[]>(() => questions.map(() => null));
  const done = answers.every((a) => a !== null);
  const correct = answers.filter((a, i) => a === questions[i]!.correctIndex).length;

  const choose = (qi: number, oi: number) => {
    if (answers[qi] !== null) return;
    const next = answers.map((a, i) => (i === qi ? oi : a));
    setAnswers(next);
    if (next.every((a) => a !== null)) {
      const score = next.filter((a, i) => a === questions[i]!.correctIndex).length;
      if (onFinish) onFinish(score);
      else recordQuiz(slug, score, questions.length);
    }
  };

  return (
    <div className="grid gap-6">
      {questions.map((q, qi) => {
        const answered = answers[qi];
        return (
          <fieldset key={q.question} className="surface p-5 sm:p-6">
            <legend className="sr-only">Pergunta {qi + 1}</legend>
            {q.kicker ? <p className="mb-1.5 text-sm font-semibold text-flood-300">{q.kicker}</p> : null}
            <p className="font-display text-lg font-bold leading-snug text-mist-50">
              <span className="mr-2 text-flood-400">{qi + 1}.</span>
              {q.question}
            </p>
            <ul className="mt-4 grid gap-2">
              {q.options.map((option, oi) => {
                const isCorrect = oi === q.correctIndex;
                const picked = answered === oi;
                let tone = "border-line bg-ink-900 text-mist-200 hover:border-flood-500/60";
                if (answered !== null) {
                  if (isCorrect) tone = "border-pitch-500/60 bg-pitch-500/10 text-mist-50";
                  else if (picked) tone = "border-live-500/60 bg-live-500/10 text-mist-100";
                  else tone = "border-line-soft bg-ink-900/60 text-mist-500";
                }
                return (
                  <li key={option}>
                    <button
                      type="button"
                      disabled={answered !== null}
                      aria-pressed={picked}
                      onClick={() => choose(qi, oi)}
                      className={`flex min-h-12 w-full items-center justify-between gap-3 rounded-[6px] border px-4 py-3 text-left text-[0.95rem] transition-colors disabled:cursor-default ${tone}`}
                    >
                      <span>{option}</span>
                      {answered !== null && isCorrect ? <Check className="size-5 shrink-0 text-pitch-400" aria-label="Resposta certa" /> : null}
                      {answered !== null && picked && !isCorrect ? <X className="size-5 shrink-0 text-live-400" aria-label="Sua resposta" /> : null}
                    </button>
                  </li>
                );
              })}
            </ul>
            {answered !== null ? (
              <p className="mt-4 text-sm leading-relaxed text-mist-300" role="status">
                <strong className={answered === q.correctIndex ? "text-pitch-400" : "text-live-400"}>
                  {answered === q.correctIndex ? "Isso mesmo. " : "Não foi dessa vez. "}
                </strong>
                {q.why}
              </p>
            ) : null}
          </fieldset>
        );
      })}

      {done ? (
        <div className="flex flex-wrap items-center justify-between gap-4 rounded-card border border-flood-500/30 bg-flood-500/10 p-5">
          <p className="font-display text-xl font-bold text-mist-50" role="status">
            Você acertou {correct} de {questions.length}.
          </p>
          <button
            type="button"
            onClick={() => setAnswers(questions.map(() => null))}
            className="inline-flex min-h-11 items-center gap-2 rounded-[6px] border border-line px-4 text-sm font-semibold text-mist-200 hover:bg-ink-800"
          >
            <RotateCcw className="size-4" aria-hidden="true" />
            Refazer
          </button>
        </div>
      ) : null}
    </div>
  );
}
