import { glossary } from "@/lib/glossary";
import { site } from "@/lib/site";

/**
 * "Termo da semana" do glossário, para a King's Newsletter mostrar na edição
 * semanal. A rotação é pela semana ISO (horário de Brasília): todo mundo vê o
 * mesmo termo de segunda a domingo. Arquivo estático regenerado uma vez por dia.
 */
export const revalidate = 86400;

function isoWeek(date: Date) {
  const local = new Date(date.toLocaleString("en-US", { timeZone: "America/Sao_Paulo" }));
  const d = new Date(Date.UTC(local.getFullYear(), local.getMonth(), local.getDate()));
  const day = d.getUTCDay() || 7;
  d.setUTCDate(d.getUTCDate() + 4 - day);
  const yearStart = new Date(Date.UTC(d.getUTCFullYear(), 0, 1));
  return { year: d.getUTCFullYear(), week: Math.ceil(((d.getTime() - yearStart.getTime()) / 86_400_000 + 1) / 7) };
}

export function GET() {
  const { year, week } = isoWeek(new Date());
  const term = glossary[(year * 53 + week) % glossary.length]!;
  const base = site.url.replace(/\/+$/, "");
  return Response.json(
    {
      week: `${year}-S${String(week).padStart(2, "0")}`,
      term: term.term,
      sport: term.sport,
      definition: term.definition,
      example: term.example ?? null,
      url: term.explainer ? `${base}/explica/${term.explainer}` : `${base}/glossario#${term.id}`,
    },
    { headers: { "Access-Control-Allow-Origin": "*" } },
  );
}
