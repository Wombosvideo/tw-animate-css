#!/usr/bin/env node
/**
 * Runs the tests once per Tailwind CSS version: the newest patch of every 4.x minor, read from npm.
 * Each version is installed into its own folder under `.cache/tailwind`, so no version is pinned here.
 *
 * Usage: node tests/matrix.ts [--list] [--update-snapshots] [version...]
 *   --list               print the versions as a JSON array and exit
 *   --update-snapshots   write the snapshots again instead of comparing them
 *   version              run only these versions, by minor (4.2) or exact version (4.2.4)
 */

import { spawnSync } from "node:child_process";
import { existsSync } from "node:fs";
import { join } from "node:path";

const root = join(import.meta.dirname, "..");
const files = ["tests/utilities.test.ts", "tests/slide.test.ts", "tests/fixtures.test.ts"];

async function latestPatches() {
  const response = await fetch("https://registry.npmjs.org/tailwindcss", {
    headers: { accept: "application/vnd.npm.install-v1+json" },
  });
  if (!response.ok) throw new Error(`npm registry answered ${response.status}`);
  const { versions } = (await response.json()) as { versions: Record<string, unknown> };
  const newest = new Map<string, number>();
  for (const version of Object.keys(versions)) {
    const match = /^4\.(\d+)\.(\d+)$/.exec(version);
    if (!match) continue;
    const minor = `4.${match[1]}`;
    newest.set(minor, Math.max(newest.get(minor) ?? 0, Number(match[2])));
  }
  return [...newest]
    .sort(([a], [b]) => Number(a.split(".")[1]) - Number(b.split(".")[1]))
    .map(([minor, patch]) => `${minor}.${patch}`);
}

function install(version: string) {
  const dir = join(root, ".cache", "tailwind", version);
  if (existsSync(join(dir, "node_modules", "@tailwindcss", "oxide", "package.json"))) return dir;
  const packages = ["@tailwindcss/node", "@tailwindcss/oxide"].map((name) => `${name}@${version}`);
  const args = ["install", "--prefix", dir, "--no-audit", "--no-fund", "--no-package-lock"];
  const result = spawnSync("npm", [...args, ...packages], { stdio: "inherit" });
  if (result.status !== 0) throw new Error(`npm install of Tailwind CSS ${version} failed`);
  return dir;
}

const args = process.argv.slice(2);
const versions = await latestPatches();

if (args.includes("--update-snapshots")) process.env.UPDATE_SNAPSHOTS = "1";

if (args.includes("--list")) {
  console.log(JSON.stringify(versions));
  process.exit(0);
}

const wanted = args.filter((arg) => !arg.startsWith("--"));
const selected = wanted.length
  ? versions.filter((version) => wanted.some((w) => version === w || version.startsWith(`${w}.`)))
  : versions;
if (!selected.length) throw new Error(`No Tailwind CSS version matches ${wanted.join(", ")}`);

console.log(`Tailwind CSS versions from npm: ${versions.join(", ")}`);
if (selected.length < versions.length) console.log(`Running: ${selected.join(", ")}`);

const results: { version: string; ok: boolean; seconds: string }[] = [];
for (const version of selected) {
  const dir = install(version);
  console.log(`\n# Tailwind CSS ${version}`);
  const start = performance.now();
  const result = spawnSync(process.execPath, ["--test", ...files], {
    cwd: root,
    env: { ...process.env, TAILWIND_DIR: dir },
    stdio: "inherit",
  });
  const seconds = ((performance.now() - start) / 1000).toFixed(1);
  results.push({ version, ok: result.status === 0, seconds });
}

console.log("");
for (const { version, ok, seconds } of results) {
  console.log(`${ok ? "PASS" : "FAIL"} Tailwind CSS ${version} in ${seconds}s`);
}
if (results.some(({ ok }) => !ok)) process.exit(1);
