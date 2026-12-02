/**
 * Trilhas de estudo: os explicadores em ordem, do básico ao avançado, no
 * mesmo espírito do "Do zero" do King's Economy. O progresso de cada trilha
 * vem do que o leitor já leu (lib/progress.ts).
 */

export type StudyTrail = {
  slug: string;
  title: string;
  description: string;
  /** Slugs de explicadores, na ordem de leitura. */
  steps: string[];
  /** Quiz temático para fechar a trilha. */
  quiz?: string;
};

export const studyTrails: StudyTrail[] = [
  {
    slug: "futebol-do-zero",
    title: "Futebol do zero",
    description: "As regras que mais geram dúvida, na ordem em que aparecem num jogo.",
    steps: ["impedimento", "cartoes-e-suspensao", "var", "formacoes-taticas", "mata-mata-e-penaltis"],
    quiz: "regras-do-futebol",
  },
  {
    slug: "entenda-os-campeonatos",
    title: "Entenda os campeonatos",
    description: "Como cada competição decide quem ganha, quem cai e quem se classifica.",
    steps: ["pontos-corridos", "rebaixamento-e-vagas", "libertadores", "champions-league", "copa-do-mundo-48"],
    quiz: "historia-e-recordes",
  },
  {
    slug: "o-dinheiro-do-futebol",
    title: "O dinheiro do futebol",
    description: "Receitas, transferências e o que muda quando um clube vira empresa.",
    steps: ["receitas-dos-clubes", "transferencias-e-multa", "saf"],
  },
  {
    slug: "alem-do-futebol",
    title: "Além do futebol",
    description: "Fórmula 1, NBA e NFL para quem nunca acompanhou.",
    steps: ["formula-1-pontos", "nba-temporada", "nfl-temporada"],
    quiz: "f1-nba-nfl",
  },
];
