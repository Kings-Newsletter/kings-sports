/**
 * Configuração central do portal.
 * Tudo que é "identidade" fica aqui para ser reutilizado por páginas, SEO e componentes.
 */

export const site = {
  name: "King's Sports",
  shortName: "Kings Sports",
  tagline: "O esporte explicado do jeito que você entende",
  description:
    "O esporte explicado de verdade, como extensão da King's Newsletter: regras, formatos de competição e números do futebol, NBA, NFL e Fórmula 1, com tabelas, jogos do dia e fichas de times e pilotos.",
  newsletterUrl: (typeof process !== "undefined" ? process.env.NEWSLETTER_URL : undefined) ?? "https://kingsnewsletter.com",
  url: (typeof process !== "undefined" ? process.env.SITE_URL : undefined) ?? "https://kingsnewsletter.com/sports",
  assetBaseUrl:
    (typeof process !== "undefined" ? process.env.ASSET_BASE_URL : undefined) ??
    ((typeof process !== "undefined" && process.env.NODE_ENV === "development") ? "" : "https://kingssports.shardweb.app/sports"),
  basePath:
    (typeof document !== "undefined" ? document.documentElement.dataset.basePath : undefined) ??
      (typeof process !== "undefined" ? process.env.BASE_PATH : undefined) ?? "/sports",
  locale: "pt-BR",
  lang: "pt-BR",
  editorialEmail:
    (typeof process !== "undefined" ? process.env.EDITORIAL_EMAIL : undefined) ?? "editorial@kingsnewsletter.com",
  foundingYear: 2026,
} as const;

/** Monta URL absoluta a partir de um caminho interno (ex.: "/noticias"). */
export function absoluteUrl(path = "/"): string {
  const base = site.url.replace(/\/+$/, "");
  // A newsletter redireciona /sports para /sports/: a home usa a barra final.
  if (path === "/" || path === "") return `${base}/`;
  return `${base}${path.startsWith("/") ? path : `/${path}`}`;
}

export type NavItem = {
  label: string;
  href: string;
  description?: string;
  primary?: boolean;
};

export const primaryNav: NavItem[] = [
  { label: "Início", href: "/", primary: true },
  { label: "Explica", href: "/explica", primary: true },
  { label: "Jogos", href: "/resultados", primary: true },
  { label: "Tabelas", href: "/classificacoes", primary: true },
  { label: "Calendário", href: "/calendario", primary: true },
  { label: "Times", href: "/times", primary: true },
  { label: "Seleções", href: "/selecoes", primary: true },
  { label: "Pilotos", href: "/pilotos", primary: true },
];

export const secondaryNav: NavItem[] = [
  { label: "Explorar", href: "/explorar", description: "Simuladores, glossário e referências" },
  { label: "Glossário", href: "/glossario", description: "Os termos do esporte em uma frase" },
  { label: "Simuladores", href: "/simulador/pontos", description: "Pontos, desempate, pênaltis, escalação e F1" },
  { label: "Estudos", href: "/estudos", description: "Trilhas do básico ao avançado" },
  { label: "Quiz", href: "/quiz", description: "Quiz semanal, por tema e por explicador" },
  { label: "Curiosidades", href: "/curiosidades", description: "Histórias curtas, com fonte" },
  { label: "Máquina do tempo", href: "/historia", description: "Campeões do Brasileirão desde 2003" },
  { label: "Mapa", href: "/mapa", description: "Clubes das Séries A e B por estado" },
  { label: "Jogadores", href: "/jogadores", description: "Quem lidera cada liga" },
  { label: "Competições", href: "/competicoes", description: "Ligas, copas e torneios acompanhados" },
  { label: "Estatísticas", href: "/estatisticas", description: "Líderes de cada liga" },
  { label: "Meu progresso", href: "/meu-progresso", description: "O que você já leu e testou" },
  { label: "Sobre", href: "/sobre", description: "Quem somos e como apuramos" },
];

export const allNav: NavItem[] = [...primaryNav, ...secondaryNav];
