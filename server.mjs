import express from "express";
import { register } from "tsx/esm/api";

if (!process.env.BASE_PATH) process.env.BASE_PATH = "/sports";
if (process.env.BASE_PATH !== "/") {
  process.env.BASE_PATH = `/${process.env.BASE_PATH.replace(/^\/+|\/+$/g, "")}`;
} else process.env.BASE_PATH = "";

register();
const [{ renderPage }, { default: robots }, { default: sitemap }, { GET: weeklyTerm }, { getFixtures }] = await Promise.all([
  import("./server/index.tsx"), import("./app/robots.ts"), import("./app/sitemap.ts"),
  import("./app/termo-da-semana.json/route.ts"), import("./lib/data/index.ts"),
]);
const app = express();
const basePath = process.env.BASE_PATH;
if (!process.env.MONGODB_URI) {
  console.warn("[config] MONGODB_URI ausente: usando os JSON locais; configure MongoDB para publicar jogos e tabelas.");
}
app.disable("x-powered-by");
app.use(express.json({ limit: "32kb" }));
app.get(`${basePath}/health`, (_req, res) => res.status(200).json({ status: "ok" }));
// Só URLs com versão (?v=<hash do conteúdo>, posta pelo HTML) ficam um ano em
// cache. Sem versão, o navegador revalida (as fontes, que não mudam de nome
// entre deploys sem mudar de conteúdo, ficam 30 dias).
app.use(basePath || "/", express.static("public", {
  index: false,
  cacheControl: false,
  setHeaders: (res, path) => {
    res.setHeader("Access-Control-Allow-Origin", "*");
    const cacheControl = res.req.query.v
      ? "public, max-age=31536000, immutable"
      : /[\\/]fonts[\\/]/.test(path)
        ? "public, max-age=2592000"
        : "no-cache";
    res.setHeader("Cache-Control", cacheControl);
  },
}));
// O HTML sempre revalida, para pegar as URLs de assets com a versão nova.
const sendHtml = (res, result) => res.status(result.status).type("html").set("Cache-Control", "no-cache").send(result.html);
if (basePath) {
  app.get("/", async (req, res, next) => {
    try {
      const result = await renderPage("/", {});
      sendHtml(res, result);
    } catch (error) { next(error); }
  });
  app.get(basePath, (req, res, next) => {
    if (req.path === basePath) return res.redirect(308, `${basePath}/`);
    next();
  });
}
app.get(`${basePath}/termo-da-semana.json`, async (_req, res, next) => {
  try { const response = weeklyTerm(); res.status(response.status).set(Object.fromEntries(response.headers.entries())).send(await response.text()); }
  catch (error) { next(error); }
});
app.get(`${basePath}/api/live`, async (req, res, next) => {
  try {
    const fixtures = await getFixtures({ sport: typeof req.query.sport === "string" ? req.query.sport : undefined });
    res.set("Cache-Control", "public, max-age=30, stale-while-revalidate=60").json(fixtures);
  } catch (error) { next(error); }
});
// Também na raiz, sem redirecionar: a newsletter encaminha /sports/* para a raiz deste
// servidor, e um redirecionamento para /sports/sitemap.xml voltaria para cá sem fim.
app.get([...new Set(["/robots.txt", `${basePath}/robots.txt`])], async (_req, res, next) => {
  try {
    const data = robots();
    const rules = data.rules.map((rule) => [rule.userAgent instanceof Array ? rule.userAgent.map((agent) => `User-agent: ${agent}`).join("\n") : `User-agent: ${rule.userAgent}`, ...(Array.isArray(rule.allow) ? rule.allow : [rule.allow]).filter(Boolean).map((path) => `Allow: ${path}`), ...(Array.isArray(rule.disallow) ? rule.disallow : [rule.disallow]).filter(Boolean).map((path) => `Disallow: ${path}`)].join("\n")).join("\n\n");
    res.type("text/plain").send(`${rules}\n\nSitemap: ${data.sitemap}\nHost: ${data.host}\n`);
  } catch (error) { next(error); }
});
app.get([...new Set(["/sitemap.xml", `${basePath}/sitemap.xml`])], async (_req, res, next) => {
  try {
    const items = await sitemap();
    res.type("application/xml").send(`<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${items.map((item) => `<url><loc>${item.url}</loc><lastmod>${new Date(item.lastModified ?? Date.now()).toISOString()}</lastmod><changefreq>${item.changeFrequency}</changefreq><priority>${item.priority}</priority></url>`).join("")}</urlset>`);
  } catch (error) { next(error); }
});
app.get("*path", async (req, res, next) => {
  try {
    const pathname = req.path.startsWith(basePath) ? req.path.slice(basePath.length) || "/" : req.path;
    const search = Object.fromEntries(Object.entries(req.query).map(([key, value]) => [key, Array.isArray(value) ? value.map(String) : String(value)]));
    const result = await renderPage(pathname, search);
    sendHtml(res, result);
  } catch (error) { next(error); }
});
app.use((error, _req, res, _next) => {
  console.error(error);
  res.status(500).type("text/plain").send("Erro interno do servidor");
});

const port = Number(process.env.PORT ?? 80);
const server = app.listen(port, "0.0.0.0", () => console.log(`King's Sports em http://0.0.0.0:${port}`));
process.on("SIGTERM", () => server.close(() => process.exit(0)));
process.on("SIGINT", () => server.close(() => process.exit(0)));
