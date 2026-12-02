"use client";

import { useEffect, useMemo, useState } from "react";

import { Quiz } from "@/components/explainer/quiz";
import Link from "@/components/ui/link";
import { explainers, type QuizQuestion } from "@/lib/explainers";
import { quizThemes } from "@/lib/quiz-bank";
import { recordWeeklyQuiz } from "@/lib/progress";

/** Semana ISO no formato AAAA-Sxx, no horário de Brasília. */
function isoWeek(date: Date) {
  const local = new Date(date.toLocaleString("en-US", { timeZone: "America/Sao_Paulo" }));
  const d = new Date(Date.UTC(local.getFullYear(), local.getMonth(), local.getDate()));
  const day = d.getUTCDay() || 7;
  d.setUTCDate(d.getUTCDate() + 4 - day);
  const yearStart = new Date(Date.UTC(d.getUTCFullYear(), 0, 1));
  const week = Math.ceil(((d.getTime() - yearStart.getTime()) / 86_400_000 + 1) / 7);
  return `${d.getUTCFullYear()}-S${String(week).padStart(2, "0")}`;
}

/** Embaralhamento determinístico: todo mundo recebe as mesmas perguntas na mesma semana. */
function seeded(seed: string) {
  let h = 2166136261;
  for (const c of seed) h = Math.imul(h ^ c.charCodeAt(0), 16777619);
  return () => {
    h = Math.imul(h ^ (h >>> 15), 2246822507);
    h = Math.imul(h ^ (h >>> 13), 3266489909);
    return ((h ^= h >>> 16) >>> 0) / 4294967296;
  };
}

type Item = QuizQuestion & { slug: string; title: string; href: string };

export function WeeklyQuiz() {
  const [week, setWeek] = useState<string | null>(null);
  useEffect(() => setWeek(isoWeek(new Date())), []);

  const items = useMemo<Item[]>(() => {
    if (!week) return [];
    const pool: Item[] = [
      ...explainers.flatMap((e) =>
        e.quiz.map((q) => ({ ...q, kicker: e.title.split(":")[0], slug: e.slug, title: e.title, href: `/explica/${e.slug}` })),
      ),
      ...quizThemes.flatMap((t) =>
        t.questions.map((q) => ({ ...q, kicker: t.title, slug: `quiz-${t.slug}`, title: `Quiz: ${t.title}`, href: `/quiz/${t.slug}` })),
      ),
    ];
    const random = seeded(week);
    const shuffled = [...pool];
    for (let i = shuffled.length - 1; i > 0; i -= 1) {
      const j = Math.floor(random() * (i + 1));
      [shuffled[i], shuffled[j]] = [shuffled[j]!, shuffled[i]!];
    }
    // No máximo uma pergunta por explicador, para variar os temas.
    const seen = new Set<string>();
    return shuffled.filter((q) => (seen.has(q.slug) ? false : (seen.add(q.slug), true))).slice(0, 5);
  }, [week]);

  if (!week) return <div className="skeleton h-96 rounded-card" aria-hidden="true" />;

  return (
    <div className="grid gap-8">
      <p className="text-sm text-mist-400">
        Semana <span className="score text-mist-200">{week.replace("-S", " · ")}</span>. As perguntas mudam toda segunda-feira.
      </p>
      <Quiz slug={`semana-${week}`} questions={items} onFinish={() => recordWeeklyQuiz(week)} />
      <div>
        <p className="mb-2 text-sm font-semibold text-mist-300">Para estudar as perguntas desta semana:</p>
        <ul className="grid gap-1.5 text-sm">
          {items.map((q) => (
            <li key={q.slug}>
              <Link href={q.href} className="text-flood-300 underline decoration-flood-500/40 underline-offset-4">
                {q.title}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
