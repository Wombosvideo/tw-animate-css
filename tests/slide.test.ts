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
 * In a browser without `:dir()`, the `@supports not selector(:dir(ltr))` rules read the `dir` of any ancestor instead (Wombosvideo/tw-animate-css#67).
 */
describe(`Tailwind CSS ${version}: start and end slides follow the nearest direction`, async () => {
  const system = await designSystem();
  const startEnd = slides
    .filter((name) => /-(start|end)-\*$/.test(name))
    .map((name) => name.slice(0, -1) + "4");

  type Element = { dirSupported: boolean; own?: string; ancestors: string[]; nearest: string };

  /** Each rule of a class's CSS in source order: its direction part and whether it sits in the `@supports not` branch. */
  const rules = (css: string) => {
    const found: { part: string; fallback: boolean }[] = [];
    const path: string[] = [];
    let text = "";
    for (const char of css) {
      if (char === "{") {
        path.push(text.trim());
        const part = /(?::where\((.*)\)|(:dir\((?:ltr|rtl)\)))$/.exec(text.trim());
        if (part)
          found.push({
            part: part[1] ?? part[2],
            fallback: path.some((p) => p.startsWith("@supports not")),
          });
        text = "";
      } else if (char === "}") {
        path.pop();
        text = "";
      } else if (char === ";") {
        text = "";
      } else {
        text += char;
      }
    }
    return found;
  };

  const matches = (element: Element, part: string) => {
    const dir = /^:dir\((ltr|rtl)\)$/.exec(part);
    if (dir) return element.dirSupported && element.nearest === dir[1];
    const own = /^\[dir="(ltr|rtl)"\]$/.exec(part);
    if (own) return element.own === own[1];
    const ancestor = /^\[dir="(ltr|rtl)"\] \*$/.exec(part);
    if (ancestor) return element.ancestors.includes(ancestor[1]);
    throw new Error(`Unknown direction part ${part}`);
  };

  /** The direction whose rule wins, the last one that matches. */
  const winner = (css: string, element: Element) =>
    rules(css)
      .filter(({ fallback }) => !fallback || !element.dirSupported)
      .filter(({ part }) => part.split(/,\s*(?![^(]*\))/).some((p) => matches(element, p)))
      .at(-1)
      ?.part.match(/ltr|rtl/)?.[0];

  const rows: [string, Element, string][] = [
    [
      "a whole RTL page, with :dir()",
      { dirSupported: true, ancestors: ["rtl"], nearest: "rtl" },
      "rtl",
    ],
    [
      "a whole RTL page, without :dir()",
      { dirSupported: false, ancestors: ["rtl"], nearest: "rtl" },
      "rtl",
    ],
    [
      "an LTR element on an RTL page, without :dir()",
      { dirSupported: false, own: "ltr", ancestors: ["rtl"], nearest: "ltr" },
      "ltr",
    ],
    [
      "an LTR block on an RTL page, with :dir()",
      { dirSupported: true, ancestors: ["ltr", "rtl"], nearest: "ltr" },
      "ltr",
    ],
  ];

  for (const [name, element, expected] of rows) {
    test(`${startEnd.length} start and end slides read ${expected} in ${name}`, () => {
      const css = system.candidatesToCss(startEnd);
      for (const [i, className] of startEnd.entries()) {
        assert.equal(winner(css[i]!, element), expected, className);
      }
    });
  }
});
