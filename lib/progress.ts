/**
 * Progresso do leitor, guardado só no navegador dele (localStorage). Nada vai
 * para o servidor. Mesma ideia do "Meu progresso" do King's Economy.
 */

import { explainers } from "@/lib/explainers";

const READ_KEY = "ks-lidos-v1";
const QUIZ_KEY = "ks-testes-v1";
const TOOLS_KEY = "ks-ferramentas-v1";

export type QuizRecord = Record<string, { correct: number; total: number }>;
export type ToolsRecord = { pontos?: boolean; desempate?: boolean };

function readJson<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

function writeJson(key: string, value: unknown) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Sem armazenamento (aba anônima, cota cheia): vale só nesta visita.
  }
}

export function markExplainerRead(slug: string) {
  const read = readJson<string[]>(READ_KEY, []);
  if (!read.includes(slug)) writeJson(READ_KEY, [...read, slug]);
}

export function recordQuiz(slug: string, correct: number, total: number) {
  const quizzes = readJson<QuizRecord>(QUIZ_KEY, {});
  const best = quizzes[slug];
  if (!best || correct > best.correct) writeJson(QUIZ_KEY, { ...quizzes, [slug]: { correct, total } });
}

export function recordTool(tool: keyof ToolsRecord) {
  writeJson(TOOLS_KEY, { ...readJson<ToolsRecord>(TOOLS_KEY, {}), [tool]: true });
}

export type Badge = { id: string; title: string; text: string; earned: boolean };

export type Progress = {
  read: string[];
  quizzes: QuizRecord;
  tools: ToolsRecord;
  badges: Badge[];
};

export function loadProgress(): Progress {
  const read = readJson<string[]>(READ_KEY, []).filter((slug) => explainers.some((e) => e.slug === slug));
  const quizzes = readJson<QuizRecord>(QUIZ_KEY, {});
  const tools = readJson<ToolsRecord>(TOOLS_KEY, {});
  const perfect = Object.values(quizzes).filter((q) => q.correct === q.total).length;
  const football = explainers.filter((e) => e.sport === "futebol").map((e) => e.slug);

  const badges: Badge[] = [
    { id: "primeiro", title: "Aquecimento", text: "Leu o primeiro explicador.", earned: read.length >= 1 },
    {
      id: "boleiro",
      title: "Boleiro",
      text: "Leu todos os explicadores de futebol.",
      earned: football.every((slug) => read.includes(slug)),
    },
    { id: "gabarito", title: "Gabarito", text: "Acertou todas as perguntas de três testes.", earned: perfect >= 3 },
    { id: "calculista", title: "Calculista", text: "Usou os dois simuladores.", earned: Boolean(tools.pontos && tools.desempate) },
    {
      id: "enciclopedia",
      title: "Enciclopédia",
      text: "Leu todos os explicadores do site.",
      earned: explainers.every((e) => read.includes(e.slug)),
    },
  ];

  return { read, quizzes, tools, badges };
}
