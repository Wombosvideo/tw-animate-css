/**
 * Loads the Tailwind CSS version `tests/matrix.ts` installed, and reads the utilities `src/tw-animate.css` defines.
 */

import assert from "node:assert/strict";
import { existsSync, mkdirSync, readdirSync, readFileSync, writeFileSync } from "node:fs";
import { createRequire } from "node:module";
import { dirname, join, relative } from "node:path";

const dir = process.env.TAILWIND_DIR;
if (!dir) throw new Error("TAILWIND_DIR is not set: run the tests with `pnpm test`");

const require = createRequire(join(dir, "package.json"));
const node = require("@tailwindcss/node");
const oxide = require("@tailwindcss/oxide");

export const version: string = require("tailwindcss/package.json").version;
export const minor = version.split(".").slice(0, 2).join(".");

export const root = join(import.meta.dirname, "..");
export const dist = join(root, "dist", "tw-animate.css");
export const distPrefix = join(root, "dist", "tw-animate-prefix.css");

type DesignSystem = { candidatesToCss(classes: string[]): (string | null)[] };

/** Tailwind's design system for an app that imports tailwindcss and one built file. */
export async function designSystem(file = dist, prefix?: string): Promise<DesignSystem> {
  const css = `@import "tailwindcss"${prefix ? ` prefix(${prefix})` : ""};\n@import "${file}";`;
  return node.__unstable__loadDesignSystem(css, { base: dir });
}

/** Tailwind's own class scanner, the one its CLI and bundler plugins run. */
export function scan(files: { content: string; extension: string }[]): string[] {
  return new oxide.Scanner({}).scanFiles(files);
}

/** Every `@utility` name in the source, such as `fade-in` and `slide-in-from-top-*`. */
export const utilities = [
  ...readFileSync(join(root, "src", "tw-animate.css"), "utf8").matchAll(/^@utility (\S+) \{/gm),
].map(([, name]) => name);

/** Every animation the theme defines, such as `animate-in` and `animate-accordion-down`. */
export const animations = [
  ...readFileSync(join(root, "src", "tw-animate.css"), "utf8").matchAll(
    /^ {2}--(animate-[\w-]+):/gm,
  ),
].map(([, name]) => name);

/** The utility or animation a class comes from, or undefined when tw-animate-css does not define it. */
export function owner(className: string) {
  const base = className.replace(/^!|!$/g, "");
  if (animations.includes(base) || utilities.includes(base)) return base;
  return utilities
    .filter((name) => name.endsWith("-*") && base.startsWith(name.slice(0, -1)))
    .filter((name) => base.length > name.length - 1)
    .sort((a, b) => b.length - a.length)[0];
}

/** Splits off the variants, `data-[state=open]:fade-in` gives `fade-in`, keeping colons inside brackets. */
export function utilityOf(candidate: string) {
  let depth = 0;
  let start = 0;
  for (let i = 0; i < candidate.length; i++) {
    const char = candidate[i];
    if (char === "[" || char === "(") depth++;
    else if (char === "]" || char === ")") depth--;
    else if (char === ":" && depth === 0) start = i + 1;
  }
  return candidate.slice(start);
}

/**
 * The declarations that win in a class's CSS, the last one for each property, keyed by property.
 * A declaration inside a `:dir(ltr)` or `:dir(rtl)` rule is keyed `ltr <property>` or `rtl <property>`.
 * Tailwind 4.0 nests a variant's rule and later minors flatten it, so both read the same here.
 * An `@property` rule the class brings along is left out.
 */
export function declarations(css: string) {
  const result: Record<string, string> = {};
  const selectors: string[] = [];
  let text = "";
  for (const char of css) {
    if (char === "{") {
      selectors.push(text.trim());
      text = "";
    } else if (char === "}") {
      selectors.pop();
      text = "";
    } else if (char === ";") {
      const colon = text.indexOf(":");
      const path = selectors.join(" ");
      // An `@property` rule registers a variable; its descriptors are not the class's declarations
      if (path.includes("@property")) {
        text = "";
        continue;
      }
      const dir = path.includes("dir(ltr)") ? "ltr " : path.includes("dir(rtl)") ? "rtl " : "";
      // Tailwind 4.0 and 4.1 print a fraction as `1/2`, later minors as `1 / 2`
      const value = text
        .slice(colon + 1)
        .trim()
        .replace(/\s*\/\s*/g, " / ");
      result[dir + text.slice(0, colon).trim()] = value;
      text = "";
    } else {
      text += char;
    }
  }
  return result;
}

const snapshots = join(root, "tests", "snapshots");
const minorNumber = (name: string) => Number(name.split(".")[1]);

/**
 * Compares text with `tests/snapshots/<minor>/<name>`, or writes it there under `pnpm test --update-snapshots`.
 * A minor with no snapshot yet is compared with the newest older minor's, so a new minor joins on its own.
 */
export function matchSnapshot(name: string, actual: string) {
  const file = join(snapshots, minor, name);
  if (process.env.UPDATE_SNAPSHOTS) {
    mkdirSync(dirname(file), { recursive: true });
    writeFileSync(file, actual);
    return;
  }
  const older = existsSync(snapshots)
    ? readdirSync(snapshots)
        .filter((dir) => minorNumber(dir) < minorNumber(minor))
        .sort((a, b) => minorNumber(b) - minorNumber(a))
        .map((dir) => join(snapshots, dir, name))
    : [];
  const source = [file, ...older].find((path) => existsSync(path));
  assert.ok(source, `No snapshot ${relative(root, file)}: run \`pnpm test --update-snapshots\``);
  const expected = readFileSync(source, "utf8");
  if (expected === actual) return;
  const message = `${relative(root, source)} differs; run \`pnpm test --update-snapshots\` if the change is intended`;
  // The first changed line with 3 lines around it, so a failure reads short
  const want = expected.split("\n");
  const got = actual.split("\n");
  const first = got.findIndex((line, i) => line !== want[i]);
  const line = first === -1 ? got.length : first;
  const around = (lines: string[]) => lines.slice(Math.max(line - 3, 0), line + 4);
  assert.deepEqual(
    { line: line + 1, text: around(got) },
    { line: line + 1, text: around(want) },
    message,
  );
}
