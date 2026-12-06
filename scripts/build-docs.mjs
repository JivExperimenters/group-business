import { spawnSync } from "node:child_process";
import { cpSync, mkdirSync, readdirSync } from "node:fs";
import { join } from "node:path";

function run(args) {
  const npmCli = process.env.npm_execpath;
  if (!npmCli) throw new Error("Run this script with `npm run docs:build` so it can find npm.");
  const result = spawnSync(process.execPath, [npmCli, ...args], { stdio: "inherit" });
  if (result.status !== 0) process.exit(result.status ?? 1);
}

run(["--prefix", "app", "run", "build"]);
run(["run", "docs:build:site"]);
const publishedApp = ".vitepress/dist/app";
mkdirSync(publishedApp, { recursive: true });
for (const entry of readdirSync("app/dist")) {
  cpSync(join("app/dist", entry), join(publishedApp, entry), { recursive: true, force: true });
}
