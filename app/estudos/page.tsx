import type { Metadata } from "@/lib/metadata";

import { NewsletterBox } from "@/components/explainer/newsletter-box";
import { StudyTrails } from "@/components/explainer/study-trails";
import { Container } from "@/components/ui/icons";
import { PageHeader } from "@/components/ui/page-header";
import { Island } from "@/lib/island";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Estudos: trilhas para entender o esporte do zero",
  description: "Os explicadores em ordem, do básico ao avançado: regras, campeonatos, dinheiro do futebol e outros esportes.",
  path: "/estudos",
});

export const dynamic = "force-static";

export default function StudiesPage() {
  return (
    <>
      <PageHeader
        title="Estudos"
        section="/estudos"
        description="Quatro trilhas com os explicadores na ordem certa. O progresso fica guardado neste navegador."
      />
      <Container className="grid max-w-4xl gap-12 py-10 sm:py-14">
        <Island id="study-trails"><StudyTrails /></Island>
        <NewsletterBox />
      </Container>
    </>
  );
}
