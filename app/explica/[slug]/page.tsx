import { ArrowRight, BookOpenCheck, Calculator, Gamepad2, Lightbulb, ListChecks, Scale, ScrollText, Sparkles } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import type { Metadata } from "@/lib/metadata";
import { notFound } from "@/lib/not-found";

import { ExplainerCard } from "@/components/explainer/explainer-card";
import { MarkRead } from "@/components/explainer/mark-read";
import { NewsletterBox } from "@/components/explainer/newsletter-box";
import { Quiz } from "@/components/explainer/quiz";
import { Container } from "@/components/ui/icons";
import { Island } from "@/lib/island";
import Link from "@/components/ui/link";
import { explainers, getExplainer } from "@/lib/explainers";
import { buildMetadata } from "@/lib/seo";
import { getSport } from "@/lib/sports";

type Params = Promise<{ slug: string }>;

// Todas as páginas saem prontas do build; endereço desconhecido dá 404 sem renderizar.
export const dynamicParams = false;

export function generateStaticParams() {
  return explainers.map((item) => ({ slug: item.slug }));
}

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { slug } = await params;
  const item = getExplainer(slug);
  if (!item) return {};
  return buildMetadata({ title: item.title, description: item.description, path: `/explica/${item.slug}`, type: "article" });
}

function Block({
  id,
  icon: Icon,
  title,
  children,
}: {
  id: string;
  icon: LucideIcon;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section aria-labelledby={id} className="scroll-mt-28">
      <h2 id={id} className="mb-4 flex items-center gap-3 font-display text-[1.6rem] font-bold leading-tight text-mist-50 sm:text-[1.9rem]">
        <span className="grid size-9 shrink-0 place-items-center rounded-[8px] bg-flood-500/15 text-flood-400">
          <Icon className="size-5" aria-hidden="true" />
        </span>
        {title}
      </h2>
      {children}
    </section>
  );
}

const TOC = [
  { id: "pense-assim", label: "Pense assim" },
  { id: "como-funciona", label: "Como funciona" },
  { id: "no-jogo", label: "No jogo" },
  { id: "mito-ou-fato", label: "Mito ou fato" },
  { id: "teste-rapido", label: "Teste rápido" },
];

export default async function ExplainerPage({ params }: { params: Params }) {
  const { slug } = await params;
  const e = getExplainer(slug);
  if (!e) notFound();
  const sport = getSport(e.sport);
  const related = e.related.map(getExplainer).filter((item) => item !== undefined);

  return (
    <article>
      <Island id="mark-read" props={{ slug: e.slug }}><MarkRead slug={e.slug} /></Island>
      <div className="border-b border-line-soft">
        <Container className="max-w-3xl pb-10 pt-8 sm:pt-12">
          <nav aria-label="Trilha" className="mb-5 text-sm text-mist-500">
            <Link href="/" className="hover:text-flood-300">
              Início
            </Link>
            <span aria-hidden="true" className="mx-2 text-mist-600">
              /
            </span>
            <Link href="/explica" className="hover:text-flood-300">
              Explica
            </Link>
          </nav>
          <p className="flex flex-wrap items-center gap-x-3 gap-y-1 text-sm font-semibold text-flood-300">
            <span>{sport?.name ?? e.sport}</span>
            <span className="text-mist-600" aria-hidden="true">
              ·
            </span>
            <span>{e.topic}</span>
            <span className="rounded-[3px] bg-ink-800 px-1.5 py-0.5 text-xs text-mist-300">{e.level}</span>
            <span className="text-xs font-medium text-mist-500">{e.readingMinutes} min de leitura</span>
          </p>
          <h1 className="mt-3 font-display text-[clamp(2rem,5vw,3.25rem)] font-extrabold leading-[1.02] text-mist-50">{e.title}</h1>
          <p className="mt-3 text-xs text-mist-500">Revisado em {e.updatedAt}</p>

          <div className="mt-8 rounded-card border-l-4 border-flood-500 bg-ink-850 p-5 sm:p-6">
            <p className="flex items-center gap-2 font-display text-sm font-bold uppercase tracking-wider text-flood-300">
              <Sparkles className="size-4" aria-hidden="true" />
              Em uma frase
            </p>
            <p className="mt-2 text-lg leading-relaxed text-mist-100 sm:text-xl">{e.oneLiner}</p>
          </div>

          <nav aria-label="Neste explicador" className="mt-6">
            <ul className="no-scrollbar -mx-4 flex gap-2 overflow-x-auto px-4 sm:mx-0 sm:flex-wrap sm:px-0">
              {TOC.map((item) => (
                <li key={item.id} className="shrink-0">
                  <a
                    href={`#${item.id}`}
                    className="inline-flex min-h-10 items-center rounded-full border border-line px-4 text-sm text-mist-300 transition-colors hover:border-flood-500/60 hover:text-flood-300"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </Container>
      </div>

      <Container className="grid max-w-3xl gap-14 py-12">
        <Block id="pense-assim" icon={Lightbulb} title={e.analogy.title}>
          <div className="grid gap-4 text-[1.0625rem] leading-relaxed text-mist-200">
            {e.analogy.paragraphs.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
        </Block>

        <Block id="como-funciona" icon={ListChecks} title="Como funciona">
          <ol className="grid gap-4">
            {e.howItWorks.map((step, index) => (
              <li key={step} className="flex gap-4">
                <span className="score grid size-8 shrink-0 place-items-center rounded-full bg-ink-800 text-flood-300 ring-1 ring-line">
                  {index + 1}
                </span>
                <p className="pt-1 text-[1.0625rem] leading-relaxed text-mist-200">{step}</p>
              </li>
            ))}
          </ol>
        </Block>

        <Block id="no-jogo" icon={Gamepad2} title="O que muda no jogo">
          <ul className="grid gap-4 sm:grid-cols-2">
            {e.inTheGame.map((item) => (
              <li key={item.title} className="surface p-5">
                <h3 className="font-display text-lg font-bold text-mist-50">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-mist-300">{item.text}</p>
              </li>
            ))}
          </ul>
        </Block>

        <Block id="mito-ou-fato" icon={Scale} title="Mito ou fato">
          <div className="grid gap-3">
            <p className="rounded-card border border-live-500/30 bg-live-500/[0.07] p-5 text-[1.0625rem] leading-relaxed text-mist-200">
              <span className="mr-2 font-display font-bold uppercase tracking-wider text-live-400">Mito</span>
              {e.myth.myth}
            </p>
            <p className="rounded-card border border-pitch-500/30 bg-pitch-500/[0.07] p-5 text-[1.0625rem] leading-relaxed text-mist-200">
              <span className="mr-2 font-display font-bold uppercase tracking-wider text-pitch-400">Fato</span>
              {e.myth.fact}
            </p>
          </div>
        </Block>

        <Block id="teste-rapido" icon={BookOpenCheck} title="Teste rápido">
          <Island id="quiz" props={{ slug: e.slug, questions: e.quiz }}><Quiz slug={e.slug} questions={e.quiz} /></Island>
        </Block>

        {e.simulator ? (
          <aside className="surface flex flex-col gap-4 p-6 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="flex items-center gap-2 font-display text-sm font-bold uppercase tracking-wider text-flood-300">
                <Calculator className="size-4" aria-hidden="true" />
                Agora é com você
              </p>
              <h2 className="mt-1 font-display text-2xl font-bold text-mist-50">{e.simulator.title}</h2>
              <p className="mt-1 text-sm text-mist-400">{e.simulator.text}</p>
            </div>
            <Link
              href={e.simulator.href}
              className="inline-flex min-h-12 shrink-0 items-center justify-center gap-2 rounded-[6px] bg-flood-500 px-5 font-semibold text-white hover:bg-flood-600"
            >
              Abrir simulador
              <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
          </aside>
        ) : null}

        <NewsletterBox />

        <section aria-labelledby="fontes">
          <h2 id="fontes" className="mb-3 flex items-center gap-2 font-display text-xl font-bold text-mist-50">
            <ScrollText className="size-5 text-mist-500" aria-hidden="true" />
            Fontes oficiais
          </h2>
          <ul className="grid gap-2 text-sm">
            {e.sources.map((source) => (
              <li key={source.url}>
                <a
                  href={source.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-mist-300 underline decoration-line underline-offset-4 hover:text-flood-300"
                >
                  {source.label}
                  <span className="sr-only"> (abre em nova aba)</span>
                </a>
              </li>
            ))}
          </ul>
        </section>
      </Container>

      {related.length > 0 ? (
        <Container className="pb-6">
          <h2 className="mb-5 border-b border-line pb-3 font-display text-[1.75rem] font-extrabold text-mist-50">Continue aprendendo</h2>
          <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((item) => (
              <li key={item.slug}>
                <ExplainerCard explainer={item} />
              </li>
            ))}
          </ul>
        </Container>
      ) : null}
    </article>
  );
}
