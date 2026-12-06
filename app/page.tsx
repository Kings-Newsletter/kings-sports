import { ArrowRight, Calculator, CircleDot, Gauge, LayoutGrid, Lightbulb, ListChecks, Route, Scale } from "lucide-react";
import type { Metadata } from "@/lib/metadata";

import { ExplainerCard } from "@/components/explainer/explainer-card";
import { NewsletterBox } from "@/components/explainer/newsletter-box";
import { CrestTile } from "@/components/sports/crest-tile";
import { FixtureGroups } from "@/components/sports/fixture-groups";
import { TodayPicker } from "@/components/sports/today-picker";
import { StandingsTable } from "@/components/sports/standings-table";
import { EmptyState } from "@/components/ui/empty-state";
import { Container } from "@/components/ui/icons";
import { Island } from "@/lib/island";
import Link from "@/components/ui/link";
import { NavIcon } from "@/components/ui/nav-icon";
import { SectionHeading } from "@/components/ui/section-heading";
import { getFixtures, getStandings } from "@/lib/data";
import { addDays, localDayBounds, toLocalYmd } from "@/lib/dates";
import { getNationalTeams } from "@/lib/directory";
import { curiosities } from "@/lib/curiosities";
import { getExplainer } from "@/lib/explainers";
import { buildMetadata } from "@/lib/seo";
import { site } from "@/lib/site";

export const metadata: Metadata = buildMetadata({
  title: `${site.name} — ${site.tagline}`,
  description: site.description,
  path: "/",
});

// Estática: os dados vêm do snapshot do build. "Hoje" é escolhido no navegador
// (TodayPicker), então a página não precisa ser regerada todo dia.

const longDate = new Intl.DateTimeFormat("pt-BR", {
  weekday: "long",
  day: "2-digit",
  month: "long",
  timeZone: "America/Sao_Paulo",
});

const FEATURED_NATIONS = ["Brasil", "Argentina", "França", "Inglaterra", "Espanha", "Portugal", "Alemanha", "Uruguai"];

/** Por onde começar: um explicador de cada tipo. */
const START_HERE = ["pontos-corridos", "impedimento", "saf"];

/** Atalhos para as seções de fichas, com ícone. */
const DIRECTORY = [
  { href: "/times", label: "Times", text: "Elencos, jogos e campanha" },
  { href: "/selecoes", label: "Seleções", text: "As seleções da Copa do Mundo" },
  { href: "/jogadores", label: "Jogadores", text: "Quem lidera cada liga" },
  { href: "/pilotos", label: "Pilotos", text: "O grid da Fórmula 1" },
];

const SIMULATORS = [
  {
    href: "/simulador/pontos",
    icon: Calculator,
    title: "Quantos pontos faltam?",
    text: "O aproveitamento e as combinações de vitórias e empates para o seu time chegar à meta.",
  },
  {
    href: "/simulador/desempate",
    icon: Scale,
    title: "Quem fica na frente?",
    text: "Dois times com os mesmos pontos: veja qual critério de desempate decide.",
  },
  {
    href: "/simulador/penaltis",
    icon: CircleDot,
    title: "Disputa de pênaltis",
    text: "Marque gol ou erro e veja quando a disputa já está decidida.",
  },
  {
    href: "/simulador/escalacao",
    icon: LayoutGrid,
    title: "Monte a escalação",
    text: "4-4-2, 4-3-3, 3-5-2: onde cada jogador fica e o que faz.",
  },
  {
    href: "/simulador/f1",
    icon: Gauge,
    title: "Calculadora da F1",
    text: "Escolha as posições nas corridas que faltam e veja quem termina na frente.",
  },
];

function capitalize(text: string) {
  return text.charAt(0).toUpperCase() + text.slice(1);
}

export default async function HomePage() {
  // Os jogos de ontem até seis dias à frente: o navegador mostra o bloco de hoje.
  const today = toLocalYmd();
  const days = Array.from({ length: 8 }, (_, i) => addDays(today, i - 1));
  const [rangeFixtures, standings, nations] = await Promise.all([
    getFixtures({ from: localDayBounds(days[0]!).from, to: localDayBounds(days[days.length - 1]!).to }),
    getStandings(),
    getNationalTeams(),
  ]);
  const byDay = new Map<string, typeof rangeFixtures>(days.map((day) => [day, []]));
  for (const fixture of rangeFixtures) byDay.get(toLocalYmd(fixture.kickoff))?.push(fixture);
  const featured = nations.filter((team) => FEATURED_NATIONS.includes(team.name));
  const start = START_HERE.map(getExplainer).filter((item) => item !== undefined);
  const tables = [
    standings.find((table) => table.competition === "brasileirao-serie-a"),
    standings.find((table) => table.competition === "formula-1" && table.group === "Pilotos"),
  ].filter((table) => table !== undefined);

  const websiteJsonLd = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: site.name,
    url: site.url,
    inLanguage: "pt-BR",
    publisher: { "@type": "NewsMediaOrganization", name: site.name, url: site.url },
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteJsonLd) }} />

      {/* ------------------------------------------------------------ Capa */}
      <section className="border-b border-line-soft">
        <Container className="py-10 sm:py-16">
          <p className="kicker">Extensão da King&apos;s Newsletter</p>
          <h1 className="mt-3 max-w-4xl font-display text-[clamp(2.5rem,7vw,4.75rem)] font-extrabold leading-[0.95] text-mist-50">
            O esporte explicado do jeito que você entende.
          </h1>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-mist-300">
            A newsletter conta o que aconteceu. Aqui você entende o que aquilo significa: as regras, os formatos dos
            campeonatos e as contas da tabela, com teste rápido no fim de cada explicador.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              href="/explica"
              className="inline-flex min-h-12 items-center gap-2 rounded-[6px] bg-flood-500 px-5 font-semibold text-white transition-colors hover:bg-flood-600"
            >
              Ver os explicadores
              <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
            <Link
              href="/explorar"
              className="inline-flex min-h-12 items-center gap-2 rounded-[6px] border border-line px-5 font-semibold text-mist-100 transition-colors hover:border-flood-500/60 hover:text-flood-300"
            >
              Simuladores e glossário
            </Link>
          </div>
        </Container>
      </section>

      {/* -------------------------------------------------- Comece por aqui */}
      <section className="border-b border-line-soft">
        <Container className="py-10 sm:py-14">
          <SectionHeading
            title="Comece por aqui"
            description="Cada explicador tem a mesma estrutura: em uma frase, analogia, como funciona, mito ou fato e teste."
            href="/explica"
            linkLabel="Todos os explicadores"
          />
          <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {start.map((item) => (
              <li key={item.slug}>
                <ExplainerCard explainer={item} />
              </li>
            ))}
          </ul>
        </Container>
      </section>

      {/* ------------------------------------------------ Estude e jogue */}
      <section className="border-b border-line-soft">
        <Container className="grid gap-6 py-10 sm:py-14 lg:grid-cols-[1fr_minmax(0,24rem)]">
          <div>
            <SectionHeading title="Estude e teste" description="Trilhas, quizzes e curiosidades para ir além do resultado." />
            <ul className="grid gap-3 sm:grid-cols-3">
              {[
                { href: "/estudos", icon: Route, title: "Estudos", text: "Quatro trilhas, do básico ao avançado." },
                { href: "/quiz", icon: ListChecks, title: "Quiz", text: "Semanal, por tema e por explicador." },
                { href: "/curiosidades", icon: Lightbulb, title: "Curiosidades", text: "Histórias curtas, com fonte." },
              ].map(({ href, icon: Icon, title, text }) => (
                <li key={href}>
                  <Link href={href} className="surface card-lift group flex h-full flex-col p-5">
                    <Icon className="size-6 text-flood-400" aria-hidden="true" />
                    <span className="mt-3 font-display text-xl font-bold text-mist-50 group-hover:text-flood-300">{title}</span>
                    <span className="mt-1 text-sm text-mist-400">{text}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          {curiosities[0] ? (
            <aside className="rounded-card border border-gold-500/30 bg-gold-500/[0.06] p-6">
              <p className="kicker kicker-gold">Você sabia?</p>
              <p className="mt-2 font-display text-2xl font-bold leading-tight text-mist-50">{curiosities[5]?.title ?? curiosities[0].title}</p>
              <p className="mt-2 text-sm leading-relaxed text-mist-300">{curiosities[5]?.text ?? curiosities[0].text}</p>
              <Link href="/curiosidades" className="mt-4 inline-block text-sm font-semibold text-gold-300 underline underline-offset-4">
                Mais curiosidades
              </Link>
            </aside>
          ) : null}
        </Container>
      </section>

      {/* ---------------------------------------------------- Hoje no esporte */}
      <section className="border-b border-line-soft">
        <Container className="py-10 sm:py-14">
          <SectionHeading
            title="Hoje no esporte"
            description="Os jogos do dia nas competições acompanhadas. O placar final fica em Jogos."
            href="/calendario"
            linkLabel="Calendário completo"
          />
          <div id="hoje-no-esporte">
            <Island id="today-picker" props={{ containerId: "hoje-no-esporte" }}>
              <TodayPicker containerId="hoje-no-esporte" />
            </Island>
            {days.map((day) => {
              const list = byDay.get(day) ?? [];
              return (
                <div key={day} data-dia={day} hidden={day !== today}>
                  <p className="mb-4 text-mist-400">{capitalize(longDate.format(new Date(`${day}T12:00:00-03:00`)))}</p>
                  {list.length > 0 ? (
                    <FixtureGroups fixtures={list} />
                  ) : (
                    <EmptyState
                      compact
                      title="Nenhum jogo das competições acompanhadas neste dia"
                      description="Veja o calendário do mês ou aproveite para ler um explicador."
                      action={{ label: "Abrir o calendário", href: "/calendario" }}
                    />
                  )}
                </div>
              );
            })}
            <div data-sem-dia hidden>
              <EmptyState
                compact
                title="A programação de hoje ainda não chegou"
                description="Os jogos são atualizados quando há novidade. Enquanto isso, veja o calendário."
                action={{ label: "Abrir o calendário", href: "/calendario" }}
              />
            </div>
          </div>
        </Container>
      </section>

      {/* -------------------------------------------------------- Simule */}
      <section className="border-b border-line-soft bg-ink-900/60">
        <Container className="py-10 sm:py-14">
          <SectionHeading title="Faça as contas" description="Simuladores que rodam no seu navegador." />
          <ul className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {SIMULATORS.map(({ href, icon: Icon, title, text }) => (
              <li key={href}>
                <Link href={href} className="surface card-lift group flex h-full gap-4 p-5 sm:p-6">
                  <span className="grid size-12 shrink-0 place-items-center rounded-[8px] bg-flood-500 text-white">
                    <Icon className="size-6" aria-hidden="true" />
                  </span>
                  <span>
                    <span className="block font-display text-xl font-bold leading-tight text-mist-50 group-hover:text-flood-300">{title}</span>
                    <span className="mt-1 block text-sm leading-relaxed text-mist-400">{text}</span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      {/* -------------------------------------------------------- Tabelas */}
      <section className="border-b border-line-soft">
        <Container className="py-10 sm:py-14">
          <SectionHeading title="Classificações" href="/classificacoes" linkLabel="Todas as tabelas" />
          {tables.length > 0 ? (
            <div className="grid gap-6 lg:grid-cols-2">
              {tables.map((table) => (
                <div key={`${table.competition}-${table.group ?? ""}`}>
                  <h3 className="mb-2 font-display text-xl font-bold text-mist-100">
                    {table.competition === "formula-1" ? "Pilotos da F1" : "Brasileirão Série A"}
                  </h3>
                  <StandingsTable table={table} compact limit={10} />
                </div>
              ))}
            </div>
          ) : (
            <EmptyState
              title="Tabelas ainda não coletadas"
              description="As classificações chegam pela coleta diária, com a fonte e a hora da atualização."
            />
          )}
        </Container>
      </section>

      {/* ------------------------------------------------- Seleções */}
      {featured.length > 0 ? (
        <section className="border-b border-line-soft">
          <Container className="py-10 sm:py-14">
            <SectionHeading title="Seleções" href="/selecoes" linkLabel="Todas as 48 seleções" />
            <ul className="grid grid-cols-2 gap-2 sm:grid-cols-4 sm:gap-3 lg:grid-cols-8">
              {featured.map((team) => (
                <li key={team.id}>
                  <CrestTile href={team.href} name={team.name} image={team.crest} round />
                </li>
              ))}
            </ul>
          </Container>
        </section>
      ) : null}

      {/* ------------------------------------------------- Atalhos */}
      <section className="border-b border-line-soft">
        <Container className="py-10 sm:py-14">
          <h2 className="sr-only">Fichas</h2>
          <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {DIRECTORY.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="card-lift group flex items-center gap-4 rounded-[8px] border border-line-soft bg-ink-850 p-4"
                >
                  <span className="grid size-12 shrink-0 place-items-center rounded-[8px] bg-flood-500 text-white">
                    <NavIcon href={item.href} className="size-6" />
                  </span>
                  <span>
                    <span className="block font-display text-xl font-bold leading-tight text-mist-50 group-hover:text-flood-300">{item.label}</span>
                    <span className="block text-sm text-mist-400">{item.text}</span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </Container>
      </section>
      <Container className="py-10 sm:py-14">
        <NewsletterBox />
      </Container>
    </>
  );
}
