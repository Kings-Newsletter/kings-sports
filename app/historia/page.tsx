import { Crown } from "lucide-react";
import type { Metadata } from "@/lib/metadata";

import { NewsletterBox } from "@/components/explainer/newsletter-box";
import { Container } from "@/components/ui/icons";
import Link from "@/components/ui/link";
import { PageHeader } from "@/components/ui/page-header";
import { getStandings } from "@/lib/data";
import { brasileiraoChampions } from "@/lib/history";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Máquina do tempo: campeões do Brasileirão nos pontos corridos",
  description: "Todos os campeões da Série A desde 2003, os maiores vencedores da era e a situação da temporada atual.",
  path: "/historia",
});

// Estática: os dados vêm do snapshot do build e só mudam com um novo build.

const ROUNDS = 38;

export default async function HistoryPage() {
  const table = (await getStandings("brasileirao-serie-a"))[0];
  const rows = table?.rows ?? [];
  const leader = rows[0];
  const second = rows[1];
  const played = leader?.played ?? 0;
  const left = Math.max(0, ROUNDS - played);
  const gap = leader && second ? (leader.points ?? 0) - (second.points ?? 0) : 0;
  const clinched = leader && second ? gap > left * 3 : false;
  const finished = left === 0 && played > 0;

  const titles = new Map<string, number[]>();
  for (const { year, champion } of brasileiraoChampions) titles.set(champion, [...(titles.get(champion) ?? []), year]);
  const ranking = [...titles.entries()].sort((a, b) => b[1].length - a[1].length || a[1][0]! - b[1][0]!);
  const timeline = [...brasileiraoChampions].reverse();

  return (
    <>
      <PageHeader
        title="Máquina do tempo"
        section="/historia"
        description="Os campeões do Brasileirão desde que a Série A adotou os pontos corridos, em 2003."
      />
      <Container className="grid gap-12 py-10 sm:py-14">
        {leader && second ? (
          <section aria-labelledby="temporada" className="rounded-card border border-flood-500/30 bg-flood-500/[0.08] p-6">
            <h2 id="temporada" className="font-display text-2xl font-bold text-mist-50">
              Temporada {table?.season}
            </h2>
            <p className="mt-2 leading-relaxed text-mist-200">
              {finished
                ? `Temporada encerrada: ${leader.team} terminou em primeiro, com ${leader.points} pontos.`
                : clinched
                  ? `${leader.team} já não pode ser alcançado: tem ${gap} pontos de vantagem sobre ${second.team} e ${
                      left === 1 ? "resta 1 rodada" : `restam ${left} rodadas`
                    } (${left * 3} pontos em disputa).`
                  : `${leader.team} lidera com ${leader.points} pontos, ${gap} à frente de ${second.team}, com ${left} ${
                      left === 1 ? "rodada" : "rodadas"
                    } por jogar (${left * 3} pontos em disputa).`}
            </p>
            <p className="mt-2 text-sm text-mist-500">
              Conta feita com a tabela de {table?.updatedAt ? new Date(table.updatedAt).toLocaleDateString("pt-BR", { timeZone: "America/Sao_Paulo" }) : "hoje"}.{" "}
              <Link href="/simulador/pontos" className="text-flood-300 underline decoration-flood-500/40 underline-offset-4">
                Faça a sua no simulador
              </Link>
              .
            </p>
          </section>
        ) : null}

        <section aria-labelledby="maiores">
          <h2 id="maiores" className="mb-5 border-b border-line pb-3 font-display text-[1.75rem] font-extrabold text-mist-50">
            Quem mais venceu nos pontos corridos
          </h2>
          <ol className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {ranking.map(([club, years], index) => (
              <li key={club} className="surface flex items-center gap-4 p-4">
                <span className="score w-6 text-center text-xl text-mist-500">{index + 1}</span>
                <span className="min-w-0 flex-1">
                  <span className="block font-display text-lg font-bold text-mist-50">{club}</span>
                  <span className="block text-sm text-mist-500">{years.join(", ")}</span>
                </span>
                <span className="score flex items-center gap-1 text-2xl text-gold-300">
                  {years.length}
                  <Crown className="size-5" aria-label={years.length === 1 ? "título" : "títulos"} />
                </span>
              </li>
            ))}
          </ol>
        </section>

        <section aria-labelledby="linha">
          <h2 id="linha" className="mb-5 border-b border-line pb-3 font-display text-[1.75rem] font-extrabold text-mist-50">
            Ano a ano
          </h2>
          <ol className="grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
            {timeline.map((item) => (
              <li key={item.year} className="flex items-center gap-4 rounded-[6px] bg-ink-900 px-4 py-3">
                <span className="score text-2xl text-flood-300">{item.year}</span>
                <span className="flex-1 font-medium text-mist-100">{item.champion}</span>
                <span className="text-xs text-mist-500">{item.clubs} clubes</span>
              </li>
            ))}
          </ol>
          <p className="mt-4 text-sm text-mist-500">
            Entenda o formato no{" "}
            <Link href="/explica/pontos-corridos" className="text-flood-300 underline decoration-flood-500/40 underline-offset-4">
              explicador sobre pontos corridos
            </Link>
            .
          </p>
        </section>

        <NewsletterBox />
      </Container>
    </>
  );
}
