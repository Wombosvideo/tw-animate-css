#!/usr/bin/env node
/**
 * Script to check that each built file still holds the theme, utilities and keyframes,
 * and that a Tailwind app importing it gets the `animate-in` and `animate-out` keyframes.
 * A minifier or a source change that drops them would otherwise ship a nearly empty file.
 */

import { readFileSync } from "fs";
import { basename, resolve } from "path";
import { compile } from "@tailwindcss/node";

const blocks = ["@theme", "@utility", "@keyframes"];

async function appCss(file: string) {
  const prefixed = basename(file).includes("prefix");
  const css = `@import "tailwindcss"${prefixed ? " prefix(tw)" : ""};\n@import "${file}";`;
  const compiler = await compile(css, { base: import.meta.dirname, onDependency: () => {} });
  return compiler.build(
    prefixed ? ["tw:animate-in", "tw:animate-out"] : ["animate-in", "animate-out"],
  );
}

let failed = false;
for (const file of process.argv.slice(2).map((arg) => resolve(arg))) {
  const content = readFileSync(file, "utf-8");
  const counts = blocks.map((block) => `${block}: ${content.split(block).length - 1}`);
  const app = await appCss(file);
  const used = ["enter", "exit"].map(
    (name) => `@keyframes ${name}: ${app.includes(`@keyframes ${name} `) ? 1 : 0}`,
  );
  if (
    blocks.some((block) => !content.includes(block)) ||
    used.some((line) => line.endsWith(": 0"))
  ) {
    console.error(`${file} fails the check (${counts.join(", ")}; in an app: ${used.join(", ")})`);
    failed = true;
  } else {
    console.log(`Checked ${file} (${counts.join(", ")}; in an app: ${used.join(", ")})`);
  }
}

if (failed) process.exit(1);
