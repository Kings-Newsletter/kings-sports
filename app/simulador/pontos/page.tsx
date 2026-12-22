import type { Metadata } from "@/lib/metadata";

import { NewsletterBox } from "@/components/explainer/newsletter-box";
import { Island } from "@/lib/island";
import { PointsSimulator } from "@/components/sim/points-simulator";
import { Container } from "@/components/ui/icons";
import Link from "@/components/ui/link";
import { PageHeader } from "@/components/ui/page-header";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Quantos pontos faltam? Simulador do Brasileirão",
  description: "Diga quantos pontos o seu time tem e qual é a meta, e veja o aproveitamento necessário e as combinações de vitórias e empates.",
  path: "/simulador/pontos",
});

export const dynamic = "force-static";

export default function PointsPage() {
  return (
    <>
      <PageHeader
        title="Quantos pontos faltam?"
        section="/simulador/pontos"
        description="Preencha com os números do seu time. A conta roda no seu navegador, sem enviar nada."
      />
      <Container className="grid gap-12 py-10 sm:py-14">
        <Island id="points-simulator"><PointsSimulator /></Island>
        <p className="text-sm text-mist-400">
          Quer entender de onde vêm essas metas?{" "}
          <Link href="/explica/rebaixamento-e-vagas" className="text-flood-300 underline decoration-flood-500/40 underline-offset-4">
            Leia o explicador sobre rebaixamento e vagas
          </Link>{" "}
          ou{" "}
          <Link href="/simulador/desempate" className="text-flood-300 underline decoration-flood-500/40 underline-offset-4">
            teste o desempate
          </Link>
          .
        </p>
        <NewsletterBox />
      </Container>
    </>
  );
}
