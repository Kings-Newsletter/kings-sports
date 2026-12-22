import { createHash } from "node:crypto";
import { readFileSync, statSync } from "node:fs";
import React from "react";
import { renderToString } from "react-dom/server";
import { SiteHeader } from "@/components/layout/site-header";
import { BottomNav } from "@/components/layout/bottom-nav";
import { SiteFooter } from "@/components/layout/site-footer";
import { Island } from "@/lib/island";
import { site } from "@/lib/site";

/**
 * Versão de um arquivo de public/: os 10 primeiros caracteres do SHA-256 do
 * conteúdo. Entra na URL como ?v=, e só essas URLs recebem cache de um ano
 * (server.mjs). Fica guardada até o arquivo mudar, conferindo o mtime.
 */
const assetVersions = new Map<string, { mtimeMs: number; hash: string }>();
function assetVersion(file: string): string {
  const path = `public/${file}`;
  try {
    const { mtimeMs } = statSync(path);
    const cached = assetVersions.get(file);
    if (cached?.mtimeMs === mtimeMs) return cached.hash;
    const hash = createHash("sha256").update(readFileSync(path)).digest("hex").slice(0, 10);
    assetVersions.set(file, { mtimeMs, hash });
    return hash;
  } catch {
    return "0";
  }
}
const versioned = (assets: string, file: string) => `${assets}/${file}?v=${assetVersion(file)}`;

type Route = { path: string; file: string; keys?: string[] };
const routes: Route[] = [
  ...["/", "/explorar", "/explica", "/estudos", "/estatisticas", "/times", "/curiosidades", "/sobre", "/simulador/pontos", "/simulador/penaltis", "/simulador/f1", "/simulador/escalacao", "/simulador/desempate", "/meu-progresso", "/mapa", "/glossario", "/historia", "/quiz", "/quiz-semanal", "/classificacoes", "/calendario", "/competicoes", "/jogadores", "/pilotos", "/resultados", "/selecoes"].map((path) => ({ path, file: path === "/" ? "app/page.tsx" : `app${path}/page.tsx` })),
  { path: "/explica/:slug", file: "app/explica/[slug]/page.tsx", keys: ["slug"] },
  { path: "/competicoes/:slug", file: "app/competicoes/[slug]/page.tsx", keys: ["slug"] },
  { path: "/times/:liga/:id", file: "app/times/[liga]/[id]/page.tsx", keys: ["liga", "id"] },
  { path: "/construtores/:id", file: "app/construtores/[id]/page.tsx", keys: ["id"] },
  { path: "/atletas/:liga/:id", file: "app/atletas/[liga]/[id]/page.tsx", keys: ["liga", "id"] },
  { path: "/partidas/:id", file: "app/partidas/[id]/page.tsx", keys: ["id"] },
  { path: "/pilotos/:id", file: "app/pilotos/[id]/page.tsx", keys: ["id"] },
  { path: "/quiz/:tema", file: "app/quiz/[tema]/page.tsx", keys: ["tema"] },
];

function matchRoute(pathname: string) {
  for (const route of routes) {
    const names: string[] = [];
    const pattern = route.path.split("/").map((part) => {
      if (part.startsWith(":")) { names.push(part.slice(1)); return "([^/]+)"; }
      return part.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    }).join("/");
    const match = new RegExp(`^${pattern}/?$`).exec(pathname);
    if (match) return { route, params: Object.fromEntries(names.map((name, index) => [name, decodeURIComponent(match[index + 1]!)])) };
  }
}

function escapeHtml(value: string) { return value.replace(/[&<>"']/g, (char) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[char]!); }
function metadataTags(metadata: any, path: string) {
  const title = typeof metadata?.title === "string" ? metadata.title : typeof metadata?.title?.default === "string" ? metadata.title.default : `${site.name} — ${site.tagline}`;
  const description = metadata?.description ?? site.description;
  const canonical = metadata?.alternates?.canonical ?? `${site.url.replace(/\/$/, "")}${path === "/" ? "" : path}`;
  const openGraph = metadata?.openGraph ?? {};
  const twitter = metadata?.twitter ?? {};
  const tags = [
    `<title>${escapeHtml(title)}</title>`,
    `<meta name="description" content="${escapeHtml(description)}">`,
    `<link rel="canonical" href="${escapeHtml(canonical)}">`,
    `<meta property="og:type" content="${escapeHtml(openGraph.type ?? "website")}">`,
    `<meta property="og:title" content="${escapeHtml(openGraph.title ?? title)}">`,
    `<meta property="og:description" content="${escapeHtml(openGraph.description ?? description)}">`,
    `<meta property="og:url" content="${escapeHtml(openGraph.url ?? canonical)}">`,
    `<meta property="og:site_name" content="${escapeHtml(openGraph.siteName ?? site.name)}">`,
    `<meta name="twitter:card" content="${escapeHtml(twitter.card ?? "summary_large_image")}">`,
    `<meta name="twitter:title" content="${escapeHtml(twitter.title ?? title)}">`,
    `<meta name="twitter:description" content="${escapeHtml(twitter.description ?? description)}">`,
  ];
  const image = openGraph.images?.[0]?.url ?? twitter.images?.[0];
  if (image) tags.push(`<meta property="og:image" content="${escapeHtml(image)}">`, `<meta name="twitter:image" content="${escapeHtml(image)}">`);
  if (metadata?.robots?.index === false) tags.push('<meta name="robots" content="noindex, nofollow">');
  return tags.join("");
}

export async function renderPage(pathname: string, search: Record<string, string | string[] | undefined> = {}) {
  const found = matchRoute(pathname);
  const base = site.basePath.replace(/\/$/, "");
  let content: string;
  let metadata: any;
  let status = 200;
  try {
    if (!found) throw new Error("NOT_FOUND");
    const page = await import(`../${found.route.file}`);
    const props = { params: Promise.resolve(found.params), searchParams: Promise.resolve(search) };
    metadata = typeof page.generateMetadata === "function" ? await page.generateMetadata(props) : page.metadata;
    content = renderToString(await page.default(props));
  } catch (error) {
    if ((error as Error).message !== "NOT_FOUND") throw error;
    status = 404;
    const missing = await import("../app/not-found.tsx");
    content = renderToString(React.createElement(missing.default));
  }
  const header = renderToString(React.createElement(Island, { id: "site-header", props: { pathname }, children: React.createElement(SiteHeader, { pathname }) }));
  const nav = renderToString(React.createElement(Island, { id: "bottom-nav", props: { pathname }, children: React.createElement(BottomNav, { pathname }) }));
  const footer = renderToString(React.createElement(SiteFooter));
  const schema = { "@context": "https://schema.org", "@type": "NewsMediaOrganization", name: site.name, url: site.url, description: site.description, email: site.editorialEmail, inLanguage: "pt-BR", publishingPrinciples: `${site.url}/sobre` };
  const assets = (site.assetBaseUrl || base).replace(/\/+$/, "");
  const html = `<!doctype html><html lang="pt-BR" data-base-path="${escapeHtml(base)}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="theme-color" content="#05070b">${metadataTags(metadata, pathname)}<link rel="icon" href="${versioned(assets, "icon.svg")}" type="image/svg+xml"><link rel="stylesheet" href="${versioned(assets, "site.css")}"></head><body class="page-backdrop min-h-dvh antialiased"><noscript><style>.img-fade{opacity:1!important}</style></noscript><a href="#conteudo" class="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[100] focus:rounded-md focus:bg-flood-500 focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white">Pular para o conteúdo</a>${header}<main id="conteudo">${content}</main>${footer}${nav}<script type="application/ld+json">${JSON.stringify(schema)}</script><script type="module" src="${versioned(assets, "client.js")}"></script></body></html>`;
  return { html, status };
}
