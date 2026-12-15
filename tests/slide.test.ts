/**
 * Pins what every slide utility compiles to today, for each kind of value, so a change shows up in the snapshot.
 * A bare number that is a multiple of 5 from 0 to 100 reads as a percentage and any other as spacing (Wombosvideo/tw-animate-css#49).
 */

import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, test } from "node:test";

import {
  declarations,
  designSystem,
  dist,
  distPrefix,
  matchSnapshot,
  root,
  utilities,
  version,
} from "./tailwind.ts";

const themeKeys = [
  ...readFileSync(join(root, "src", "tw-animate.css"), "utf8").matchAll(
    /^ {2}--percentage-(?:translate-)?([\w-]+):/gm,
  ),
].map(([, key]) => key);

const values = [
  ...new Set([
    ...Array.from({ length: 101 }, (_, i) => String(i)),
    ...["1/2", "1/3", "3/4", "1/10"],
    ...["0.5", "2.5"],
    ...["full", "px"],
    ...themeKeys,
    ...["(--x)", "(length:--x)"],
    ...["[10%]", "[12px]"],
  ]),
];

const slides = utilities.filter((name) => /^-?slide-/.test(name));
const classes = slides.flatMap((name) =>
  name.endsWith("-*") ? values.map((value) => name.slice(0, -1) + value) : [name],
);

describe(`Tailwind CSS ${version}: slide values`, async () => {
  const builds = [
    { name: "slide.txt", system: await designSystem(), prefix: "" },
    { name: "slide-prefix.txt", system: await designSystem(distPrefix, "tw"), prefix: "tw:" },
  ];

  test("bare multiple-of-5 slide values read as percent (#49, changes in v2)", () => {
    const [five, seven] = builds[0].system.candidatesToCss([
      "slide-in-from-top-5",
      "slide-in-from-top-7",
    ]);
    assert.deepEqual(declarations(five!), { "--tw-enter-translate-y": "calc(.05 * -100%)" });
    assert.deepEqual(declarations(seven!), {
      "--tw-enter-translate-y": "calc(7 * var(--spacing) * -1)",
    });
  });

  for (const { name, system, prefix } of builds) {
    test(`${slides.length} slide utilities x ${values.length} values as in v1 (#49 changes bare values in v2), ${prefix ? "prefix" : "default"} build`, () => {
      const css = system.candidatesToCss(classes.map((className) => prefix + className));
      const lines = classes.map((className, i) => {
        const found = css[i] && Object.entries(declarations(css[i]));
        const rule = found ? found.map(([key, value]) => `${key}: ${value}`).join("; ") : "no rule";
        return `${prefix}${className}  ${rule}`;
      });
      matchSnapshot(name, `${lines.join("\n")}\n`);
    });
  }
});

/**
 * A start or end slide follows the element's own direction, the nearest `dir` around it, as `:dir()` reads it.
 * A descendant part such as `[dir="rtl"] *` also matches inside an LTR block on an RTL page, and wins by source order.
 */
describe(`Tailwind CSS ${version}: start and end slides follow the nearest direction`, async () => {
  const system = await designSystem();
  const startEnd = slides
    .filter((name) => /-(start|end)(-\*)?$/.test(name))
    .map((name) => (name.endsWith("-*") ? name.slice(0, -1) + "4" : name));

  test("the built files hold no descendant direction part", () => {
    for (const file of [dist, distPrefix]) {
      const parts = readFileSync(file, "utf8").match(/\[dir="(?:ltr|rtl)"\]\s*\*/g);
      assert.deepEqual(parts, null, file);
    }
  });

  // An element with no `dir` of its own, in `<div dir="ltr">` on `<html dir="rtl">`
  const matches = (part: string) => {
    const dir = /^:dir\((ltr|rtl)\)$/.exec(part);
    if (dir) return dir[1] === "ltr";
    if (/^\[dir="(?:ltr|rtl)"\]$/.test(part)) return false;
    if (/^\[dir="(?:ltr|rtl)"\]\s*\*$/.test(part)) return true;
    throw new Error(`Unknown direction part ${part}`);
  };

  test(`${startEnd.length} start and end slides read ltr in an LTR block on an RTL page`, () => {
    const css = system.candidatesToCss(startEnd);
    for (const [i, className] of startEnd.entries()) {
      const rules = [...css[i]!.matchAll(/(:where\((.*)\)|:dir\((?:ltr|rtl)\))\s*\{/g)];
      assert.equal(rules.length, 2, className);
      const winner = rules
        .filter(([, selector, list]) => (list ?? selector).split(/,\s*/).some(matches))
        .at(-1);
      assert.match(winner?.[1] ?? "", /:dir\(ltr\)/, className);
    }
  });
});
