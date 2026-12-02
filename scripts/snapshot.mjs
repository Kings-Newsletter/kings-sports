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
import { mkdir, writeFile, rename } from "node:fs/promises";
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

  const [fixtures, standings, stats, crests] = await Promise.all([
    shared.find({ type: "fixture" }).sort({ kickoff: 1 }).toArray(),
    shared.find({ type: "standings" }).toArray(),
    shared.find({ type: "stats" }).toArray(),
    shared.find({ type: "crest", url: { $ne: null } }).toArray(),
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
  };
  await writeFile(path.join(OUT, "meta.json"), JSON.stringify({ generatedAt: new Date().toISOString(), counts }, null, 2));
  console.log("[snapshot] Dados salvos em content/dados:", counts);
} catch (error) {
  console.warn("[snapshot] Falha ao ler o banco; o build segue com o snapshot anterior.", error instanceof Error ? error.message : error);
} finally {
  await client.close().catch(() => {});
}
