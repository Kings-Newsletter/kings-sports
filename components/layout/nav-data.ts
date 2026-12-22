import {
  Award,
  BarChart3,
  BookOpen,
  BookOpenText,
  CalendarDays,
  Calculator,
  Car,
  CircleDot,
  Compass,
  Flag,
  Gauge,
  GraduationCap,
  History,
  Home,
  Info,
  LayoutGrid,
  Lightbulb,
  ListChecks,
  ListOrdered,
  Mail,
  Map as MapIcon,
  PiggyBank,
  Route,
  Scale,
  Shield,
  Shirt,
  TrendingUp,
  Trophy,
  type LucideIcon,
} from "lucide-react";

export type NavLink = { href: string; label: string; icon: LucideIcon; keywords?: string };

/** Pathname -> seção ativa. Páginas internas acendem a seção de onde vieram. */
export function isActive(href: string, pathname: string) {
  if (href === "/") return pathname === "/";
  if (href.startsWith("/simulador/")) return pathname === href;
  if (pathname.startsWith("/times/selecoes/") || pathname.startsWith("/atletas/selecoes/")) return href === "/selecoes";
  if (pathname.startsWith("/atletas/")) return href === "/jogadores";
  if (pathname.startsWith("/partidas/")) return href === "/resultados";
  if (pathname.startsWith("/construtores/")) return href === "/pilotos";
  return pathname === href || pathname.startsWith(`${href}/`);
}

/**
 * Links da navbar do computador. `tier` diz a partir de que largura o link
 * aparece (1: acima de 900 px; 2: 1000 px; 3: 1180 px; 4: 1320 px), para nada
 * transbordar nas larguras intermediárias. O resto fica no painel "Menu".
 */
export const TOP_LINKS: { href: string; label: string; tier: 1 | 2 | 3 | 4 }[] = [
  { href: "/explica", label: "Explica", tier: 1 },
  { href: "/resultados", label: "Jogos", tier: 1 },
  { href: "/classificacoes", label: "Tabelas", tier: 2 },
  { href: "/calendario", label: "Calendário", tier: 3 },
  { href: "/times", label: "Times", tier: 3 },
  { href: "/simulador/pontos", label: "Simuladores", tier: 4 },
];

/** Barra inferior do celular: dois atalhos de cada lado do botão Explorar. */
export const BOTTOM_LEFT: NavLink[] = [
  { href: "/", label: "Início", icon: Home },
  { href: "/explica", label: "Explica", icon: GraduationCap },
];
export const BOTTOM_RIGHT: NavLink[] = [
  { href: "/resultados", label: "Jogos", icon: ListOrdered },
  { href: "/classificacoes", label: "Tabelas", icon: Trophy },
];

/** Atalhos rápidos no topo do painel, no celular. */
export const CHIPS: NavLink[] = [
  { href: "/resultados", label: "Jogos de hoje", icon: ListOrdered },
  { href: "/calendario", label: "Calendário", icon: CalendarDays },
  { href: "/quiz-semanal", label: "Quiz da semana", icon: ListChecks },
  { href: "/simulador/pontos", label: "Quantos pontos faltam?", icon: Calculator },
];

/** Todas as seções, em blocos, no painel Explorar. */
export const GROUPS: { id: string; title: string; links: NavLink[] }[] = [
  {
    id: "acompanhe",
    title: "Acompanhe",
    links: [
      { href: "/resultados", label: "Jogos", icon: ListOrdered, keywords: "resultados placar hoje partidas ao vivo" },
      { href: "/classificacoes", label: "Tabelas", icon: Trophy, keywords: "classificação brasileirão liga" },
      { href: "/calendario", label: "Calendário", icon: CalendarDays, keywords: "agenda mês rodada corridas" },
      { href: "/competicoes", label: "Competições", icon: BookOpenText, keywords: "ligas copas torneios" },
      { href: "/estatisticas", label: "Estatísticas", icon: BarChart3, keywords: "números líderes artilheiros" },
      { href: "/jogadores", label: "Jogadores", icon: Shirt, keywords: "atletas artilharia" },
    ],
  },
  {
    id: "times",
    title: "Times e pilotos",
    links: [
      { href: "/times", label: "Times", icon: Shield, keywords: "clubes elenco escudo" },
      { href: "/selecoes", label: "Seleções", icon: Flag, keywords: "copa do mundo países" },
      { href: "/pilotos", label: "Pilotos", icon: Car, keywords: "fórmula 1 f1 grid construtores equipes" },
      { href: "/mapa", label: "Mapa do futebol", icon: MapIcon, keywords: "estados clubes série a b" },
      { href: "/historia", label: "Máquina do tempo", icon: History, keywords: "campeões história brasileirão" },
    ],
  },
  {
    id: "aprenda",
    title: "Aprenda",
    links: [
      { href: "/explica", label: "Explicadores", icon: GraduationCap, keywords: "explica regras impedimento var" },
      { href: "/estudos", label: "Estudos", icon: Route, keywords: "trilhas básico avançado" },
      { href: "/quiz", label: "Quizzes por tema", icon: ListChecks, keywords: "teste perguntas" },
      { href: "/quiz-semanal", label: "Quiz semanal", icon: ListChecks, keywords: "teste perguntas segunda" },
      { href: "/glossario", label: "Glossário", icon: BookOpen, keywords: "termos palavras dicionário" },
      { href: "/curiosidades", label: "Curiosidades", icon: Lightbulb, keywords: "histórias fatos" },
      { href: "/meu-progresso", label: "Meu progresso", icon: Award, keywords: "selos lidos" },
    ],
  },
  {
    id: "simule",
    title: "Simule",
    links: [
      { href: "/simulador/pontos", label: "Quantos pontos faltam?", icon: Calculator, keywords: "simulador aproveitamento meta" },
      { href: "/simulador/desempate", label: "Quem fica na frente?", icon: Scale, keywords: "simulador desempate critérios" },
      { href: "/simulador/penaltis", label: "Disputa de pênaltis", icon: CircleDot, keywords: "simulador penalidades" },
      { href: "/simulador/escalacao", label: "Monte a escalação", icon: LayoutGrid, keywords: "simulador formação tática" },
      { href: "/simulador/f1", label: "Calculadora da F1", icon: Gauge, keywords: "simulador fórmula 1 pilotos" },
    ],
  },
  {
    id: "site",
    title: "O King's Sports",
    links: [
      { href: "/", label: "Início", icon: Home, keywords: "home capa" },
      { href: "/explorar", label: "Página Explorar", icon: Compass, keywords: "tudo guia ferramentas" },
      { href: "/sobre", label: "Sobre", icon: Info, keywords: "quem somos contato apuração" },
    ],
  },
];

/** Sites da família Kings, todos sob kingsnewsletter.com. */
export const FAMILY: { name: string; desc: string; href: string; icon: LucideIcon; current?: boolean }[] = [
  { name: "King's Newsletter", desc: "A newsletter da família", href: "https://kingsnewsletter.com/", icon: Mail },
  { name: "King's Economy", desc: "Economia explicada do zero", href: "https://kingsnewsletter.com/economy", icon: TrendingUp },
  { name: "King's Legis", desc: "Leis e política", href: "https://kingsnewsletter.com/legis", icon: Scale },
  { name: "King's Sports", desc: "O esporte explicado", href: "https://kingsnewsletter.com/sports", icon: Trophy, current: true },
  { name: "King's Finance", desc: "Seu dinheiro no dia a dia", href: "https://kingsnewsletter.com/finance", icon: PiggyBank },
];
