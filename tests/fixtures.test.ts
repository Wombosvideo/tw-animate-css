import assert from "node:assert/strict";
import { spawn } from "node:child_process";
import { existsSync, mkdirSync, readdirSync, readFileSync, writeFileSync } from "node:fs";
import { extname, join } from "node:path";
import { Readable } from "node:stream";
import { pipeline } from "node:stream/promises";
import { describe, test } from "node:test";

import { designSystem, matchSnapshot, owner, root, scan, utilityOf, version } from "./tailwind.ts";

type Fixture = { repo: string; sha: string; paths: string[]; library: string; stars: number };

const fixtures: Fixture[] = JSON.parse(
  readFileSync(join(root, "tests", "fixtures.jsonc"), "utf8")
    .replace(/^\s*\/\/.*$/gm, "")
    .replace(/,(\s*[\]}])/g, "$1"),
);

const cache = join(root, ".cache", "fixtures");
const extensions = new Set([
  ".astro",
  ".css",
  ".html",
  ".js",
  ".jsx",
  ".svelte",
  ".ts",
  ".tsx",
  ".vue",
]);

/** The fixture's name in test titles and snapshot files, such as `shadcn-ui-ui-radix-ui`. */
const slug = ({ repo, library }: Fixture) =>
  `${repo}-${library}`.toLowerCase().replace(/[^a-z0-9]+/g, "-");

/** Extracts the paths every fixture of a repo at a commit scans, from its tarball, once. */
async function checkout(repo: string, sha: string) {
  const dir = join(cache, `${repo.replace("/", "-")}-${sha}`);
  const paths = fixtures
    .filter((fixture) => fixture.repo === repo && fixture.sha === sha)
    .flatMap((fixture) => fixture.paths);
  const marker = join(dir, ".paths");
  if (existsSync(marker) && readFileSync(marker, "utf8") === paths.join("\n")) return dir;

  const response = await fetch(`https://codeload.github.com/${repo}/tar.gz/${sha}`);
  assert.ok(response.ok && response.body, `${repo}@${sha} answered ${response.status}`);
  mkdirSync(dir, { recursive: true });
  const top = `${repo.split("/")[1]}-${sha}`;
  const tar = spawn(
    "tar",
    ["-xzf", "-", "-C", dir, "--strip-components=1", ...paths.map((path) => `${top}/${path}`)],
    {
      stdio: ["pipe", "inherit", "inherit"],
    },
  );
  const exit = new Promise((resolve) => tar.on("close", resolve));
  await pipeline(Readable.fromWeb(response.body), tar.stdin);
  assert.equal(await exit, 0, `tar could not extract ${paths.join(", ")} from ${repo}@${sha}`);
  writeFileSync(marker, paths.join("\n"));
  return dir;
}

/** Each source file under the fixture's paths, the way Tailwind's scanner takes it. */
function files(dir: string, paths: string[]) {
  return paths.flatMap((path) =>
    readdirSync(join(dir, path), { recursive: true, withFileTypes: true })
      .filter((entry) => entry.isFile() && extensions.has(extname(entry.name)))
      .map((entry) => ({
        content: readFileSync(join(entry.parentPath, entry.name), "utf8"),
        extension: extname(entry.name).slice(1),
      })),
  );
}

describe(`Tailwind CSS ${version}: fixtures`, async () => {
  const system = await designSystem();

  for (const fixture of fixtures) {
    test(`${fixture.repo} (${fixture.library})`, async () => {
      const dir = await checkout(fixture.repo, fixture.sha);
      const classes = scan(files(dir, fixture.paths))
        .filter((candidate) => owner(utilityOf(candidate)))
        .sort();
      assert.ok(classes.length, `found no tw-animate-css class in ${fixture.paths.join(", ")}`);

      const css = system.candidatesToCss(classes);
      assert.deepEqual(
        classes.filter((_, i) => !css[i]),
        [],
        "these classes compile to no CSS",
      );
      matchSnapshot(`${slug(fixture)}.css`, css.join(""));
    });
  }
});
