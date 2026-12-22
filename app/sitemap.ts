import type { MetadataRoute } from "@/lib/metadata";

import { getCompetitions, getStandings } from "@/lib/data";
import { explainers } from "@/lib/explainers";
import { quizThemes } from "@/lib/quiz-bank";
import { allNav, site } from "@/lib/site";
import { constructorHref, driverHref } from "@/lib/slugs";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const base = site.url.replace(/\/+$/, "");
  const now = new Date();

  const staticRoutes = allNav.map((item) => ({
    url: `${base}${item.href === "/" ? "" : item.href}`,
    lastModified: now,
    changeFrequency: "daily" as const,
    priority: item.href === "/" ? 1 : 0.8,
  }));

  const simulatorRoutes = [
    ...["desempate", "penaltis", "escalacao", "f1"].map((slug) => `/simulador/${slug}`),
    ...quizThemes.map((theme) => `/quiz/${theme.slug}`),
    "/quiz-semanal",
  ].map((route) => ({
    url: `${base}${route}`,
    lastModified: now,
    changeFrequency: "monthly" as const,
    priority: 0.7,
  }));

  const [competitions, racingTables] = await Promise.all([
    getCompetitions(),
    getStandings("formula-1"),
  ]);

  const explainerRoutes = explainers.map((item) => ({
    url: `${base}/explica/${item.slug}`,
    lastModified: now,
    changeFrequency: "monthly" as const,
    priority: 0.8,
  }));

  const competitionRoutes = competitions.map((competition) => ({
    url: `${base}/competicoes/${competition.slug}`,
    lastModified: now,
    changeFrequency: "daily" as const,
    priority: 0.6,
  }));

  const profileRoutes = racingTables.flatMap((table) =>
    table.rows.map((row) => ({
      url: `${base}${table.group === "Construtores" ? constructorHref(row) : driverHref(row)}`,
      lastModified: now,
      changeFrequency: "daily" as const,
      priority: 0.5,
    })),
  );

  return [...staticRoutes, ...explainerRoutes, ...simulatorRoutes, ...competitionRoutes, ...profileRoutes];
}
