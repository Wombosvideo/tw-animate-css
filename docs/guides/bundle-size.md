# Bundle Size

> This page measures what tw-animate-css 1.5.0 adds to the CSS your page ships, with Tailwind CSS v4.3.5.

Tailwind CSS v4 writes a utility's CSS only when its class appears in the files it scans. Every `@utility` in tw-animate-css, `animation-delay-*`, `shadow-in-*` and `shadow-out-*` included, compiles to nothing until a class uses it, and an `@keyframes` rule is written only when a class that runs it is used.

The 17 `@property` rules that stop the `--tw-animation-*`, `--tw-enter-*` and `--tw-exit-*` variables from inheriting (every one but `--tw-enter-shadow` and `--tw-exit-shadow`, which have none) come in three groups: animation (5 rules), enter (6) and exit (6). The `@property` groups are only included when a class that sets one of their variables is used, each with the fallback block Tailwind CSS adds to set its initial values in browsers without `@property`. A page with none of the package's classes gets no CSS from it, on Tailwind CSS v4.0.17, v4.1.18, v4.2.4 and v4.3.5.

The package's own file grows with each utility, but Tailwind CSS reads it at build time, and only the compiled CSS reaches the browser.

Measured with Tailwind CSS v4.3.5, the default import, its `optimize()` minifier and gzip level 9:

| What the page uses                                                                | Minified CSS added                                                        |
| --------------------------------------------------------------------------------- | ------------------------------------------------------------------------- |
| None of the package's classes                                                     | 0 B                                                                       |
| `animate-in fade-in`                                                              | 1,363 B (411 B gzip): their rules, `@keyframes enter` and the enter group |
| `delay-150`, the first class that sets an animation variable, beside `animate-in` | 789 B (207 B gzip): its rule and the animation group                      |
| `fade-in`, the first enter class, beside `animate-in`                             | 823 B (236 B gzip): its rule and the enter group                          |
| `fade-out`, the first exit class, beside `animate-in`                             | 811 B (239 B gzip): its rule and the exit group                           |
| `animation-delay-500`, beside `animate-in fade-in`                                | 596 B (81 B gzip): its rule and the animation group                       |
| `animation-delay-500`, beside `animation-duration-300`                            | 66 B: its rule only, since the animation group is already there           |
| `shadow-in`, beside `animate-in`                                                  | 555 B: its rule and `@keyframes enter-shadow`                             |
| `shadow-in`, beside animation classes other than `animate-in`                     | 847 B: its rule, `@keyframes enter` and `@keyframes enter-shadow`         |
| `shadow-out`, beside `animate-out`                                                | 551 B: its rule and `@keyframes exit-shadow`                              |
| `shadow-out`, beside animation classes other than `animate-out`                   | 834 B: its rule, `@keyframes exit` and `@keyframes exit-shadow`           |

```html
<!-- animation-delay-500 adds 66 B to the CSS this markup compiles to -->
<div class="animate-in fade-in animation-duration-300 animation-delay-500">...</div>
```

## Compared With 1.4

Up to 1.4, all 17 `@property` rules and their fallback block were written on every page. The same pages, minified and gzipped, with what the package adds over the page without it:

| Page                            | 1.4 minified      | 1.5 minified      | 1.4 gzip     | 1.5 gzip     |
| ------------------------------- | ----------------- | ----------------- | ------------ | ------------ |
| No classes from the package     | 6,090 (+1,925 B)  | 4,165 (+0 B)      | 1,783 (+379) | 1,404 (+0)   |
| `animate-in fade-in`            | 6,660 (+2,495 B)  | 5,528 (+1,363 B)  | 1,937 (+533) | 1,815 (+411) |
| shadcn/ui registry, 491 classes | 36,123 (+8,553 B) | 35,593 (+8,023 B) | 6,598 (+973) | 6,538 (+913) |

Adding `animation-delay-*`, `shadow-in-*` and `shadow-out-*` changed no byte of the compiled CSS of a page that uses none of them, with the default or the prefixed import, minified or not.

Previous: [Migrating From `tailwindcss-animate`](./migrating.md) · [Guides](./README.md)
