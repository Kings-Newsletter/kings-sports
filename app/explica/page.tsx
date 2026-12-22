import type { Metadata } from "@/lib/metadata";

import { ExplainerCard } from "@/components/explainer/explainer-card";
import { NewsletterBox } from "@/components/explainer/newsletter-box";
import { Container } from "@/components/ui/icons";
import { PageHeader } from "@/components/ui/page-header";
import { explainers } from "@/lib/explainers";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Explica: o esporte explicado do zero",
  description:
    "Regras, táticas, formatos de competição e o dinheiro do futebol, além de Fórmula 1, NBA e NFL, explicados para quem está começando.",
  path: "/explica",
});

export const dynamic = "force-static";

const GROUPS = [
  { topic: "Regras", text: "O que vale e o que não vale dentro de campo." },
  { topic: "Tática", text: "Como os times se organizam e por que o técnico mexe." },
  { topic: "Competições", text: "Como os campeonatos decidem quem ganha, quem cai e quem se classifica." },
  { topic: "Gestão", text: "O dinheiro e a administração por trás dos clubes." },
] as const;

export default function ExplainersIndex() {
  return (
    <>
      <PageHeader
        title="Explica"
        section="/explica"
        description="Cada explicador segue a mesma estrutura: em uma frase, uma analogia, como funciona, o que muda no jogo, mito ou fato e um teste rápido de três perguntas."
      />
      <Container className="grid gap-14 py-10 sm:py-14">
        {GROUPS.map((group) => {
          const items = explainers.filter((e) => e.topic === group.topic);
          if (items.length === 0) return null;
          return (
            <section key={group.topic} aria-labelledby={`grupo-${group.topic}`}>
              <div className="mb-5 border-b border-line pb-3">
                <h2 id={`grupo-${group.topic}`} className="font-display text-[1.75rem] font-extrabold leading-none text-mist-50">
                  {group.topic}
                </h2>
                <p className="mt-1.5 text-sm text-mist-500">{group.text}</p>
              </div>
              <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {items.map((item) => (
                  <li key={item.slug}>
                    <ExplainerCard explainer={item} />
                  </li>
                ))}
              </ul>
            </section>
          );
        })}
        <NewsletterBox />
      </Container>
    </>
  );
}
