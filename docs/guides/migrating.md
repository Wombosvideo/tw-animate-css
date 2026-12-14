# Migrating From `tailwindcss-animate`

> Swap one CSS line, and the classes you already use keep working, apart from the two cases below.

## Swap the Plugin for the Import

Replace the `@plugin "tailwindcss-animate";` line with `@import "tw-animate-css";` in your `app.css` or `globals.css` file:

```diff
  @import "tailwindcss";
+ @import "tw-animate-css";
- @plugin "tailwindcss-animate";
```

The same class names keep working: `animate-in`, `animate-out`, `fade-*`, `zoom-*`, `spin-*`, `slide-*`, `duration-*`, `delay-*`, `ease-*`, `repeat-*`, `direction-*`, `fill-mode-*`, `running` and `paused`.

```html
<!-- the same markup works before and after the swap -->
<div class="animate-in fade-in slide-in-from-top-8 duration-300">...</div>
```

## What Differs

Two things differ:

1. A [`slide-*`](../reference/transforms/slide.md) value of `5`, `10`, `20`, `40`, `60` or `80` moves by that percentage of the element, not by that spacing step. `slide-in-from-top-5` moves by `5%` here and by `1.25rem` in tailwindcss-animate. To keep the old distance, write it as a value: `slide-in-from-top-[1.25rem]`. Version 2 reads a bare number as spacing steps, so to keep a percentage in both versions, write a fraction or a value: `slide-in-from-top-1/10` or `slide-in-from-top-[10%]`.
2. `duration-*` and `ease-*` set only this package's animations, so they no longer change one such as `animate-spin`. For another animation, use [`animation-duration-*`](../reference/animation/duration.md), as in `animate-spin animation-duration-300`, or an arbitrary property, as in `animate-spin [animation-timing-function:var(--ease-in)]`.

`px` and quarter spacing steps work the same: `slide-in-from-top-px` moves by `1px`, and `slide-in-from-top-0.5` by `0.125rem` with the default spacing.

These come from compiling the class list of tailwindcss-animate 1.0.7 on Tailwind CSS v3.4.19, and the same classes against tw-animate-css on Tailwind CSS v4.3.5, and comparing each element's animation in a browser: its name, duration, delay, timing function, iteration count, direction, fill mode, play state, and its opacity and transform at the start of an enter and the end of an exit. Of the 467 classes the v3 theme gives, 419 match and 48 are the slide steps in the first item.

Found a class that behaves differently? [Open an issue](https://github.com/Wombosvideo/tw-animate-css/issues).

Previous: [Start and End State](./start-end-state.md) · Next: [Bundle Size](./bundle-size.md) · [Guides](./README.md)
