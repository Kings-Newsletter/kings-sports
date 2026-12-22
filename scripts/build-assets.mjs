import { readFile, writeFile } from "node:fs/promises";
import postcss from "postcss";
import tailwind from "@tailwindcss/postcss";
import { build } from "esbuild";

const source = await readFile("app/globals.css", "utf8");
const { css } = await postcss([tailwind()]).process(source, { from: "app/globals.css" });
await writeFile("public/site.css", css);
await build({ entryPoints: ["client/hydrate.tsx"], outfile: "public/client.js", bundle: true, platform: "browser", format: "esm", target: "es2022", minify: true, tsconfig: "tsconfig.json" });
console.log("Assets atualizados em public/site.css e public/client.js");
