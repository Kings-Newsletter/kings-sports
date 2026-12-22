// Snapshot das fotos do Wikimedia Commons (Wikidata) num JSON local.
// Roda uma única vez (ou para atualizar): consulta o Wikidata/Commons e grava
// content/commons-fotos.json. Depois disso, lib/commons.ts só lê o arquivo e
// nenhuma chamada externa é feita.
//
// Uso (os resultados são mesclados no mesmo arquivo; pode rodar por partes):
//   node scripts/snapshot-commons.mjs                # líderes de estatística
//   node scripts/snapshot-commons.mjs selecoes       # elencos das seleções
//   node scripts/snapshot-commons.mjs <liga>         # elencos de uma competição
//
// O arquivo é gravado após cada time/lote: se o processo for encerrado no meio,
// o que já foi coletado fica salvo.
import { register } from "tsx/esm/api";

register();

const [{ getCommonsPhotos }, { getStatBoards, getStandings }, { getTeamProfile }, { getNationalTeams }, { getLeague }] =
  await Promise.all([
    import("../lib/commons.ts"),
    import("../lib/data/index.ts"),
    import("../lib/espn-profiles.ts"),
    import("../lib/directory.ts"),
    import("../lib/catalog.ts"),
  ]);

const { promises: fs } = await import("node:fs");
const path = await import("node:path");

const OUT = path.join(process.cwd(), "content", "commons-fotos.json");
const [, , group] = process.argv;

async function loadExisting() {
  try {
    return JSON.parse(await fs.readFile(OUT, "utf8"));
  } catch {
    return {};
  }
}

function sportOf(competition) {
  return getLeague(competition)?.sport ?? "";
}

async function save(merged) {
  await fs.writeFile(OUT, JSON.stringify(merged, null, 2), "utf8");
}

async function addPhotos(merged, queries, label) {
  // Só consulta nomes ainda não gravados: re-runs são rápidos e o merge não sobrescreve.
  const missing = queries.filter((query) => !merged[query.name]);
  if (missing.length === 0) return;
  // forceLive: o script consulta o Wikidata mesmo com o snapshot presente.
  const photos = await getCommonsPhotos(missing, 500, { forceLive: true });
  let added = 0;
  for (const [name, photo] of photos) {
    if (!merged[name]) added++;
    merged[name] = photo;
  }
  if (added > 0) await save(merged);
  console.log(`[snapshot-commons] ${label}: +${added} (total ${Object.keys(merged).length})`);
}

async function teamQueries(competition, teamId) {
  const queries = [];
  try {
    const team = await getTeamProfile(competition, teamId);
    if (!team) return queries;
    for (const group of team.roster) {
      for (const player of group.players) {
        if (!player.name) continue;
        queries.push({ name: player.name, team: team.name, sport: sportOf(competition) });
      }
    }
  } catch (error) {
    console.warn(`[snapshot-commons] falha ${competition}/${teamId}:`, error instanceof Error ? error.message : error);
  }
  return queries;
}

async function main() {
  const merged = await loadExisting();

  if (group === "selecoes") {
    const nationals = await getNationalTeams();
    for (const team of nationals) {
      const queries = await teamQueries("selecoes", team.id);
      console.log(`[snapshot-commons] selecoes/${team.name}: ${queries.length} jogadores`);
      await addPhotos(merged, queries, team.name);
    }
  } else if (!group) {
    const boards = await getStatBoards();
    for (const board of boards) {
      const queries = board.leaders
        .filter((leader) => leader.athlete)
        .map((leader) => ({ name: leader.athlete, team: leader.team, sport: sportOf(board.competition) }));
      console.log(`[snapshot-commons] ${board.competition}: ${queries.length} líderes`);
      await addPhotos(merged, queries, board.competition);
    }
  } else {
    const tables = await getStandings(group);
    for (const table of tables) {
      for (const row of table.rows) {
        if (!row.teamId) continue;
        const queries = await teamQueries(group, row.teamId);
        console.log(`[snapshot-commons] ${group}/${row.team}: ${queries.length} jogadores`);
        await addPhotos(merged, queries, row.team);
      }
    }
  }

  console.log(`[snapshot-commons] total ${Object.keys(merged).length} fotos em ${OUT}`);
  process.exit(0);
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});