import type { Metadata } from "@/lib/metadata";

import { NewsletterBox } from "@/components/explainer/newsletter-box";
import { Island } from "@/lib/island";
import { PenaltySimulator } from "@/components/sim/penalty-simulator";
import { Container } from "@/components/ui/icons";
import Link from "@/components/ui/link";
import { PageHeader } from "@/components/ui/page-header";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Simulador de disputa de pênaltis",
  description: "Marque gol ou erro em cada cobrança e veja quando a disputa termina, incluindo a morte súbita.",
  path: "/simulador/penaltis",
});

export const dynamic = "force-static";

export default function PenaltiesPage() {
  return (
    <>
      <PageHeader
        title="Disputa de pênaltis"
        section="/simulador/pontos"
        description="O time A começa. A disputa acaba assim que um lado não consegue mais alcançar o outro, como manda a regra."
      />
      <Container className="grid max-w-3xl gap-10 py-10 sm:py-14">
        <Island id="penalty-simulator"><PenaltySimulator /></Island>
        <p className="text-sm text-mist-400">
          Entenda as regras no{" "}
          <Link href="/explica/mata-mata-e-penaltis" className="text-flood-300 underline decoration-flood-500/40 underline-offset-4">
            explicador sobre mata-mata e pênaltis
          </Link>
          .
        </p>
        <NewsletterBox />
      </Container>
    </>
  );
}
