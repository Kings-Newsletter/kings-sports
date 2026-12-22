import type { Metadata } from "@/lib/metadata";

import { NewsletterBox } from "@/components/explainer/newsletter-box";
import { Island } from "@/lib/island";
import { TiebreakSimulator } from "@/components/sim/tiebreak-simulator";
import { Container } from "@/components/ui/icons";
import Link from "@/components/ui/link";
import { PageHeader } from "@/components/ui/page-header";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Simulador de desempate do Brasileirão",
  description: "Dois times empatados em pontos: veja, critério por critério, quem fica na frente pelo regulamento.",
  path: "/simulador/desempate",
});

export const dynamic = "force-static";

export default function TiebreakPage() {
  return (
    <>
      <PageHeader
        title="Quem fica na frente?"
        section="/simulador/pontos"
        description="Coloque os números de dois times e veja qual critério de desempate decide. A ordem segue o regulamento recente da Série A; confira sempre o da temporada."
      />
      <Container className="grid gap-12 py-10 sm:py-14">
        <Island id="tiebreak-simulator"><TiebreakSimulator /></Island>
        <p className="text-sm text-mist-400">
          Entenda os critérios no{" "}
          <Link href="/explica/pontos-corridos" className="text-flood-300 underline decoration-flood-500/40 underline-offset-4">
            explicador sobre pontos corridos
          </Link>
          .
        </p>
        <NewsletterBox />
      </Container>
    </>
  );
}
