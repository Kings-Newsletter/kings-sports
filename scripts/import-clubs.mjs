#!/usr/bin/env node
/**
 * Grava (ou atualiza) os clubes de scripts/data/clubes.json no MongoDB.
 * Diferente do snapshot, que só insere os que faltam, este script SOBRESCREVE
 * os campos de cada clube com o que está no arquivo. Use depois de revisar o JSON.
 *
 *   node --env-file=.env.local scripts/import-clubs.mjs
 */
import { readFile } from "node:fs/promises";
import { MongoClient } from "mongodb";

const uri = process.env.MONGODB_URI;
if (!uri) {
  console.error("MONGODB_URI não definida (use --env-file=.env.local).");
  process.exit(1);
}
const clubs = JSON.parse(await readFile(new URL("./data/clubes.json", import.meta.url), "utf8"));
const client = new MongoClient(uri);
try {
  await client.connect();
  const db = process.env.MONGODB_DB ? client.db(process.env.MONGODB_DB) : client.db();
  const shared = db.collection(process.env.MONGODB_COLLECTION || "sports");
  const now = new Date();
  const result = await shared.bulkWrite(
    clubs.map(({ _id, ...doc }) => ({
      updateOne: {
        filter: { _id },
        update: { $set: { ...doc, type: "club", updatedAt: now }, $setOnInsert: { createdAt: now } },
        upsert: true,
      },
    })),
  );
  console.log(`Clubes: ${result.upsertedCount} novos, ${result.modifiedCount} atualizados.`);
} finally {
  await client.close();
}
