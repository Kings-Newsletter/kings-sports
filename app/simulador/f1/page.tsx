import type { Metadata } from "@/lib/metadata";

import { NewsletterBox } from "@/components/explainer/newsletter-box";
import { Island } from "@/lib/island";
import { F1Calculator, type F1Session } from "@/components/sim/f1-calculator";
import { Container } from "@/components/ui/icons";
import Link from "@/components/ui/link";
import { PageHeader } from "@/components/ui/page-header";
import { getFixtures, getStandings } from "@/lib/data";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Calculadora do título da Fórmula 1",
  description: "Escolha dois pilotos, defina as posições nas corridas que faltam e veja quem termina na frente.",
  path: "/simulador/f1",
});

// Estática: os dados vêm do snapshot do build e só mudam com um novo build.

export default async function F1Page() {
  const [tables, upcoming] = await Promise.all([
    getStandings("formula-1"),
    getFixtures({ competition: "formula-1", status: "scheduled", from: new Date(), order: "asc", limit: 60 }),
  ]);
  const table = tables.find((t) => t.group === "Pilotos");
  const drivers = (table?.rows ?? []).map((row) => ({ name: row.team, points: row.points ?? 0 }));
  // Só as sessões que dão ponto: corrida e sprint (não a classificação).
  const sessions: F1Session[] = upcoming
    .filter((f) => /—\s*(Corrida|Sprint)$/i.test(f.title ?? ""))
    .map((f) => ({
      title: (f.title ?? "").replace(/^F1\s*·\s*/, ""),
      sprint: /Sprint$/i.test(f.title ?? ""),
      kickoff: f.kickoff,
    }));

  return (
    <>
      <PageHeader
        title="Calculadora da F1"
        section="/simulador/pontos"
        description={
          table
            ? `Os pontos vêm da classificação de pilotos e as sessões, do calendário (${sessions.length} ${
                sessions.length === 1 ? "sessão que dá ponto" : "sessões que dão ponto"
              } até o fim da temporada). Mude o que quiser.`
            : "Preencha os pontos dos dois pilotos e as posições nas corridas que faltam."
        }
      />
      <Container className="grid max-w-4xl gap-10 py-10 sm:py-14">
        <Island id="f1-calculator" props={{ drivers, sessions }}>
          <F1Calculator drivers={drivers} sessions={sessions} />
        </Island>
        <p className="text-sm text-mist-400">
          Entenda a pontuação no{" "}
          <Link href="/explica/formula-1-pontos" className="text-flood-300 underline decoration-flood-500/40 underline-offset-4">
            explicador da Fórmula 1
          </Link>
          .
        </p>
        <NewsletterBox />
      </Container>
    </>
  );
}
