# Bundle Size

> This page measures what tw-animate-css adds to the CSS your page ships, with Tailwind CSS v4.3.5.

Tailwind CSS v4 writes a utility's CSS only when its class appears in the files it scans. Every `@utility` in tw-animate-css, `animation-delay-*`, `shadow-in-*` and `shadow-out-*` included, compiles to nothing until a class uses it, and an `@keyframes` rule is written only when a class that runs it is used.

One part is written whatever classes you use: the 17 `@property` rules that stop the `--tw-animation-*`, `--tw-enter-*` and `--tw-exit-*` variables from inheriting (every one but `--tw-enter-shadow` and `--tw-exit-shadow`, which have none), and the fallback block Tailwind CSS adds to set their initial values in browsers without `@property`. The first row of the table below gives their size.

The package's own file grows with each utility, but Tailwind CSS reads it at build time, and only the compiled CSS reaches the browser.

Measured with Tailwind CSS v4.3.5 and the default import:

| What the page uses                                              | Minified CSS added                                                           |
| --------------------------------------------------------------- | ---------------------------------------------------------------------------- |
| None of the package's classes                                   | 1,925 B (2,368 B unminified): the `@property` rules and their fallback block |
| `animation-delay-500`, beside other animation classes           | 66 B: its rule only                                                          |
| `shadow-in`, beside `animate-in`                                | 555 B: its rule and `@keyframes enter-shadow`                                |
| `shadow-in`, beside animation classes other than `animate-in`   | 847 B: its rule, `@keyframes enter` and `@keyframes enter-shadow`            |
| `shadow-out`, beside `animate-out`                              | 551 B: its rule and `@keyframes exit-shadow`                                 |
| `shadow-out`, beside animation classes other than `animate-out` | 834 B: its rule, `@keyframes exit` and `@keyframes exit-shadow`              |

```html
<!-- animation-delay-500 adds 66 B to the CSS this markup compiles to -->
<div class="animate-in fade-in animation-delay-500">...</div>
```

Adding `animation-delay-*`, `shadow-in-*` and `shadow-out-*` changed no byte of the compiled CSS of a page that uses none of them, with the default or the prefixed import, minified or not.

## Related Pages

- Previous: [Migrating From `tailwindcss-animate`](./migrating.md)
- Guides: [Guides](./README.md)
