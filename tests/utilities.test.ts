import assert from "node:assert/strict";
import { describe, test } from "node:test";

import {
  animations,
  declarations,
  designSystem,
  distPrefix,
  owner,
  utilities,
  version,
} from "./tailwind.ts";

/** The timing every animation shares, as the built file writes it. */
const timing = (duration: string, ease: string) =>
  `var(--tw-animation-duration,var(--tw-duration,${duration})) var(--tw-ease,${ease}) var(--tw-animation-delay,0s) var(--tw-animation-iteration-count,1) var(--tw-animation-direction,normal) var(--tw-animation-fill-mode,none)`;

/** Each class and the declarations that win in its CSS. A `tw:` class is built from the prefix file. */
// prettier-ignore
const rows: [string, Record<string, string>][] = [
  // Animation properties
  ["animation-duration-300", { "--tw-animation-duration": "calc(300 * 1ms)", "animation-duration": "calc(300 * 1ms)" }],
  ["animation-duration-[2s]", { "--tw-animation-duration": "2s", "animation-duration": "2s" }],
  ["animation-duration-initial", { "--tw-animation-duration": "initial", "animation-duration": "initial" }],
  ["animation-delay-150", { "--tw-animation-delay": ".15s", "animation-delay": ".15s" }],
  ["animation-delay-[250ms]", { "--tw-animation-delay": "250ms", "animation-delay": "250ms" }],
  ["delay-300", { "transition-delay": "300ms", "--tw-animation-delay": ".3s", "animation-delay": ".3s" }],
  ["repeat-infinite", { "--tw-animation-iteration-count": "infinite", "animation-iteration-count": "infinite" }],
  ["repeat-2", { "--tw-animation-iteration-count": "2", "animation-iteration-count": "2" }],
  ["direction-alternate-reverse", { "--tw-animation-direction": "alternate-reverse", "animation-direction": "alternate-reverse" }],
  ["fill-mode-forwards", { "--tw-animation-fill-mode": "forwards", "animation-fill-mode": "forwards" }],
  ["running", { "animation-play-state": "running" }],
  ["paused", { "animation-play-state": "paused" }],
  ["play-state-initial", { "animation-play-state": "initial" }],

  // Animations from the theme
  ["animate-in", { animation: `enter ${timing(".15s", "ease")}` }],
  ["animate-out", { animation: `exit ${timing(".15s", "ease")}` }],
  ["animate-accordion-down", { animation: `accordion-down ${timing(".2s", "ease-out")}` }],
  ["animate-accordion-up", { animation: `accordion-up ${timing(".2s", "ease-out")}` }],
  ["animate-collapsible-down", { animation: `collapsible-down ${timing(".2s", "ease-out")}` }],
  ["animate-collapsible-up", { animation: `collapsible-up ${timing(".2s", "ease-out")}` }],
  ["animate-caret-blink", { animation: "caret-blink 1.25s ease-out infinite" }],

  // Blur
  ["blur-in", { "--tw-enter-blur": "20px" }],
  ["blur-in-md", { "--tw-enter-blur": "var(--blur-md)" }],
  ["blur-out", { "--tw-exit-blur": "20px" }],
  ["blur-out-4", { "--tw-exit-blur": "calc(4 * 1px)" }],

  // Shadow
  ["shadow-in", { "--tw-enter-shadow": "0 0 #0000", animation: `enter ${timing(".15s", "ease")}, enter-shadow ${timing(".15s", "ease")}` }],
  ["shadow-in-lg", { "--tw-enter-shadow": "var(--shadow-lg)", animation: `enter ${timing(".15s", "ease")}, enter-shadow ${timing(".15s", "ease")}` }],
  ["shadow-out", { "--tw-exit-shadow": "0 0 #0000", animation: `exit ${timing(".15s", "ease")}, exit-shadow ${timing(".15s", "ease")}` }],
  ["shadow-out-md", { "--tw-exit-shadow": "var(--shadow-md)", animation: `exit ${timing(".15s", "ease")}, exit-shadow ${timing(".15s", "ease")}` }],

  // Fade
  ["fade-in", { "--tw-enter-opacity": "0" }],
  ["fade-in-50", { "--tw-enter-opacity": ".5" }],
  ["fade-in-[.3]", { "--tw-enter-opacity": ".3" }],
  ["fade-out", { "--tw-exit-opacity": "0" }],
  ["fade-out-80", { "--tw-exit-opacity": ".8" }],

  // Zoom
  ["zoom-in", { "--tw-enter-scale": "0" }],
  ["zoom-in-95", { "--tw-enter-scale": ".95" }],
  ["zoom-in-1/2", { "--tw-enter-scale": "calc(1 / 2)" }],
  ["-zoom-in-50", { "--tw-enter-scale": "calc(.5 * -1)" }],
  ["zoom-out", { "--tw-exit-scale": "0" }],
  ["zoom-out-90", { "--tw-exit-scale": ".9" }],
  ["-zoom-out-90", { "--tw-exit-scale": "calc(.9 * -1)" }],

  // Spin
  ["spin-in", { "--tw-enter-rotate": "30deg" }],
  ["spin-in-90", { "--tw-enter-rotate": "calc(90 * 1deg)" }],
  ["-spin-in", { "--tw-enter-rotate": "-30deg" }],
  ["-spin-in-45", { "--tw-enter-rotate": "calc(45 * -1deg)" }],
  ["spin-out", { "--tw-exit-rotate": "30deg" }],
  ["spin-out-180", { "--tw-exit-rotate": "calc(180 * 1deg)" }],
  ["-spin-out", { "--tw-exit-rotate": "-30deg" }],
  ["-spin-out-12", { "--tw-exit-rotate": "calc(12 * -1deg)" }],

  // Slide in, physical sides
  ["slide-in-from-top", { "--tw-enter-translate-y": "-100%" }],
  ["slide-in-from-top-2", { "--tw-enter-translate-y": "calc(2 * var(--spacing) * -1)" }],
  ["slide-in-from-top-full", { "--tw-enter-translate-y": "calc(1 * -100%)" }],
  ["slide-in-from-top-1/2", { "--tw-enter-translate-y": "calc(1 / 2 * -100%)" }],
  ["slide-in-from-top-[8px]", { "--tw-enter-translate-y": "calc(8px * -1)" }],
  ["-slide-in-from-top-2", { "--tw-enter-translate-y": "calc(2 * var(--spacing))" }],
  ["-slide-in-from-top-[8px]", { "--tw-enter-translate-y": "8px" }],
  ["slide-in-from-bottom", { "--tw-enter-translate-y": "100%" }],
  ["slide-in-from-bottom-2", { "--tw-enter-translate-y": "calc(2 * var(--spacing))" }],
  ["-slide-in-from-bottom-2", { "--tw-enter-translate-y": "calc(2 * var(--spacing) * -1)" }],
  ["slide-in-from-left", { "--tw-enter-translate-x": "-100%" }],
  ["slide-in-from-left-4", { "--tw-enter-translate-x": "calc(4 * var(--spacing) * -1)" }],
  ["-slide-in-from-left-4", { "--tw-enter-translate-x": "calc(4 * var(--spacing))" }],
  ["slide-in-from-right", { "--tw-enter-translate-x": "100%" }],
  ["slide-in-from-right-4", { "--tw-enter-translate-x": "calc(4 * var(--spacing))" }],
  ["-slide-in-from-right-4", { "--tw-enter-translate-x": "calc(4 * var(--spacing) * -1)" }],

  // Slide in, logical sides
  ["slide-in-from-start", { "ltr --tw-enter-translate-x": "-100%", "rtl --tw-enter-translate-x": "100%" }],
  ["slide-in-from-start-2", { "ltr --tw-enter-translate-x": "calc(2 * var(--spacing) * -1)", "rtl --tw-enter-translate-x": "calc(2 * var(--spacing))" }],
  ["-slide-in-from-start-2", { "ltr --tw-enter-translate-x": "calc(2 * var(--spacing))", "rtl --tw-enter-translate-x": "calc(2 * var(--spacing) * -1)" }],
  ["slide-in-from-end", { "ltr --tw-enter-translate-x": "100%", "rtl --tw-enter-translate-x": "-100%" }],
  ["slide-in-from-end-2", { "ltr --tw-enter-translate-x": "calc(2 * var(--spacing))", "rtl --tw-enter-translate-x": "calc(2 * var(--spacing) * -1)" }],
  ["-slide-in-from-end-2", { "ltr --tw-enter-translate-x": "calc(2 * var(--spacing) * -1)", "rtl --tw-enter-translate-x": "calc(2 * var(--spacing))" }],

  // Slide out, physical sides
  ["slide-out-to-top", { "--tw-exit-translate-y": "-100%" }],
  ["slide-out-to-top-2", { "--tw-exit-translate-y": "calc(2 * var(--spacing) * -1)" }],
  ["-slide-out-to-top-2", { "--tw-exit-translate-y": "calc(2 * var(--spacing))" }],
  ["slide-out-to-bottom", { "--tw-exit-translate-y": "100%" }],
  ["slide-out-to-bottom-2", { "--tw-exit-translate-y": "calc(2 * var(--spacing))" }],
  ["slide-out-to-bottom-full", { "--tw-exit-translate-y": "calc(1 * 100%)" }],
  ["-slide-out-to-bottom-2", { "--tw-exit-translate-y": "calc(2 * var(--spacing) * -1)" }],
  ["slide-out-to-left", { "--tw-exit-translate-x": "-100%" }],
  ["slide-out-to-left-4", { "--tw-exit-translate-x": "calc(4 * var(--spacing) * -1)" }],
  ["-slide-out-to-left-4", { "--tw-exit-translate-x": "calc(4 * var(--spacing))" }],
  ["slide-out-to-right", { "--tw-exit-translate-x": "100%" }],
  ["slide-out-to-right-4", { "--tw-exit-translate-x": "calc(4 * var(--spacing))" }],
  ["-slide-out-to-right-4", { "--tw-exit-translate-x": "calc(4 * var(--spacing) * -1)" }],

  // Slide out, logical sides
  ["slide-out-to-start", { "ltr --tw-exit-translate-x": "-100%", "rtl --tw-exit-translate-x": "100%" }],
  ["slide-out-to-start-2", { "ltr --tw-exit-translate-x": "calc(2 * var(--spacing) * -1)", "rtl --tw-exit-translate-x": "calc(2 * var(--spacing))" }],
  ["-slide-out-to-start-2", { "ltr --tw-exit-translate-x": "calc(2 * var(--spacing))", "rtl --tw-exit-translate-x": "calc(2 * var(--spacing) * -1)" }],
  ["slide-out-to-end", { "ltr --tw-exit-translate-x": "100%", "rtl --tw-exit-translate-x": "-100%" }],
  ["slide-out-to-end-2", { "ltr --tw-exit-translate-x": "calc(2 * var(--spacing))", "rtl --tw-exit-translate-x": "calc(2 * var(--spacing) * -1)" }],
  ["-slide-out-to-end-2", { "ltr --tw-exit-translate-x": "calc(2 * var(--spacing) * -1)", "rtl --tw-exit-translate-x": "calc(2 * var(--spacing))" }],

  // The prefix build reads spacing through the prefixed variable
  ["tw:animate-in", { animation: `enter ${timing(".15s", "ease")}` }],
  ["tw:fade-in", { "--tw-enter-opacity": "0" }],
  ["tw:zoom-in-95", { "--tw-enter-scale": ".95" }],
  ["tw:slide-in-from-top-2", { "--tw-enter-translate-y": "calc(var(--tw-spacing) * 2 * -1)" }],
  ["tw:-slide-in-from-top-2", { "--tw-enter-translate-y": "calc(var(--tw-spacing) * 2)" }],
  ["tw:slide-out-to-left-4", { "--tw-exit-translate-x": "calc(var(--tw-spacing) * 4 * -1)" }],
  ["tw:-slide-out-to-left-4", { "--tw-exit-translate-x": "calc(var(--tw-spacing) * 4)" }],
  ["tw:slide-in-from-start-2", { "ltr --tw-enter-translate-x": "calc(var(--tw-spacing) * 2 * -1)", "rtl --tw-enter-translate-x": "calc(var(--tw-spacing) * 2)" }],
];

const covered = new Set(rows.map(([className]) => owner(className.replace(/^tw:/, ""))));
const names = [...utilities, ...animations];
const count = names.filter((name) => covered.has(name)).length;

describe(`Tailwind CSS ${version}: utilities`, async () => {
  const plain = await designSystem();
  const prefixed = await designSystem(distPrefix, "tw");

  test(`every @utility and animation has a row (${count} of ${names.length})`, () => {
    assert.deepEqual(
      names.filter((name) => !covered.has(name)),
      [],
    );
  });

  for (const [className, expected] of rows) {
    test(className, () => {
      const [css] = (className.startsWith("tw:") ? prefixed : plain).candidatesToCss([className]);
      assert.ok(css, `${className} compiles to no CSS`);
      assert.deepEqual(declarations(css), expected);
    });
  }
});
