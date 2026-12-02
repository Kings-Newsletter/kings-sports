import type { NextConfig } from "next";

/**
 * O portal será publicado em https://kingsnewsletter.com/sports.
 * O basePath vem de variável de ambiente para permitir rodar na raiz
 * (local ou preview) sem mudar código.
 *
 * Defina NEXT_PUBLIC_BASE_PATH="" para servir na raiz do domínio.
 */
const basePath =
  process.env.NEXT_PUBLIC_BASE_PATH === undefined
    ? "/sports"
    : process.env.NEXT_PUBLIC_BASE_PATH;

const newsletterUrl = process.env.NEXT_PUBLIC_NEWSLETTER_URL ?? "https://kingsnewsletter.com";

const nextConfig: NextConfig = {
  basePath,
  // Pasta de build alternativa (ex.: rodar `next build` com o `next dev` aberto).
  distDir: process.env.NEXT_DIST_DIR || ".next",
  reactStrictMode: true,
  // Os dados ficam em arquivos (content/ e o snapshot em content/dados): as
  // funções das páginas dinâmicas precisam levá-los junto.
  outputFileTracingIncludes: {
    "/**": ["./content/**/*.json"],
  },
  poweredByHeader: false,
  images: {
    remotePatterns: [
      // Libere aqui os domínios de imagem que a redação usar (CDN, agência, etc.).
    ],
  },
  async redirects() {
    return [
      // Notícias, análises e transferências saíram do portal: o noticiário
      // fica na King's Newsletter. Links antigos levam para lá.
      ...["/noticias", "/noticias/:slug*", "/analises", "/transferencias", "/dinheiro-em-jogo"].map((source) => ({
        source,
        destination: newsletterUrl,
        permanent: false,
      })),
      // Com basePath, a raiz do domínio próprio da Vercel (kings-sports.vercel.app)
      // daria 404. Leva quem chega lá para o portal.
      ...(basePath
        ? [{ source: "/", destination: basePath, basePath: false as const, permanent: false }]
        : []),
    ];
  },
  async headers() {
    // Cache das páginas na CDN da Vercel. As páginas com filtro na URL
    // (?esporte=, ?mes=, ?competicao=…) são dinâmicas: sem isto, cada visita
    // renderizava a página no servidor e consumia Active CPU. Nenhuma página
    // do portal é personalizada (não há login, cookies nem headers lidos),
    // então a mesma URL pode ser servida a todos por algum tempo.
    //
    // Vercel-CDN-Cache-Control vale só para a CDN da Vercel: o navegador e o
    // proxy da Cloudflare continuam sem guardar o HTML. A Vercel separa no
    // cache o HTML das respostas RSC da navegação pelo header Vary que o Next
    // já envia. /_next (arquivos com hash, já imutáveis) e /api ficam de fora.
    //
    // Quando duas regras valem para a mesma URL, vale a última: a regra geral
    // vem primeiro e as seções mais estáveis a sobrescrevem com cache maior.
    const cdn = (seconds: number) => [
      { key: "Vercel-CDN-Cache-Control", value: `s-maxage=${seconds}, stale-while-revalidate=${seconds * 6}` },
    ];
    // Os dados só mudam com um novo build (snapshot), e cada publicação limpa
    // o cache da CDN. Por isso o cache pode ser longo: um dia.
    const dayToDay = cdn(24 * 60 * 60);
    const hourly = cdn(24 * 60 * 60);
    // Fichas, explicadores e páginas institucionais: quase não mudam.
    const stable = cdn(24 * 60 * 60);
    const section = (paths: string[], headers: { key: string; value: string }[]) =>
      paths.map((path) => [
        { source: `/${path}`, headers },
        { source: `/${path}/:rest*`, headers },
      ]).flat();
    return [
      { source: "/", headers: dayToDay },
      { source: "/:path((?!_next/|api/).+)", headers: dayToDay },
      ...section(["classificacoes", "competicoes", "estatisticas"], hourly),
      ...section(
        ["times", "atletas", "jogadores", "pilotos", "construtores", "selecoes", "sobre", "explica", "glossario", "simulador", "explorar", "meu-progresso", "quiz-semanal", "historia", "mapa", "quiz", "estudos", "curiosidades"],
        stable,
      ),
      {
        source: "/:path*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
        ],
      },
    ];
  },
};

export default nextConfig;
