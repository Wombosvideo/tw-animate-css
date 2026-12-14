#!/usr/bin/env node
/**
 * Script to check that each built file still holds the theme, utilities and keyframes,
 * and that a Tailwind app importing it gets the `animate-in` and `animate-out` keyframes.
 * A minifier or a source change that drops them would otherwise ship a nearly empty file.
 * It also checks the `@property` groups: every utility that sets a grouped variable holds its
 * group's `@variant`, and an app gets a group's rules at the root only when it uses a setter.
 */

import { readFileSync } from "fs";
import { basename, resolve } from "path";
import { compile } from "@tailwindcss/node";

const blocks = ["@theme", "@utility", "@keyframes"];
const setters: Record<string, string> = {
  animation: "delay-150",
  enter: "fade-in",
  exit: "fade-out",
};

async function appCss(file: string, candidates: string[]) {
  const prefixed = basename(file).includes("prefix");
  const css = `@import "tailwindcss"${prefixed ? " prefix(tw)" : ""};\n@import "${file}";`;
  const compiler = await compile(css, { base: import.meta.dirname, onDependency: () => {} });
  return compiler.build(prefixed ? candidates.map((candidate) => `tw:${candidate}`) : candidates);
}

// Each `@at-rule name{...}` block of the minified file, with its braces balanced.
function atBlocks(content: string, rule: string) {
  const found: { name: string; body: string }[] = [];
  for (const match of content.matchAll(new RegExp(`${rule} ([^{\\s]+) ?\\{`, "g"))) {
    let depth = 0;
    let end = match.index + match[0].length - 1;
    do depth += content[end] === "{" ? 1 : content[end] === "}" ? -1 : 0;
    while (depth > 0 && ++end < content.length);
    found.push({ name: match[1], body: content.slice(match.index + match[0].length, end) });
  }
  return found;
}

async function groupErrors(file: string, content: string) {
  const errors: string[] = [];
  const groups = new Map<string, string[]>();
  for (const { name, body } of atBlocks(content, "@custom-variant")) {
    const group = name.replace(/^tw-animate-props-/, "");
    if (group !== name)
      groups.set(
        group,
        [...body.matchAll(/@property (--[\w-]+)/g)].map((m) => m[1]),
      );
  }
  if (Object.keys(setters).some((group) => !groups.get(group)?.length))
    errors.push(`groups found: ${[...groups.keys()].join(", ") || "none"}`);
  for (const { name, body } of atBlocks(content, "@utility")) {
    for (const [group, properties] of groups) {
      const sets = properties.some((property) => body.includes(`${property}:`));
      const holds = body.includes(`@variant tw-animate-props-${group} `);
      if (sets !== holds)
        errors.push(`${name} ${sets ? "lacks" : "holds"} @variant tw-animate-props-${group}`);
    }
  }
  const atRoot = (css: string) =>
    new Set([...css.matchAll(/^@property (--[\w-]+)/gm)].map((m) => m[1]));
  const grouped = [...groups.values()].flat();
  const empty = atRoot(await appCss(file, []));
  if (grouped.some((property) => empty.has(property)))
    errors.push("an empty app gets grouped @property rules");
  for (const [group, candidate] of Object.entries(setters)) {
    const root = atRoot(await appCss(file, [candidate]));
    const missing = (groups.get(group) ?? []).filter((property) => !root.has(property));
    const extra = grouped.filter(
      (property) => root.has(property) && !groups.get(group)?.includes(property),
    );
    if (missing.length || extra.length)
      errors.push(
        `${candidate}: missing at the root [${missing.join(" ")}], other groups [${extra.join(" ")}]`,
      );
  }
  return errors;
}

let failed = false;
for (const file of process.argv.slice(2).map((arg) => resolve(arg))) {
  const content = readFileSync(file, "utf-8");
  const counts = blocks.map((block) => `${block}: ${content.split(block).length - 1}`);
  const app = await appCss(file, ["animate-in", "animate-out"]);
  const used = ["enter", "exit"].map(
    (name) => `@keyframes ${name}: ${app.includes(`@keyframes ${name} `) ? 1 : 0}`,
  );
  const errors = await groupErrors(file, content);
  if (
    blocks.some((block) => !content.includes(block)) ||
    used.some((line) => line.endsWith(": 0")) ||
    errors.length
  ) {
    console.error(`${file} fails the check (${counts.join(", ")}; in an app: ${used.join(", ")})`);
    for (const error of errors) console.error(`  ${error}`);
    failed = true;
  } else {
    console.log(
      `Checked ${file} (${counts.join(", ")}; in an app: ${used.join(", ")}; @property groups: ${Object.keys(setters).join(", ")})`,
    );
  }
}

if (failed) process.exit(1);
