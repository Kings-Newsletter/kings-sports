import type { Metadata } from "@/lib/metadata";
import { notFound } from "@/lib/not-found";

import { NewsletterBox } from "@/components/explainer/newsletter-box";
import { Quiz } from "@/components/explainer/quiz";
import { Container } from "@/components/ui/icons";
import Link from "@/components/ui/link";
import { PageHeader } from "@/components/ui/page-header";
import { Island } from "@/lib/island";
import { getQuizTheme, quizThemes } from "@/lib/quiz-bank";
import { buildMetadata } from "@/lib/seo";

type Params = Promise<{ tema: string }>;

export const dynamicParams = false;

export function generateStaticParams() {
  return quizThemes.map((theme) => ({ tema: theme.slug }));
}

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const theme = getQuizTheme((await params).tema);
  if (!theme) return {};
  return buildMetadata({ title: `Quiz: ${theme.title}`, description: theme.description, path: `/quiz/${theme.slug}` });
}

export default async function QuizThemePage({ params }: { params: Params }) {
  const theme = getQuizTheme((await params).tema);
  if (!theme) notFound();
  return (
    <>
      <PageHeader title={theme.title} section="/quiz" description={theme.description} />
      <Container className="grid max-w-3xl gap-10 py-10 sm:py-14">
        <Island id="quiz" props={{ slug: `quiz-${theme.slug}`, questions: theme.questions }}>
          <Quiz slug={`quiz-${theme.slug}`} questions={theme.questions} />
        </Island>
        <p className="text-sm text-mist-400">
          Mais perguntas no{" "}
          <Link href="/quiz" className="text-flood-300 underline decoration-flood-500/40 underline-offset-4">
            índice de quizzes
          </Link>{" "}
          e nas{" "}
          <Link href="/curiosidades" className="text-flood-300 underline decoration-flood-500/40 underline-offset-4">
            curiosidades
          </Link>
          .
        </p>
        <NewsletterBox />
      </Container>
    </>
  );
}
