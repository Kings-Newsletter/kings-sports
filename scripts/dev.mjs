import { existsSync } from "node:fs";
if (existsSync(".env")) process.loadEnvFile(".env");
process.env.PORT ??= "3000";
process.env.NODE_ENV ??= "development";
await import("../server.mjs");
