# tw-animate-css

> Tailwind CSS v4 animations in pure CSS: enter and exit effects, accordion and collapsible animations, and a drop-in replacement for `tailwindcss-animate`.

[![npm version](https://img.shields.io/npm/v/tw-animate-css?color=red&logo=npm)](https://www.npmjs.com/package/tw-animate-css)
[![npm downloads](https://img.shields.io/npm/dt/tw-animate-css?color=red&logo=npm)](https://www.npmjs.com/package/tw-animate-css)
[![GitHub stars](https://img.shields.io/github/stars/Wombosvideo/tw-animate-css?color=blue)](https://github.com/Wombosvideo/tw-animate-css)
[![MIT license](https://img.shields.io/github/license/Wombosvideo/tw-animate-css)]()

<img src="docs/assets/hero.svg" alt="animate-in fade-in with zoom-in, spin-in, slide-in-from-top and blur-in: four boxes animate in at once" width="600" />

## Table of Contents

- [💫 Features](#-features)
- [🚀 Quick Start](#-quick-start)
  - [Manual Download](#manual-download)
  - [Tailwind CSS Prefix](#tailwind-css-prefix)
- [📖 Examples](#-examples)
- [🎬 Usage](#-usage)
  - [Enter and Exit Animations](#enter-and-exit-animations)
    - [Adding enter animations](#adding-enter-animations)
    - [Adding exit animations](#adding-exit-animations)
    - [Changing the starting or ending opacity](#changing-the-starting-or-ending-opacity)
    - [Changing the starting or ending scale](#changing-the-starting-or-ending-scale)
    - [Changing the starting or ending rotation](#changing-the-starting-or-ending-rotation)
    - [Changing the starting or ending position](#changing-the-starting-or-ending-position)
    - [Changing the starting or ending blur](#changing-the-starting-or-ending-blur)
    - [Animating the box shadow](#animating-the-box-shadow)
  - [Animation Parameters](#animation-parameters)
    - [Changing animation duration](#changing-animation-duration)
    - [Changing animation timing function](#changing-animation-timing-function)
    - [Changing animation delay](#changing-animation-delay)
    - [Changing animation iteration count](#changing-animation-iteration-count)
    - [Changing animation direction](#changing-animation-direction)
    - [Changing animation fill mode](#changing-animation-fill-mode)
    - [Changing animation play state](#changing-animation-play-state)
  - [Ready-to-Use Animations](#ready-to-use-animations)
    - [Animating an accordion](#animating-an-accordion)
    - [Animating a collapsible](#animating-a-collapsible)
    - [Animating a caret](#animating-a-caret)
- [📦 Bundle Size](#-bundle-size)
- [🔁 Migrating From `tailwindcss-animate`](#-migrating-from-tailwindcss-animate)
- [📚 Documentation](#-documentation)
- [🤝 Contributing](#-contributing)
- [🔮 Version 2](#-version-2)
- [❤️ Contributors](#️-contributors)
- [📄 License](#-license)

## 💫 Features

- Enter and exit animations with `animate-in` and `animate-out`, built from fade, zoom, spin, slide, blur and shadow
- Duration, delay, timing function, iteration count, direction, fill mode and play state utilities
- Ready-to-use `animate-accordion-down`, `animate-accordion-up`, `animate-collapsible-down`, `animate-collapsible-up` and `animate-caret-blink`
- Pure CSS on Tailwind CSS v4's [CSS-first architecture][TailwindCSS_Custom_Utilities], without the legacy JavaScript plugin system or defining every keyword yourself
- An animation you don't use adds nothing to your CSS
- A replacement for [`tailwindcss-animate`][Original_Plugin_GitHub], with the same class names and [two differences](#-migrating-from-tailwindcss-animate)
- A prefixed build for a Tailwind CSS prefix

## 🚀 Quick Start

1. Install the package with `npm`:

   ```sh
   npm install -D tw-animate-css
   ```

2. Add the following line to your `app.css` or `globals.css` file, and remove the `@plugin "tailwindcss-animate";` line if it exists:

   ```diff
     @import "tailwindcss";
   + @import "tw-animate-css";
   - @plugin "tailwindcss-animate";
   ```

> [!NOTE]
> The above guide works for esbuild, Vite and probably other bundlers too. If you are using a different bundler, the syntax may differ. [Let me know][Create_Issue] how it works and I'll update the documentation.

### Manual Download

1. Download the [`tw-animate.css`][CSS_File]
   file from GitHub and place it next to your `app.css` or `globals.css` file.
2. Add the following line to your `app.css` or `globals.css` file:

   ```css
   @import "./tw-animate.css";
   ```

### Tailwind CSS Prefix

If you set a [prefix][TailwindCSS_Prefix] on Tailwind CSS, import the prefixed version instead:

```css
@import "tailwindcss" prefix(tw);
@import "tw-animate-css/prefix";
```

Then use the classes with your prefix, for example `tw:animate-in tw:fade-in tw:slide-in-from-top-8`. The default import reads `var(--spacing)`, which Tailwind CSS renames to `var(--tw-spacing)` under a prefix, so slide values in spacing steps only work with the prefixed version.

## 📖 Examples

<!-- prettier-ignore -->
```html
<!-- fade and zoom in -->
<div class="animate-in fade-in zoom-in">...</div>

<!-- slide out to the top left -->
<div class="animate-out slide-out-to-top slide-out-to-left">...</div>

<!-- fade in over 300ms -->
<div class="animate-in fade-in duration-300">...</div>

<!-- fade in after a 150ms delay -->
<div class="animate-in fade-in delay-150">...</div>

<!-- fade in from 0% opacity and slide down from 8 spacing units (2rem) above, over 500ms -->
<div class="animate-in fade-in slide-in-from-top-8 duration-500">...</div>

<!-- data-state="show": fade in and slide down from 8 spacing units above, over 500ms -->
<!-- data-state="hide": fade out to 0% opacity and slide up by 8 spacing units, over 500ms -->
<div
  class="data-[state=show]:animate-in data-[state=hide]:animate-out fade-in slide-in-from-top-8
    fade-out slide-out-to-top-8 duration-500"
  data-state="show"
>
  ...
</div>
```

By default, an element shows again once `animate-out` ends, and shows during the delay before `animate-in` starts. To keep it hidden after an exit, remove it from the layout, or keep it hidden through a delay, see [Start and End State](docs/guides/start-end-state.md).

## 🎬 Usage

> [!TIP]
> Add Tailwind CSS's `motion-safe:` variant, as in `motion-safe:animate-in` or `motion-safe:data-[state=open]:animate-in`, to run an animation only for users who have not asked for reduced motion, or `motion-reduce:animate-none!` to stop one for those who have. Without the `!`, a class such as `data-[state=open]:animate-in` wins on specificity and keeps running.

### Enter and Exit Animations

> [!NOTE]
> For every class and the CSS it writes, see the [enter and exit animations](docs/reference/animation/animate-in-out.md) and [transforms, effects and filters](docs/reference/README.md#transforms) documentation.

#### Adding enter animations

Use the `animate-in` utility to give an element an enter animation, together with one or more of the [`fade-in`](docs/reference/effects/fade.md), [`zoom-in`](docs/reference/transforms/zoom.md), [`spin-in`](docs/reference/transforms/spin.md), [`slide-in-from-*`](docs/reference/transforms/slide.md), [`blur-in`](docs/reference/filters/blur.md) and [`shadow-in`](docs/reference/effects/shadow.md) utilities.

```html
<div class="animate-in fade-in">...</div>
<div class="animate-in zoom-in-95">...</div>
<div class="animate-in fade-in slide-in-from-top-8">...</div>
```

Learn more in the [enter and exit animations](docs/reference/animation/animate-in-out.md) documentation.

#### Adding exit animations

Use the `animate-out` utility to give an element an exit animation, together with one or more of the [`fade-out`](docs/reference/effects/fade.md), [`zoom-out`](docs/reference/transforms/zoom.md), [`spin-out`](docs/reference/transforms/spin.md), [`slide-out-to-*`](docs/reference/transforms/slide.md), [`blur-out`](docs/reference/filters/blur.md) and [`shadow-out`](docs/reference/effects/shadow.md) utilities.

```html
<div class="animate-out fade-out">...</div>
<div class="animate-out zoom-out-95">...</div>
<div class="animate-out fade-out slide-out-to-bottom-8">...</div>
```

<img src="docs/assets/enter-exit.svg" alt="animate-in fade-in zoom-in-95, then animate-out fade-out zoom-out-95: the box fades and zooms in, then out" width="600" />

Learn more in the [enter and exit animations](docs/reference/animation/animate-in-out.md) documentation.

#### Changing the starting or ending opacity

Use the `fade-in-{amount}` and `fade-out-{amount}` utilities to set the opacity an element enters from or exits to.

```html
<div class="animate-in fade-in">...</div>
<div class="animate-in fade-in-50">...</div>
<div class="animate-out fade-out-25">...</div>
```

<img src="docs/assets/fade.svg" alt="animate-in with fade-in, fade-in-25 and fade-in-50: each box fades in from 0, 25% and 50% opacity" width="600" />

Learn more in the [opacity](docs/reference/effects/fade.md) documentation.

#### Changing the starting or ending scale

Use the `zoom-in-{amount}` and `zoom-out-{amount}` utilities to set the scale an element enters from or exits to.

```html
<div class="animate-in zoom-in">...</div>
<div class="animate-in zoom-in-95">...</div>
<div class="animate-out zoom-out-75">...</div>
```

<img src="docs/assets/zoom.svg" alt="animate-in with zoom-in, zoom-in-50 and zoom-in-95: each box grows from 0, 50% and 95% scale" width="600" />

Learn more in the [scale](docs/reference/transforms/zoom.md) documentation.

#### Changing the starting or ending rotation

Use the `spin-in-{amount}` and `spin-out-{amount}` utilities to set the rotation an element enters from or exits to.

```html
<div class="animate-in spin-in">...</div>
<div class="animate-in spin-in-90">...</div>
<div class="animate-out -spin-out-45">...</div>
```

<img src="docs/assets/spin.svg" alt="animate-in with spin-in, spin-in-90 and -spin-in-90: each box turns into place, the last one the other way" width="600" />

Learn more in the [rotate](docs/reference/transforms/spin.md) documentation.

#### Changing the starting or ending position

Use the `slide-in-from-{side}-{amount}` and `slide-out-to-{side}-{amount}` utilities to set where an element enters from or exits to, where `{side}` is `top`, `bottom`, `left`, `right`, `start` or `end`. A `-` prefix negates the amount, such as `-slide-in-from-top-4`.

> [!TIP]
> A slide value that is a multiple of 5 from `0` to `100` is a percentage, so `slide-in-from-top-10` slides by `10%`, and it keeps that meaning until the next major version. Write `slide-in-from-top-1/10` or `slide-in-from-top-[10%]` for a percentage, and otherwise a spacing number such as `slide-in-from-top-0.5`, `slide-in-from-top-px`, or a length such as `slide-in-from-top-[2.5rem]` for 10 spacing steps with the default spacing.

```html
<div class="animate-in slide-in-from-top">...</div>
<div class="animate-in slide-in-from-left-8">...</div>
<div class="animate-out slide-out-to-end-1/2">...</div>
```

<img src="docs/assets/slide.svg" alt="animate-in with slide-in-from-top, slide-in-from-left-8 and slide-in-from-bottom-4: each box slides in from that side" width="600" />

Learn more in the [translate](docs/reference/transforms/slide.md) documentation.

#### Changing the starting or ending blur

Use the `blur-in-{amount}` and `blur-out-{amount}` utilities to set the blur an element enters from or exits to.

```html
<div class="animate-in blur-in">...</div>
<div class="animate-out blur-out-8">...</div>
```

<img src="docs/assets/blur.svg" alt="animate-in with blur-in, blur-in-8 and blur-in-2: each box sharpens from a 20px, 8px and 2px blur" width="600" />

Learn more in the [blur](docs/reference/filters/blur.md) documentation.

#### Animating the box shadow

Use the `shadow-in-{size}` and `shadow-out-{size}` utilities to animate an element's box shadow as it enters or exits.

```html
<div class="data-[state=open]:shadow-in data-[state=closed]:shadow-out shadow-lg">...</div>
```

<img src="docs/assets/shadow.svg" alt="shadow-in, then shadow-out, on a shadow-xl shadow-indigo-500/50 box: the shadow grows in, then fades out" width="600" />

Learn more in the [shadow](docs/reference/effects/shadow.md) documentation.

### Animation Parameters

> [!NOTE]
> For every class and the CSS it writes, see the [animation](docs/reference/README.md#animation) documentation.

#### Changing animation duration

Use the `animation-duration-{amount}` utilities to control an element's [`animation-duration`][MDN_Duration].

```html
<div class="animate-in fade-in animation-duration-300">...</div>
<div class="animate-in fade-in animation-duration-700">...</div>
```

Learn more in the [animation duration](docs/reference/animation/duration.md) documentation.

#### Changing animation timing function

Use the `ease-{keyword}` utilities to set the [timing function][MDN_Ease] the enter, exit, accordion, collapsible and shadow animations read.

```html
<div class="animate-in fade-in ease-linear">...</div>
<div class="animate-in fade-in ease-out">...</div>
<div class="animate-in fade-in ease-in-out">...</div>
```

<img src="docs/assets/ease.svg" alt="animate-in fade-in slide-in-from-left-8 duration-1000 with ease-linear, ease-in, ease-out and ease-in-out: each box slides in at its own pace" width="600" />

Learn more in the [animation timing function](docs/reference/animation/ease.md) documentation.

#### Changing animation delay

Use the `animation-delay-{amount}` utilities to control an element's [`animation-delay`][MDN_Delay].

```html
<div class="animate-in fade-in fill-mode-both animation-delay-150">...</div>
<div class="animate-in fade-in fill-mode-both animation-delay-300">...</div>
<div class="animate-in fade-in fill-mode-both animation-delay-700">...</div>
```

<img src="docs/assets/timing.svg" alt="animate-in fade-in slide-in-from-bottom-4 with animation-duration-300, animation-duration-1000 and animation-delay-500: the boxes enter fast, slow and late" width="600" />

Learn more in the [animation delay](docs/reference/animation/delay.md) documentation.

#### Changing animation iteration count

Use the `repeat-{amount}` utilities to control an element's [`animation-iteration-count`][MDN_Repeat].

```html
<div class="animate-in spin-in repeat-1">...</div>
<div class="animate-in spin-in repeat-3">...</div>
<div class="animate-in spin-in repeat-infinite">...</div>
```

<img src="docs/assets/repeat.svg" alt="animate-in fade-in zoom-in duration-500 with repeat-1, repeat-2 and repeat-3: the boxes grow in once, twice and three times" width="600" />

Learn more in the [animation iteration count](docs/reference/animation/repeat.md) documentation.

#### Changing animation direction

Use the `direction-{keyword}` utilities to control an element's [`animation-direction`][MDN_Direction].

```html
<div class="animate-in zoom-in-95 repeat-infinite direction-alternate">...</div>
<div class="animate-in zoom-in-95 repeat-infinite direction-alternate-reverse">...</div>
```

<img src="docs/assets/direction.svg" alt="animate-in fade-in slide-in-from-left-8 repeat-2 duration-500 with direction-reverse, direction-alternate and direction-alternate-reverse: the boxes slide out twice, in then out, and out then in" width="600" />

Learn more in the [animation direction](docs/reference/animation/direction.md) documentation.

#### Changing animation fill mode

Use the `fill-mode-{keyword}` utilities to control an element's [`animation-fill-mode`][MDN_Fill_Mode].

```html
<div class="animate-out fade-out fill-mode-forwards">...</div>
<div class="animate-in fade-in fill-mode-both animation-delay-500">...</div>
```

Learn more in the [animation fill mode](docs/reference/animation/fill-mode.md) documentation.

#### Changing animation play state

Use the `running` and `paused` utilities to control an element's [`animation-play-state`][MDN_Play_State].

```html
<div class="animate-in spin-in repeat-infinite running">...</div>
<div class="animate-in spin-in repeat-infinite hover:paused">...</div>
```

Learn more in the [animation play state](docs/reference/animation/play-state.md) documentation.

### Ready-to-Use Animations

> [!NOTE]
> For the keyframes and the height each one needs, see the [animations](docs/reference/README.md#animation) documentation.

#### Animating an accordion

Use the `animate-accordion-down` and `animate-accordion-up` utilities to open and close an accordion's content.

```html
<div class="data-[state=open]:animate-accordion-down data-[state=closed]:animate-accordion-up">
  ...
</div>
```

Learn more in the [accordion animations](docs/reference/animation/accordion.md) documentation.

#### Animating a collapsible

Use the `animate-collapsible-down` and `animate-collapsible-up` utilities to open and close a collapsible's content.

```html
<div class="data-[state=open]:animate-collapsible-down data-[state=closed]:animate-collapsible-up">
  ...
</div>
```

<img src="docs/assets/accordion-collapsible.svg" alt="animate-accordion-down and animate-collapsible-down, then animate-accordion-up and animate-collapsible-up: each panel opens, then closes" width="600" />

Learn more in the [collapsible animations](docs/reference/animation/collapsible.md) documentation.

#### Animating a caret

Use the `animate-caret-blink` utility to make a caret or cursor blink.

```html
<span class="animate-caret-blink">|</span>
```

<img src="docs/assets/caret-blink.svg" alt="animate-caret-blink on a caret after npm i tw-animate-css: the caret fades out and back in every 1.25 s" width="600" />

Learn more in the [caret blink animation](docs/reference/animation/caret-blink.md) documentation.

## 📦 Bundle Size

Tailwind CSS only writes the CSS for classes you use, so unused animations add nothing to your bundle. The only fixed cost is about 1.9 KB of `@property` rules and their fallback; see [bundle size](docs/guides/bundle-size.md) for the measurements.

## 🔁 Migrating From `tailwindcss-animate`

Replace the `@plugin "tailwindcss-animate";` line with `@import "tw-animate-css";`, and the same class names keep working. Two cases differ: some `slide-*` steps, and `duration-*` and `ease-*` beside an animation from outside this package.

> [!NOTE]
> For the two differences and how to keep the old behavior, see [migrating from tailwindcss-animate](docs/guides/migrating.md).

## 📚 Documentation

- **[Reference](docs/reference/README.md)**: one page per class family, grouped the way Tailwind CSS groups its docs
  - **[Animation](docs/reference/README.md#animation)**: [enter and exit](docs/reference/animation/animate-in-out.md), [accordion](docs/reference/animation/accordion.md), [collapsible](docs/reference/animation/collapsible.md), [caret blink](docs/reference/animation/caret-blink.md), [delay](docs/reference/animation/delay.md), [direction](docs/reference/animation/direction.md), [duration](docs/reference/animation/duration.md), [ease](docs/reference/animation/ease.md), [fill mode](docs/reference/animation/fill-mode.md), [play state](docs/reference/animation/play-state.md) and [repeat](docs/reference/animation/repeat.md)
  - **[Transforms](docs/reference/README.md#transforms)**: [slide](docs/reference/transforms/slide.md), [spin](docs/reference/transforms/spin.md) and [zoom](docs/reference/transforms/zoom.md)
  - **[Effects](docs/reference/README.md#effects)**: [fade](docs/reference/effects/fade.md) and [shadow](docs/reference/effects/shadow.md)
  - **[Filters](docs/reference/README.md#filters)**: [blur](docs/reference/filters/blur.md)
- **[Guides](docs/guides/README.md)**: [start and end state](docs/guides/start-end-state.md), [migrating from tailwindcss-animate](docs/guides/migrating.md) and [bundle size](docs/guides/bundle-size.md)

## 🤝 Contributing

Contributions are welcome. Please read the [contributing guide](CONTRIBUTING.md) first, and [open an issue][Issues] for a bug or a class that behaves differently.

## 🔮 Version 2

Version 2 is coming soon. One change it brings is what a bare slide number means: `slide-in-from-top-10` will slide by 10 spacing steps instead of 10%. [Migrating](docs/guides/migrating.md) shows how to write slide values that work the same in both.

## ❤️ Contributors

<a href="https://github.com/Wombosvideo/tw-animate-css/graphs/contributors">
  <img src="https://contrib.rocks/image?repo=Wombosvideo/tw-animate-css" alt="Contributors" />
</a>

## 📄 License

MIT License. See [LICENSE](LICENSE) for details.

<!-- Links -->

[Original_Plugin_GitHub]: https://github.com/jamiebuilds/tailwindcss-animate
[TailwindCSS_Custom_Utilities]: https://tailwindcss.com/docs/adding-custom-styles#adding-custom-utilities
[TailwindCSS_Prefix]: https://tailwindcss.com/docs/styling-with-utility-classes#using-the-prefix-option
[MDN_Duration]: https://developer.mozilla.org/en-US/docs/Web/CSS/animation-duration
[MDN_Ease]: https://developer.mozilla.org/en-US/docs/Web/CSS/animation-timing-function
[MDN_Delay]: https://developer.mozilla.org/en-US/docs/Web/CSS/animation-delay
[MDN_Repeat]: https://developer.mozilla.org/en-US/docs/Web/CSS/animation-iteration-count
[MDN_Direction]: https://developer.mozilla.org/en-US/docs/Web/CSS/animation-direction
[MDN_Fill_Mode]: https://developer.mozilla.org/en-US/docs/Web/CSS/animation-fill-mode
[MDN_Play_State]: https://developer.mozilla.org/en-US/docs/Web/CSS/animation-play-state
[Create_Issue]: https://github.com/Wombosvideo/tw-animate-css/issues/new
[Issues]: https://github.com/Wombosvideo/tw-animate-css/issues
[CSS_File]: https://raw.githubusercontent.com/Wombosvideo/tw-animate-css/refs/heads/main/src/tw-animate.css
