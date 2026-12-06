import type { Metadata } from "@/lib/metadata";

import { NewsletterBox } from "@/components/explainer/newsletter-box";
import { Container } from "@/components/ui/icons";
import Link from "@/components/ui/link";
import { PageHeader } from "@/components/ui/page-header";
import { glossary } from "@/lib/glossary";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Glossário do esporte",
  description: "Aproveitamento, Z4, VAR, SAF, pole position, play-in: os termos do noticiário esportivo em uma frase.",
  path: "/glossario",
});

export const dynamic = "force-static";

const SPORTS = ["Geral", "Futebol", "Fórmula 1", "Basquete"] as const;

export default function GlossaryPage() {
  return (
    <>
      <PageHeader
        title="Glossário"
        section="/glossario"
        description="Para quando o narrador ou a notícia usa uma palavra que ninguém explicou. Os termos com explicador levam ao texto completo."
      >
        <nav aria-label="Modalidades do glossário">
          <ul className="flex flex-wrap gap-2">
            {SPORTS.map((sport) => (
              <li key={sport}>
                <a
                  href={`#${sport.toLowerCase().replace(/\s+/g, "-").normalize("NFD").replace(/[̀-ͯ]/g, "")}`}
                  className="inline-flex min-h-10 items-center rounded-full border border-line px-4 text-sm text-mist-300 hover:border-flood-500/60 hover:text-flood-300"
                >
                  {sport}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </PageHeader>
      <Container className="grid gap-12 py-10 sm:py-14">
        {SPORTS.map((sport) => {
          const terms = glossary.filter((t) => t.sport === sport).sort((a, b) => a.term.localeCompare(b.term, "pt-BR"));
          const anchor = sport.toLowerCase().replace(/\s+/g, "-").normalize("NFD").replace(/[̀-ͯ]/g, "");
          return (
            <section key={sport} id={anchor} aria-labelledby={`${anchor}-titulo`} className="scroll-mt-28">
              <h2 id={`${anchor}-titulo`} className="mb-5 border-b border-line pb-3 font-display text-[1.75rem] font-extrabold text-mist-50">
                {sport}
              </h2>
              <dl className="grid gap-4 md:grid-cols-2">
                {terms.map((t) => (
                  <div key={t.id} id={t.id} className="surface scroll-mt-28 p-5">
                    <dt className="font-display text-xl font-bold text-mist-50">{t.term}</dt>
                    <dd className="mt-1.5 text-[0.95rem] leading-relaxed text-mist-300">{t.definition}</dd>
                    {t.example ? <dd className="mt-2 text-sm text-mist-500">Exemplo: {t.example}</dd> : null}
                    {t.explainer ? (
                      <dd className="mt-3">
                        <Link
                          href={`/explica/${t.explainer}`}
                          className="text-sm font-medium text-flood-300 underline decoration-flood-500/40 underline-offset-4 hover:text-flood-400"
                        >
                          Entenda melhor
                        </Link>
                      </dd>
                    ) : null}
                  </div>
                ))}
              </dl>
            </section>
          );
        })}
        <NewsletterBox />
      </Container>
    </>
  );
}
