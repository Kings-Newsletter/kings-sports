import {
  Award,
  BarChart3,
  BookOpen,
  BookOpenText,
  CalendarDays,
  Calculator,
  Car,
  Compass,
  Flag,
  GraduationCap,
  History,
  Lightbulb,
  Route,
  ListChecks,
  Map as MapIcon,
  Home,
  Info,
  ListOrdered,
  Shield,
  Shirt,
  Trophy,
  type LucideIcon,
} from "lucide-react";

/** Ícone de cada seção do site, pelo endereço. */
export const NAV_ICONS: Record<string, LucideIcon> = {
  "/": Home,
  "/explica": GraduationCap,
  "/resultados": ListOrdered,
  "/classificacoes": Trophy,
  "/calendario": CalendarDays,
  "/times": Shield,
  "/selecoes": Flag,
  "/jogadores": Shirt,
  "/pilotos": Car,
  "/explorar": Compass,
  "/glossario": BookOpen,
  "/simulador/pontos": Calculator,
  "/quiz-semanal": ListChecks,
  "/quiz": ListChecks,
  "/estudos": Route,
  "/curiosidades": Lightbulb,
  "/historia": History,
  "/mapa": MapIcon,
  "/competicoes": BookOpenText,
  "/estatisticas": BarChart3,
  "/meu-progresso": Award,
  "/sobre": Info,
};

export function NavIcon({ href, className = "size-4" }: { href: string; className?: string }) {
  const Icon = NAV_ICONS[href];
  return Icon ? <Icon className={className} aria-hidden="true" strokeWidth={1.9} /> : null;
}
