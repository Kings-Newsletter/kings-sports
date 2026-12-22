import { CalendarClock, ListChecks } from "lucide-react";
import type { Metadata } from "@/lib/metadata";

import { NewsletterBox } from "@/components/explainer/newsletter-box";
import { Container } from "@/components/ui/icons";
import Link from "@/components/ui/link";
import { PageHeader } from "@/components/ui/page-header";
import { explainers } from "@/lib/explainers";
import { quizThemes } from "@/lib/quiz-bank";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Quiz do esporte",
  description: "Quizzes de regras, história e recordes, F1, NBA e NFL, além do quiz semanal e dos testes de cada explicador.",
  path: "/quiz",
});

export const dynamic = "force-static";

export default function QuizIndexPage() {
  const total = quizThemes.reduce((sum, t) => sum + t.questions.length, 0) + explainers.reduce((sum, e) => sum + e.quiz.length, 0);
  return (
    <>
      <PageHeader title="Quiz" section="/quiz" description={`${total} perguntas para testar o que você sabe, com a explicação de cada resposta.`} />
      <Container className="grid gap-12 py-10 sm:py-14">
        <Link href="/quiz-semanal" className="surface card-lift group flex items-center gap-4 p-5 sm:p-6">
          <span className="grid size-12 shrink-0 place-items-center rounded-[8px] bg-flood-500 text-white">
            <CalendarClock className="size-6" aria-hidden="true" />
          </span>
          <span>
            <span className="block font-display text-2xl font-bold text-mist-50 group-hover:text-flood-300">Quiz semanal</span>
            <span className="block text-sm text-mist-400">Cinco perguntas novas toda segunda-feira, iguais para todo mundo.</span>
          </span>
        </Link>

        <section aria-labelledby="temas">
          <h2 id="temas" className="mb-5 border-b border-line pb-3 font-display text-[1.75rem] font-extrabold text-mist-50">
            Por tema
          </h2>
          <ul className="grid gap-4 md:grid-cols-3">
            {quizThemes.map((theme) => (
              <li key={theme.slug}>
                <Link href={`/quiz/${theme.slug}`} className="surface card-lift group flex h-full flex-col p-5">
                  <ListChecks className="size-6 text-flood-400" aria-hidden="true" />
                  <span className="mt-3 font-display text-xl font-bold text-mist-50 group-hover:text-flood-300">{theme.title}</span>
                  <span className="mt-1 flex-1 text-sm text-mist-400">{theme.description}</span>
                  <span className="mt-3 text-xs text-mist-500">{theme.questions.length} perguntas</span>
                </Link>
              </li>
            ))}
          </ul>
        </section>

        <section aria-labelledby="por-explicador">
          <h2 id="por-explicador" className="mb-5 border-b border-line pb-3 font-display text-[1.75rem] font-extrabold text-mist-50">
            Por explicador
          </h2>
          <ul className="grid gap-2 sm:grid-cols-2">
            {explainers.map((e) => (
              <li key={e.slug}>
                <Link href={`/explica/${e.slug}#teste-rapido`} className="flex items-center justify-between gap-3 rounded-[6px] bg-ink-900 px-4 py-3 text-mist-200 hover:bg-ink-800">
                  <span className="min-w-0">{e.title.split(":")[0]}</span>
                  <span className="shrink-0 text-xs text-mist-500">{e.quiz.length} perguntas</span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
        <NewsletterBox />
      </Container>
    </>
  );
}
