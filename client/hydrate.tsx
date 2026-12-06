import React from "react";
import { hydrateRoot } from "react-dom/client";
import { SiteHeader } from "@/components/layout/site-header";
import { BottomNav } from "@/components/layout/bottom-nav";
import { TodayPicker } from "@/components/sports/today-picker";
import { ClubMap } from "@/components/sports/club-map";
import { MarkRead } from "@/components/explainer/mark-read";
import { Quiz } from "@/components/explainer/quiz";
import { StudyTrails } from "@/components/explainer/study-trails";
import { ProgressView } from "@/components/explainer/progress-view";
import { WeeklyQuiz } from "@/components/explainer/weekly-quiz";
import { LineupBuilder } from "@/components/sim/lineup-builder";
import { PenaltySimulator } from "@/components/sim/penalty-simulator";
import { PointsSimulator } from "@/components/sim/points-simulator";
import { F1Calculator } from "@/components/sim/f1-calculator";
import { TiebreakSimulator } from "@/components/sim/tiebreak-simulator";

const components: Record<string, React.ComponentType<any>> = {
  "site-header": SiteHeader, "bottom-nav": BottomNav, "today-picker": TodayPicker, "club-map": ClubMap,
  "mark-read": MarkRead, quiz: Quiz, "study-trails": StudyTrails, "progress-view": ProgressView,
  "weekly-quiz": WeeklyQuiz, "lineup-builder": LineupBuilder, "penalty-simulator": PenaltySimulator,
  "points-simulator": PointsSimulator, "f1-calculator": F1Calculator, "tiebreak-simulator": TiebreakSimulator,
};

for (const root of document.querySelectorAll<HTMLElement>("[data-island]")) {
  const Component = components[root.dataset.island ?? ""];
  if (!Component) continue;
  try {
    hydrateRoot(root, React.createElement(Component, JSON.parse(root.dataset.props ?? "{}")), {
      onRecoverableError: (error) => console.error("Falha ao iniciar recurso interativo:", error),
    });
  } catch (error) { console.error("Falha ao iniciar recurso interativo:", error); }
}
