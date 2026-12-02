"use client";

import { CheckCircle2, Circle, ListChecks } from "lucide-react";
import { useEffect, useState } from "react";

import Link from "@/components/ui/link";
import { getExplainer } from "@/lib/explainers";
import { loadProgress } from "@/lib/progress";
import { getQuizTheme } from "@/lib/quiz-bank";
import { studyTrails } from "@/lib/studies";

/** Trilhas com o progresso do leitor (lido no navegador; no HTML do build, tudo aparece por fazer). */
export function StudyTrails() {
  const [read, setRead] = useState<string[]>([]);
  useEffect(() => setRead(loadProgress().read), []);

  return (
    <ol className="grid gap-8">
      {studyTrails.map((trail, index) => {
        const done = trail.steps.filter((slug) => read.includes(slug)).length;
        const next = trail.steps.find((slug) => !read.includes(slug));
        const quiz = trail.quiz ? getQuizTheme(trail.quiz) : undefined;
        return (
          <li key={trail.slug} id={trail.slug} className="surface scroll-mt-28 p-5 sm:p-7">
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div className="max-w-2xl">
                <p className="text-sm font-semibold text-flood-300">Trilha {index + 1}</p>
                <h2 className="font-display text-2xl font-bold text-mist-50 sm:text-3xl">{trail.title}</h2>
                <p className="mt-1 text-mist-400">{trail.description}</p>
              </div>
              <p className="score text-3xl text-mist-50" aria-label={`${done} de ${trail.steps.length} lidos`}>
                {done}
                <span className="text-lg text-mist-500">/{trail.steps.length}</span>
              </p>
            </div>
            <div className="mt-4 h-2 overflow-hidden rounded-full bg-ink-800" aria-hidden="true">
              <div className="h-full rounded-full bg-flood-500 transition-[width]" style={{ width: `${(done / trail.steps.length) * 100}%` }} />
            </div>
            <ol className="mt-5 grid gap-2">
              {trail.steps.map((slug, stepIndex) => {
                const explainer = getExplainer(slug);
                if (!explainer) return null;
                const isRead = read.includes(slug);
                return (
                  <li key={slug}>
                    <Link
                      href={`/explica/${slug}`}
                      className={`flex items-center gap-3 rounded-[6px] px-4 py-3 transition-colors ${
                        slug === next ? "bg-flood-500/10 ring-1 ring-flood-500/40" : "bg-ink-900 hover:bg-ink-800"
                      }`}
                    >
                      {isRead ? (
                        <CheckCircle2 className="size-5 shrink-0 text-pitch-400" aria-label="Lido" />
                      ) : (
                        <Circle className="size-5 shrink-0 text-mist-600" aria-label="Ainda não lido" />
                      )}
                      <span className="score w-5 text-mist-500">{stepIndex + 1}</span>
                      <span className="min-w-0 flex-1 text-mist-100">{explainer.title}</span>
                      {slug === next ? <span className="shrink-0 text-xs font-semibold text-flood-300">Próximo</span> : null}
                    </Link>
                  </li>
                );
              })}
            </ol>
            {quiz ? (
              <Link
                href={`/quiz/${quiz.slug}`}
                className="mt-4 inline-flex min-h-11 items-center gap-2 rounded-[6px] border border-line px-4 text-sm font-semibold text-mist-200 hover:border-flood-500/60 hover:text-flood-300"
              >
                <ListChecks className="size-4" aria-hidden="true" />
                Feche a trilha com o quiz &quot;{quiz.title}&quot;
              </Link>
            ) : null}
          </li>
        );
      })}
    </ol>
  );
}
