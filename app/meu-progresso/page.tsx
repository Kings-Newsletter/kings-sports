import type { Metadata } from "@/lib/metadata";

import { ProgressView } from "@/components/explainer/progress-view";
import { Container } from "@/components/ui/icons";
import { PageHeader } from "@/components/ui/page-header";
import { Island } from "@/lib/island";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = {
  ...buildMetadata({
    title: "Meu progresso",
    description: "O que você já leu e testou no King's Sports, e os selos que conquistou.",
    path: "/meu-progresso",
  }),
  robots: { index: false, follow: true },
};

export const dynamic = "force-static";

export default function ProgressPage() {
  return (
    <>
      <PageHeader
        title="Meu progresso"
        section="/meu-progresso"
        description="Fica guardado só neste navegador. Nada é enviado para o nosso servidor."
      />
      <Container className="py-10 sm:py-14">
        <Island id="progress-view"><ProgressView /></Island>
      </Container>
    </>
  );
}
