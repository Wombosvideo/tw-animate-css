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
 * In a browser without `:dir()`, the `@supports not selector(:dir(ltr))` rules read the `dir` attributes around it (Wombosvideo/tw-animate-css#67):
 * they resolve up to two direction switches, and an element inside three or more gets no offset rather than the wrong one.
 */
describe(`Tailwind CSS ${version}: start and end slides follow the nearest direction`, async () => {
  const system = await designSystem();
  const startEnd = slides
    .filter((name) => /-(start|end)-\*$/.test(name))
    .map((name) => name.slice(0, -1) + "4");

  /** The `dir` of each node from `<html>` down to the element, `undefined` for a node with none. */
  type Chain = (string | undefined)[];

  /** Each rule of a class's CSS in source order: its direction selector and whether it sits in the `@supports not` branch. */
  const rules = (css: string) => {
    const found: { selector: string; fallback: boolean }[] = [];
    const path: string[] = [];
    let text = "";
    for (const char of css) {
      if (char === "{") {
        path.push(text.trim());
        const selector = /(?::where\((.*)\)|(:dir\((?:ltr|rtl)\)))$/.exec(text.trim());
        if (selector) {
          const fallback = path.some((p) => p.startsWith("@supports not"));
          found.push({ selector: selector[1] ?? selector[2], fallback });
        }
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

  /** Splits at a separator outside parentheses and brackets. */
  const split = (text: string, separator: RegExp) => {
    const parts: string[] = [];
    let depth = 0;
    let start = 0;
    for (let i = 0; i < text.length; i++) {
      if ("([".includes(text[i])) depth++;
      else if (")]".includes(text[i])) depth--;
      else if (depth === 0 && separator.test(text[i])) {
        parts.push(text.slice(start, i));
        start = i + 1;
      }
    }
    return [...parts, text.slice(start)].map((part) => part.trim()).filter(Boolean);
  };

  /** Whether a selector list matches the last node of the chain, reading only the forms the direction rules use. */
  const matchesList = (list: string, chain: Chain, dirSupported: boolean): boolean =>
    split(list, /,/).some((complex) => matchesComplex(split(complex, /\s/), chain, dirSupported));

  const matchesComplex = (compounds: string[], chain: Chain, dirSupported: boolean): boolean => {
    const last = compounds.at(-1)!;
    if (!matchesCompound(last, chain, dirSupported)) return false;
    if (compounds.length === 1) return true;
    // A descendant combinator: the rest matches some ancestor
    return chain
      .slice(0, -1)
      .some((_, i) => matchesComplex(compounds.slice(0, -1), chain.slice(0, i + 1), dirSupported));
  };

  const matchesCompound = (compound: string, chain: Chain, dirSupported: boolean) => {
    // Tailwind 4.3 drops the `*` in front of `:not()`, which matches the same elements
    const match = /^(\*|\[dir="(ltr|rtl)"\]|:dir\((ltr|rtl)\))?(?::not\((.*)\))?$/.exec(compound);
    if (!match || !compound) throw new Error(`Unknown direction selector ${compound}`);
    const [, , attribute, dir, not] = match;
    const nearest = chain.findLast((value) => value !== undefined);
    const self = attribute
      ? chain.at(-1) === attribute
      : dir
        ? dirSupported && nearest === dir
        : true;
    return self && !(not && matchesList(not, chain, dirSupported));
  };

  /** The direction whose rule wins, the last one that matches, or `undefined` when none does. */
  const winner = (css: string, chain: Chain, dirSupported: boolean) =>
    rules(css)
      .filter(({ fallback }) => !fallback || !dirSupported)
      .filter(({ selector }) => matchesList(selector, chain, dirSupported))
      .at(-1)
      ?.selector.match(/ltr|rtl/)?.[0];

  // Each chain starts at `<html dir="...">`, then `<body>`
  const rows: [string, boolean, Chain, string | undefined][] = [
    ["a whole RTL page, with :dir()", true, ["rtl", undefined, undefined], "rtl"],
    ["an LTR block on an RTL page, with :dir()", true, ["rtl", undefined, "ltr", undefined], "ltr"],
    ["a whole RTL page, without :dir()", false, ["rtl", undefined, undefined], "rtl"],
    [
      "an LTR block on an RTL page, without :dir()",
      false,
      ["rtl", undefined, "ltr", undefined],
      "ltr",
    ],
    [
      "an RTL block in an LTR block on an RTL page, without :dir()",
      false,
      ["rtl", undefined, "ltr", "rtl", undefined],
      "rtl",
    ],
    ["an LTR element on an RTL page, without :dir()", false, ["rtl", undefined, "ltr"], "ltr"],
    [
      "an RTL element in an LTR block, without :dir()",
      false,
      ["rtl", undefined, "ltr", "rtl"],
      "rtl",
    ],
    ["a whole LTR page, without :dir()", false, ["ltr", undefined, undefined], "ltr"],
    [
      "an LTR block in an RTL block on an LTR page, without :dir()",
      false,
      ["ltr", undefined, "rtl", "ltr", undefined],
      "ltr",
    ],
    [
      "three direction switches, without :dir()",
      false,
      ["rtl", undefined, "ltr", "rtl", "ltr", undefined],
      undefined,
    ],
  ];

  for (const [name, dirSupported, chain, expected] of rows) {
    test(`${startEnd.length} start and end slides read ${expected ?? "no direction"} in ${name}`, () => {
      const css = system.candidatesToCss(startEnd);
      for (const [i, className] of startEnd.entries()) {
        assert.equal(winner(css[i]!, chain, dirSupported), expected, className);
      }
    });
  }
});
