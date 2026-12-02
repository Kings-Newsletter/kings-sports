import brazilMap from "@svg-maps/brazil";
import type { Metadata } from "next";

import { NewsletterBox } from "@/components/explainer/newsletter-box";
import { EmptyState } from "@/components/ui/empty-state";
import { Container } from "@/components/ui/icons";
import { PageHeader } from "@/components/ui/page-header";
import { clubUf, UF_NAMES } from "@/lib/clubs";
import { getStandings } from "@/lib/data";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Mapa do futebol brasileiro: os clubes das Séries A e B por estado",
  description: "Quais estados têm clubes na Série A e na Série B, e quantos, num mapa do Brasil.",
  path: "/mapa",
});

// As tabelas mudam de clubes uma vez por ano: 24 h de cache basta.
export const revalidate = 86400;

const brazil = brazilMap as unknown as { viewBox: string; locations: { id: string; name: string; path: string }[] };

type Club = { name: string; series: "A" | "B"; position: number };

export default async function MapPage() {
  const tables = await getStandings();
  const a = tables.find((t) => t.competition === "brasileirao-serie-a");
  const b = tables.find((t) => t.competition === "brasileirao-serie-b");
  const clubs: Club[] = [
    ...(a?.rows ?? []).map((r) => ({ name: r.team, series: "A" as const, position: r.position })),
    ...(b?.rows ?? []).map((r) => ({ name: r.team, series: "B" as const, position: r.position })),
  ];

  const byUf = new Map<string, Club[]>();
  const unknown: Club[] = [];
  for (const club of clubs) {
    const uf = clubUf(club.name);
    if (!uf) unknown.push(club);
    else byUf.set(uf, [...(byUf.get(uf) ?? []), club]);
  }
  const ranking = [...byUf.entries()].sort((x, y) => y[1].length - x[1].length || x[0].localeCompare(y[0]));
  const max = Math.max(1, ...ranking.map(([, list]) => list.length));
  const season = a?.season ?? b?.season;

  return (
    <>
      <PageHeader
        title="Mapa do futebol"
        section="/mapa"
        description={`Os ${clubs.length} clubes das Séries A e B${season ? ` de ${season}` : ""}, por estado. Toque num estado para ver a lista.`}
      />
      <Container className="grid gap-12 py-10 sm:py-14">
        {clubs.length === 0 ? (
          <EmptyState title="Tabelas ainda não carregadas" description="O mapa usa as classificações das Séries A e B, atualizadas pela coleta diária." />
        ) : (
          <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_22rem]">
            <figure>
              <svg viewBox={brazil.viewBox} className="h-auto w-full" role="img" aria-labelledby="mapa-titulo">
                <title id="mapa-titulo">Mapa do Brasil com a quantidade de clubes das Séries A e B em cada estado</title>
                {brazil.locations.map((loc) => {
                  const count = byUf.get(loc.id)?.length ?? 0;
                  const opacity = count === 0 ? 0 : 0.25 + (0.75 * count) / max;
                  const shape = (
                    <path
                      d={loc.path}
                      fill={count === 0 ? "var(--color-ink-800)" : `rgb(37 99 235 / ${opacity.toFixed(2)})`}
                      stroke="var(--color-ink-950)"
                      strokeWidth={1}
                      className={count > 0 ? "transition-opacity hover:opacity-80" : undefined}
                    >
                      <title>{`${loc.name}: ${count} ${count === 1 ? "clube" : "clubes"}`}</title>
                    </path>
                  );
                  return count > 0 ? (
                    <a key={loc.id} href={`#uf-${loc.id}`} aria-label={`${loc.name}: ${count} ${count === 1 ? "clube" : "clubes"}`}>
                      {shape}
                    </a>
                  ) : (
                    <g key={loc.id}>{shape}</g>
                  );
                })}
              </svg>
              <figcaption className="mt-3 text-xs text-mist-500">
                Quanto mais escuro o azul, mais clubes. Estados em cinza não têm clube nas duas séries. Mapa: svg-maps (licença CC BY 4.0).
              </figcaption>
            </figure>

            <div className="grid content-start gap-3">
              {ranking.map(([uf, list]) => (
                <section key={uf} id={`uf-${uf}`} className="surface scroll-mt-28 p-4" aria-labelledby={`uf-${uf}-titulo`}>
                  <h2 id={`uf-${uf}-titulo`} className="flex items-baseline justify-between gap-3 font-display text-lg font-bold text-mist-50">
                    {UF_NAMES[uf]}
                    <span className="score text-2xl text-flood-300">{list.length}</span>
                  </h2>
                  <ul className="mt-2 grid gap-1 text-sm text-mist-300">
                    {list
                      .sort((x, y) => x.series.localeCompare(y.series) || x.position - y.position)
                      .map((club) => (
                        <li key={`${club.series}-${club.name}`} className="flex justify-between gap-2">
                          <span>{club.name}</span>
                          <span className="text-mist-500">
                            Série {club.series} · {club.position}º
                          </span>
                        </li>
                      ))}
                  </ul>
                </section>
              ))}
              {unknown.length > 0 ? (
                <p className="text-xs text-mist-500">Estado não cadastrado: {unknown.map((c) => c.name).join(", ")}.</p>
              ) : null}
            </div>
          </div>
        )}
        <NewsletterBox />
      </Container>
    </>
  );
}
