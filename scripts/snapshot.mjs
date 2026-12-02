#!/usr/bin/env node
/**
 * Baixa os dados esportivos do MongoDB para dentro do site, antes do build.
 *
 * O portal não consulta o banco a cada acesso: lê os arquivos que este script
 * grava em content/dados/ (jogos, tabelas, estatísticas e escudos). Um novo
 * carregamento acontece só quando há um novo build, pedido pelo kings-worker
 * quando os dados mudam (Deploy Hook da Vercel).
 *
 * Sem MONGODB_URI (build local, CI), mantém os arquivos que já existem e sai
 * sem erro. Se o banco falhar, também mantém os arquivos: o build segue com o
 * último snapshot em vez de publicar um site vazio.
 *
 *   npm run snapshot           (usa MONGODB_URI, MONGODB_DB e MONGODB_COLLECTION)
 */
import { mkdir, readFile, writeFile, rename } from "node:fs/promises";
import path from "node:path";
import { MongoClient } from "mongodb";

const OUT = path.join(process.cwd(), "content", "dados");
const uri = process.env.MONGODB_URI;

if (!uri) {
  console.log("[snapshot] MONGODB_URI não definida: mantendo os arquivos de content/dados.");
  process.exit(0);
}

const iso = (value) => (value instanceof Date ? value.toISOString() : value);

/** Grava em arquivo temporário e renomeia: nunca deixa um JSON pela metade. */
async function save(file, data) {
  const target = path.join(OUT, file);
  await writeFile(`${target}.tmp`, JSON.stringify(data));
  await rename(`${target}.tmp`, target);
  return data.length ?? 0;
}

const client = new MongoClient(uri, { appName: "kings-sports-snapshot", serverSelectionTimeoutMS: 10_000 });
try {
  await client.connect();
  const db = process.env.MONGODB_DB ? client.db(process.env.MONGODB_DB) : client.db();
  const shared = db.collection(process.env.MONGODB_COLLECTION || "sports");

  // Clubes por estado (mapa): o banco é a fonte. O arquivo scripts/data/clubes.json
  // só semeia os clubes que ainda não existem ($setOnInsert): o que for editado
  // no banco nunca é sobrescrito por aqui.
  try {
    const seed = JSON.parse(await readFile(path.join(process.cwd(), "scripts", "data", "clubes.json"), "utf8"));
    if (Array.isArray(seed) && seed.length > 0) {
      const now = new Date();
      const result = await shared.bulkWrite(
        seed.map(({ _id, ...doc }) => ({
          updateOne: {
            filter: { _id },
            update: { $setOnInsert: { ...doc, type: "club", createdAt: now, updatedAt: now } },
            upsert: true,
          },
        })),
        { ordered: false },
      );
      if (result.upsertedCount > 0) console.log(`[snapshot] ${result.upsertedCount} clubes novos gravados no banco.`);
    }
  } catch (error) {
    console.warn("[snapshot] Não foi possível semear os clubes:", error instanceof Error ? error.message : error);
  }

  const [fixtures, standings, stats, crests, clubs] = await Promise.all([
    shared.find({ type: "fixture" }).sort({ kickoff: 1 }).toArray(),
    shared.find({ type: "standings" }).toArray(),
    shared.find({ type: "stats" }).toArray(),
    shared.find({ type: "crest", url: { $ne: null } }).toArray(),
    shared.find({ type: "club" }).sort({ uf: 1, name: 1 }).toArray(),
  ]);

  // Mesmo formato de lib/db/collections.ts (fixtureFromDoc, standingsFromDoc).
  const strip = ({ _id, type, ...rest }) => ({ _id, rest }); // eslint-disable-line no-unused-vars
  const outFixtures = fixtures.map((doc) => {
    const { _id, rest } = strip(doc);
    return { ...rest, id: _id, kickoff: iso(rest.kickoff), updatedAt: iso(rest.updatedAt), endsAt: iso(rest.endsAt) };
  });
  const outStandings = standings.map((doc) => {
    const { rest } = strip(doc);
    return { ...rest, updatedAt: iso(rest.updatedAt) };
  });
  const outStats = stats.map((doc) => {
    const { rest } = strip(doc);
    return { ...rest, updatedAt: iso(rest.updatedAt) };
  });
  const outCrests = crests.map((doc) => [doc._id.replace(/^crest:/, ""), doc.url]);
  const outClubs = clubs.map((doc) => {
    // eslint-disable-next-line no-unused-vars
    const { _id, type, createdAt, updatedAt, ...rest } = doc;
    return { id: _id.replace(/^club:/, ""), ...rest };
  });

  // Escudos baixados para dentro do site (public/escudos): o visitante não
  // depende do Wikimedia Commons. Um por vez, para não sobrecarregar o Commons;
  // se algum falhar, o site usa o endereço original.
  const LOGO_DIR = path.join(process.cwd(), "public", "escudos");
  await mkdir(LOGO_DIR, { recursive: true });
  let saved = 0;
  const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
  for (const club of outClubs) {
    const url = club.logo?.url;
    if (!url) continue;
    const ext = (url.match(/\.(svg|png|gif|jpe?g)$/i)?.[1] ?? "png").toLowerCase();
    const file = `${club.id}.${ext}`;
    // O Commons limita pedidos em sequência (HTTP 429): um por segundo e uma
    // nova tentativa respeitando o Retry-After. Se falhar, o site usa o original.
    for (let attempt = 0; attempt < 2; attempt += 1) {
      try {
        const response = await fetch(url, {
          headers: { "User-Agent": "KingsSportsBuild/1.0 (https://kingsnewsletter.com/sports; contact@kingsnewsletter.com)" },
          signal: AbortSignal.timeout(15_000),
        });
        if (response.status === 429 && attempt === 0) {
          const wait = Math.min(15, Number(response.headers.get("retry-after")) || 5);
          await sleep(wait * 1000);
          continue;
        }
        if (!response.ok) throw new Error(`HTTP ${response.status}`);
        await writeFile(path.join(LOGO_DIR, file), Buffer.from(await response.arrayBuffer()));
        club.logo = { ...club.logo, local: `/escudos/${file}` };
        saved += 1;
        break;
      } catch (error) {
        console.warn(`[snapshot] Escudo de ${club.name} não baixado (${error instanceof Error ? error.message : error}).`);
        break;
      }
    }
    await sleep(1000);
  }
  if (outClubs.some((club) => club.logo)) console.log(`[snapshot] ${saved} escudos salvos em public/escudos.`);

  if (outFixtures.length === 0 && outStandings.length === 0) {
    console.warn("[snapshot] O banco não devolveu jogos nem tabelas: mantendo o snapshot anterior.");
    process.exit(0);
  }

  await mkdir(OUT, { recursive: true });
  const counts = {
    partidas: await save("partidas.json", outFixtures),
    classificacoes: await save("classificacoes.json", outStandings),
    estatisticas: await save("estatisticas.json", outStats),
    escudos: await save("escudos.json", outCrests),
    clubes: await save("clubes.json", outClubs),
  };
  await writeFile(path.join(OUT, "meta.json"), JSON.stringify({ generatedAt: new Date().toISOString(), counts }, null, 2));
  console.log("[snapshot] Dados salvos em content/dados:", counts);
} catch (error) {
  console.warn("[snapshot] Falha ao ler o banco; o build segue com o snapshot anterior.", error instanceof Error ? error.message : error);
} finally {
  await client.close().catch(() => {});
}
