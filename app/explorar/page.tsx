import {
  Award,
  BookOpen,
  Calculator,
  CalendarDays,
  Car,
  CircleDot,
  Flag,
  Gauge,
  GraduationCap,
  History,
  LayoutGrid,
  ListChecks,
  Lightbulb,
  Map as MapIcon,
  Route,
  Scale,
  Shield,
  Trophy,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import type { Metadata } from "@/lib/metadata";

import { NewsletterBox } from "@/components/explainer/newsletter-box";
import { Container } from "@/components/ui/icons";
import Link from "@/components/ui/link";
import { PageHeader } from "@/components/ui/page-header";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Explorar: simuladores, glossário e referências",
  description: "Simuladores, explicadores, glossário, tabelas e fichas do King's Sports, cada um na sua página.",
  path: "/explorar",
});

export const dynamic = "force-static";

type Item = { href: string; icon: LucideIcon; title: string; text: string; tag?: string };

const GROUPS: { id: string; title: string; lede: string; items: Item[] }[] = [
  {
    id: "simule",
    title: "Simule",
    lede: "Faça as contas que a tabela não mostra.",
    items: [
      {
        href: "/simulador/pontos",
        icon: Calculator,
        title: "Quantos pontos faltam?",
        text: "O aproveitamento e as combinações de vitórias e empates para o seu time chegar à meta.",
        tag: "Simulador",
      },
      {
        href: "/simulador/desempate",
        icon: Scale,
        title: "Quem fica na frente?",
        text: "Dois times com os mesmos pontos: veja qual critério de desempate decide.",
        tag: "Simulador",
      },
      {
        href: "/simulador/penaltis",
        icon: CircleDot,
        title: "Disputa de pênaltis",
        text: "Marque gol ou erro e veja quando a disputa já está decidida, até a morte súbita.",
        tag: "Simulador",
      },
      {
        href: "/simulador/escalacao",
        icon: LayoutGrid,
        title: "Monte a escalação",
        text: "Escolha uma formação e veja onde cada jogador fica e o que ele faz.",
        tag: "Simulador",
      },
      {
        href: "/simulador/f1",
        icon: Gauge,
        title: "Calculadora da F1",
        text: "Dois pilotos, as corridas que faltam e as posições que você escolher: quem termina na frente?",
        tag: "Simulador",
      },
    ],
  },
  {
    id: "aprenda",
    title: "Aprenda",
    lede: "Para quando o narrador fala e ninguém explica.",
    items: [
      {
        href: "/explica",
        icon: GraduationCap,
        title: "Explicadores",
        text: "Impedimento, VAR, pontos corridos, SAF, Fórmula 1 e NBA, do zero e com teste no fim.",
      },
      {
        href: "/estudos",
        icon: Route,
        title: "Estudos",
        text: "Quatro trilhas com os explicadores na ordem certa, do básico ao avançado.",
      },
      {
        href: "/quiz",
        icon: ListChecks,
        title: "Quizzes por tema",
        text: "Regras, história e recordes, F1, NBA e NFL, com a explicação de cada resposta.",
      },
      {
        href: "/curiosidades",
        icon: Lightbulb,
        title: "Curiosidades",
        text: "Por que o gol tem 7,32 m, quando surgiram os cartões e outras histórias.",
      },
      {
        href: "/glossario",
        icon: BookOpen,
        title: "Glossário",
        text: "Os termos do noticiário esportivo em uma frase, com exemplo.",
      },
      {
        href: "/quiz-semanal",
        icon: ListChecks,
        title: "Quiz semanal",
        text: "Cinco perguntas novas toda segunda-feira, tiradas dos explicadores.",
        tag: "Novo toda semana",
      },
      {
        href: "/meu-progresso",
        icon: Award,
        title: "Meu progresso",
        text: "O que você já leu e testou, e os selos que conquistou.",
      },
    ],
  },
  {
    id: "consulte",
    title: "Consulte",
    lede: "Números atualizados ao longo do dia.",
    items: [
      { href: "/historia", icon: History, title: "Máquina do tempo", text: "Todos os campeões do Brasileirão nos pontos corridos." },
      { href: "/mapa", icon: MapIcon, title: "Mapa do futebol", text: "Os clubes das Séries A e B, estado por estado." },
      { href: "/classificacoes", icon: Trophy, title: "Tabelas", text: "Classificação das ligas acompanhadas." },
      { href: "/calendario", icon: CalendarDays, title: "Calendário", text: "Jogos e corridas do mês." },
      { href: "/times", icon: Shield, title: "Times", text: "Elencos, jogos e campanha." },
      { href: "/selecoes", icon: Flag, title: "Seleções", text: "As seleções da Copa do Mundo." },
      { href: "/pilotos", icon: Car, title: "Pilotos", text: "O grid da Fórmula 1." },
    ],
  },
];

export default function ExplorePage() {
  return (
    <>
      <PageHeader title="Explorar" section="/explorar" description="Simuladores, explicadores e referências, cada um na sua página. Escolha por onde começar." />
      <Container className="grid gap-12 py-10 sm:py-14">
        {GROUPS.map((group) => (
          <section key={group.id} aria-labelledby={`explorar-${group.id}`}>
            <div className="mb-5 border-b border-line pb-3">
              <h2 id={`explorar-${group.id}`} className="font-display text-[1.75rem] font-extrabold leading-none text-mist-50">
                {group.title}
              </h2>
              <p className="mt-1.5 text-sm text-mist-500">{group.lede}</p>
            </div>
            <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {group.items.map(({ href, icon: Icon, title, text, tag }) => (
                <li key={href}>
                  <Link href={href} className="surface card-lift group flex h-full gap-4 p-5">
                    <span className="grid size-11 shrink-0 place-items-center rounded-[8px] bg-flood-500/15 text-flood-400">
                      <Icon className="size-5" aria-hidden="true" />
                    </span>
                    <span className="min-w-0">
                      {tag ? <span className="text-xs font-semibold uppercase tracking-wider text-flood-300">{tag}</span> : null}
                      <span className="block font-display text-lg font-bold leading-tight text-mist-50 group-hover:text-flood-300">{title}</span>
                      <span className="mt-1 block text-sm leading-relaxed text-mist-400">{text}</span>
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        ))}
        <NewsletterBox />
      </Container>
    </>
  );
}
