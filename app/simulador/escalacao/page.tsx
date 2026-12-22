import type { Metadata } from "@/lib/metadata";

import { NewsletterBox } from "@/components/explainer/newsletter-box";
import { Island } from "@/lib/island";
import { LineupBuilder } from "@/components/sim/lineup-builder";
import { Container } from "@/components/ui/icons";
import Link from "@/components/ui/link";
import { PageHeader } from "@/components/ui/page-header";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Monte a escalação: formações do futebol explicadas",
  description: "Escolha 4-4-2, 4-3-3, 4-2-3-1, 3-5-2 ou 5-3-2 e veja onde cada jogador fica e o que ele faz.",
  path: "/simulador/escalacao",
});

export const dynamic = "force-static";

export default function LineupPage() {
  return (
    <>
      <PageHeader
        title="Monte a escalação"
        section="/simulador/pontos"
        description="Escolha uma formação e toque nos jogadores para ver a função de cada um."
      />
      <Container className="grid gap-10 py-10 sm:py-14">
        <Island id="lineup-builder"><LineupBuilder /></Island>
        <p className="text-sm text-mist-400">
          Leia mais no{" "}
          <Link href="/explica/formacoes-taticas" className="text-flood-300 underline decoration-flood-500/40 underline-offset-4">
            explicador sobre formações
          </Link>
          .
        </p>
        <NewsletterBox />
      </Container>
    </>
  );
}
