/**
 * Pins what every slide utility compiles to today, for each kind of value, so a change shows up in the snapshot.
 * A bare number that is a multiple of 5 from 0 to 100 reads as a percentage and any other as spacing (Wombosvideo/tw-animate-css#49).
 */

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

  for (const { name, system, prefix } of builds) {
    test(`${slides.length} slide utilities, ${values.length} values, ${prefix ? "prefix" : "default"} build`, () => {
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
