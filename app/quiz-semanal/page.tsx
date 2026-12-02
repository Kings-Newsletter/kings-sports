import type { Metadata } from "next";

import { NewsletterBox } from "@/components/explainer/newsletter-box";
import { WeeklyQuiz } from "@/components/explainer/weekly-quiz";
import { Container } from "@/components/ui/icons";
import { PageHeader } from "@/components/ui/page-header";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Quiz semanal do esporte",
  description: "Cinco perguntas sobre regras e competições, novas toda semana.",
  path: "/quiz-semanal",
});

// Página estática: as perguntas da semana são escolhidas no navegador.
export const dynamic = "force-static";

export default function WeeklyQuizPage() {
  return (
    <>
      <PageHeader
        title="Quiz semanal"
        section="/quiz-semanal"
        description="Cinco perguntas tiradas dos explicadores, iguais para todo mundo durante a semana. Três semanas completas valem um selo."
      />
      <Container className="grid max-w-3xl gap-12 py-10 sm:py-14">
        <WeeklyQuiz />
        <NewsletterBox />
      </Container>
    </>
  );
}
