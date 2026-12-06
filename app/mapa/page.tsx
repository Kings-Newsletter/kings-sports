import brazilMap from "@svg-maps/brazil";
import type { Metadata } from "@/lib/metadata";

import { NewsletterBox } from "@/components/explainer/newsletter-box";
import { ClubMap } from "@/components/sports/club-map";
import { EmptyState } from "@/components/ui/empty-state";
import { Container } from "@/components/ui/icons";
import { PageHeader } from "@/components/ui/page-header";
import { Island } from "@/lib/island";
import { UF_NAMES } from "@/lib/clubs";
import { getClubs } from "@/lib/data";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Mapa do futebol brasileiro: os clubes de cada estado",
  description: "Toque num estado e conheça os principais clubes: escudo, cidade, fundação, estádio e um pouco da história.",
  path: "/mapa",
});

// Estática: os clubes vêm do banco pelo snapshot do build.

const brazil = brazilMap as unknown as { viewBox: string; locations: { id: string; name: string; path: string }[] };

export default async function MapPage() {
  const clubs = await getClubs();
  const states = new Set(clubs.map((club) => club.uf)).size;

  return (
    <>
      <PageHeader
        title="Mapa do futebol"
        section="/mapa"
        description={
          clubs.length > 0
            ? `${clubs.length} clubes de todas as ${states} unidades da federação. Toque num estado para conhecer os clubes de lá.`
            : "Toque num estado para conhecer os principais clubes de lá."
        }
      />
      <Container className="grid gap-12 py-10 sm:py-14">
        {clubs.length === 0 ? (
          <EmptyState title="Clubes ainda não carregados" description="Os clubes vêm do banco de dados a cada publicação do site." />
        ) : (
          <Island id="club-map" props={{ viewBox: brazil.viewBox, locations: brazil.locations, clubs, stateNames: UF_NAMES }}>
            <ClubMap viewBox={brazil.viewBox} locations={brazil.locations} clubs={clubs} stateNames={UF_NAMES} />
          </Island>
        )}
        <NewsletterBox />
      </Container>
    </>
  );
}
