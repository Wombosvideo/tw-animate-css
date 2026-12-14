# tw-animate-css

[![npm version](https://img.shields.io/npm/v/tw-animate-css?color=red&logo=npm)](https://www.npmjs.com/package/tw-animate-css)
[![npm downloads](https://img.shields.io/npm/dt/tw-animate-css?color=red&logo=npm)](https://www.npmjs.com/package/tw-animate-css)
[![MIT license](https://img.shields.io/github/license/Wombosvideo/tw-animate-css)]()
[![GitHub stars](https://img.shields.io/github/stars/Wombosvideo/tw-animate-css?color=blue)](https://github.com/Wombosvideo/tw-animate-css)

A collection of Tailwind CSS v4.0 utilities for creating beautiful animations. Includes ready-to-use animations `animate-accordion-down`, `animate-accordion-up`, `animate-collapsible-down`, `animate-collapsible-up` and `animate-caret-blink`, as well as a set of utilities for creating your own animations.

---

This package is a replacement for [`tailwindcss-animate`][Original_Plugin_GitHub]. It embraces the new [CSS-first architecture][TailwindCSS_Custom_Utilities], providing a pure CSS solution for adding animation capabilities to your Tailwind CSS project without relying on the legacy JavaScript plugin system or having to define all keywords from scratch.

> [!WARNING]
> The upcoming release v2.0.0 will include breaking changes. A migration script and a guide will be provided to help you transition smoothly.

## Table of Contents

- [Getting Started](#getting-started)
  - [NPM](#npm)
  - [Manual Download](#manual-download)
  - [Tailwind CSS Prefix](#tailwind-css-prefix)
- [Usage](#usage)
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
- [What Ends Up in Your CSS](#what-ends-up-in-your-css)
- [Examples](#examples)
- [Notes on Compatibility](#notes-on-compatibility)

## Getting Started

### NPM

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

3. Start using the animations!

   ```html
   <!-- Add an animated fade and zoom entrance -->
   <div class="animate-in fade-in zoom-in">...</div>

   <!-- Add an animated slide to top-left exit -->
   <div class="animate-out slide-out-to-top slide-out-to-left">...</div>

   <!-- Control animation duration -->
   <div class="... duration-300">...</div>

   <!-- Control animation delay -->
   <div class="... delay-150">...</div>

   <!-- And so much more! -->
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

3. Start using the animations!

   ```html
   <!-- Add an animated fade and zoom entrance -->
   <div class="animate-in fade-in zoom-in">...</div>

   <!-- Add an animated slide to top-left exit -->
   <div class="animate-out slide-out-to-top slide-out-to-left">...</div>

   <!-- Control animation duration -->
   <div class="... duration-300">...</div>

   <!-- Control animation delay -->
   <div class="... delay-150">...</div>

   <!-- And so much more! -->
   ```

### Tailwind CSS Prefix

If you set a [prefix][TailwindCSS_Prefix] on Tailwind CSS, import the prefixed version instead:

```css
@import "tailwindcss" prefix(tw);
@import "tw-animate-css/prefix";
```

Then use the classes with your prefix, for example `tw:animate-in tw:fade-in tw:slide-in-from-top-8`. The default import reads `var(--spacing)`, which Tailwind CSS renames to `var(--tw-spacing)` under a prefix, so slide values in spacing steps only work with the prefixed version.

## Usage

### Enter and Exit Animations

#### Adding enter animations

Use the `animate-in` utility to give an element an enter animation, together with one or more of the [`fade-in`][Docs_Fade], [`zoom-in`][Docs_Zoom], [`spin-in`][Docs_Spin], [`slide-in-from-*`][Docs_Slide], [`blur-in`][Docs_Blur] and [`shadow-in`][Docs_Shadow] utilities.

```html
<div class="animate-in fade-in">...</div>
<div class="animate-in zoom-in-95">...</div>
<div class="animate-in fade-in slide-in-from-top-8">...</div>
```

Learn more in the [enter and exit animations][Docs_IO] documentation.

#### Adding exit animations

Use the `animate-out` utility to give an element an exit animation, together with one or more of the [`fade-out`][Docs_Fade], [`zoom-out`][Docs_Zoom], [`spin-out`][Docs_Spin], [`slide-out-to-*`][Docs_Slide], [`blur-out`][Docs_Blur] and [`shadow-out`][Docs_Shadow] utilities.

```html
<div class="animate-out fade-out">...</div>
<div class="animate-out zoom-out-95">...</div>
<div class="animate-out fade-out slide-out-to-bottom-8">...</div>
```

Learn more in the [enter and exit animations][Docs_IO] documentation.

#### Changing the starting or ending opacity

Use the `fade-in-{amount}` and `fade-out-{amount}` utilities to set the opacity an element enters from or exits to.

```html
<div class="animate-in fade-in">...</div>
<div class="animate-in fade-in-50">...</div>
<div class="animate-out fade-out-25">...</div>
```

Learn more in the [opacity][Docs_Fade] documentation.

#### Changing the starting or ending scale

Use the `zoom-in-{amount}` and `zoom-out-{amount}` utilities to set the scale an element enters from or exits to.

```html
<div class="animate-in zoom-in">...</div>
<div class="animate-in zoom-in-95">...</div>
<div class="animate-out zoom-out-75">...</div>
```

Learn more in the [scale][Docs_Zoom] documentation.

#### Changing the starting or ending rotation

Use the `spin-in-{amount}` and `spin-out-{amount}` utilities to set the rotation an element enters from or exits to.

```html
<div class="animate-in spin-in">...</div>
<div class="animate-in spin-in-90">...</div>
<div class="animate-out -spin-out-45">...</div>
```

Learn more in the [rotate][Docs_Spin] documentation.

#### Changing the starting or ending position

Use the `slide-in-from-{side}-{amount}` and `slide-out-to-{side}-{amount}` utilities to set where an element enters from or exits to, where `{side}` is `top`, `bottom`, `left`, `right`, `start` or `end`.

```html
<div class="animate-in slide-in-from-top">...</div>
<div class="animate-in slide-in-from-left-8">...</div>
<div class="animate-out slide-out-to-end-1/2">...</div>
```

Learn more in the [translate][Docs_Slide] documentation.

#### Changing the starting or ending blur

Use the `blur-in-{amount}` and `blur-out-{amount}` utilities to set the blur an element enters from or exits to.

```html
<div class="animate-in blur-in">...</div>
<div class="animate-out blur-out-8">...</div>
```

Learn more in the [blur][Docs_Blur] documentation.

#### Animating the box shadow

Use the `shadow-in-{size}` and `shadow-out-{size}` utilities to animate an element's box shadow as it enters or exits.

```html
<div class="data-[state=open]:shadow-in data-[state=closed]:shadow-out shadow-lg">...</div>
```

Learn more in the [shadow][Docs_Shadow] documentation.

### Animation Parameters

#### Changing animation duration

Use the `animation-duration-{amount}` utilities to control an element's [`animation-duration`][MDN_Duration].

```html
<div class="animate-in fade-in animation-duration-300">...</div>
<div class="animate-in fade-in animation-duration-700">...</div>
```

Learn more in the [animation duration][Docs_Duration] documentation.

#### Changing animation timing function

Use the `ease-{keyword}` utilities to set the [timing function][MDN_Ease] the enter, exit, accordion, collapsible and shadow animations read.

```html
<div class="animate-in fade-in ease-linear">...</div>
<div class="animate-in fade-in ease-out">...</div>
<div class="animate-in fade-in ease-in-out">...</div>
```

Learn more in the [animation timing function][Docs_Ease] documentation.

#### Changing animation delay

Use the `animation-delay-{amount}` utilities to control an element's [`animation-delay`][MDN_Delay].

```html
<div class="animate-in fade-in fill-mode-both animation-delay-150">...</div>
<div class="animate-in fade-in fill-mode-both animation-delay-300">...</div>
<div class="animate-in fade-in fill-mode-both animation-delay-700">...</div>
```

Learn more in the [animation delay][Docs_Delay] documentation.

#### Changing animation iteration count

Use the `repeat-{amount}` utilities to control an element's [`animation-iteration-count`][MDN_Repeat].

```html
<div class="animate-in spin-in repeat-1">...</div>
<div class="animate-in spin-in repeat-3">...</div>
<div class="animate-in spin-in repeat-infinite">...</div>
```

Learn more in the [animation iteration count][Docs_Repeat] documentation.

#### Changing animation direction

Use the `direction-{keyword}` utilities to control an element's [`animation-direction`][MDN_Direction].

```html
<div class="animate-in zoom-in-95 repeat-infinite direction-alternate">...</div>
<div class="animate-in zoom-in-95 repeat-infinite direction-alternate-reverse">...</div>
```

Learn more in the [animation direction][Docs_Direction] documentation.

#### Changing animation fill mode

Use the `fill-mode-{keyword}` utilities to control an element's [`animation-fill-mode`][MDN_Fill_Mode].

```html
<div class="animate-out fade-out fill-mode-forwards">...</div>
<div class="animate-in fade-in fill-mode-both animation-delay-500">...</div>
```

Learn more in the [animation fill mode][Docs_Fill_Mode] documentation.

#### Changing animation play state

Use the `running` and `paused` utilities to control an element's [`animation-play-state`][MDN_Play_State].

```html
<div class="animate-in spin-in repeat-infinite running">...</div>
<div class="animate-in spin-in repeat-infinite hover:paused">...</div>
```

Learn more in the [animation play state](./docs/parameters/animation-play-state.md) documentation.

### Ready-to-Use Animations

#### Animating an accordion

Use the `animate-accordion-down` and `animate-accordion-up` utilities to open and close an accordion's content.

```html
<div class="data-[state=open]:animate-accordion-down data-[state=closed]:animate-accordion-up">
  ...
</div>
```

Learn more in the [accordion animations][Docs_Accordion] documentation.

#### Animating a collapsible

Use the `animate-collapsible-down` and `animate-collapsible-up` utilities to open and close a collapsible's content.

```html
<div class="data-[state=open]:animate-collapsible-down data-[state=closed]:animate-collapsible-up">
  ...
</div>
```

Learn more in the [collapsible animations][Docs_Collapsible] documentation.

#### Animating a caret

Use the `animate-caret-blink` utility to make a caret or cursor blink.

```html
<span class="animate-caret-blink">|</span>
```

Learn more in the [caret blink animation][Docs_Caret] documentation.

An animation you don't use writes none of its own CSS. A small fixed part of the package is written on every page, see [What Ends Up in Your CSS](#what-ends-up-in-your-css).

## What Ends Up in Your CSS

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

Adding `animation-delay-*`, `shadow-in-*` and `shadow-out-*` changed no byte of the compiled CSS of a page that uses none of them, with the default or the prefixed import, minified or not.

## Examples

**Basic usage:**

```html
<div class="animate-in fade-in slide-in-from-top-8 duration-500">
  Fade in from 0% opacity,<br />
  slide from top by 8 spacing units (2rem),<br />
  with a 500ms duration.
</div>
```

**Advanced usage:**

<!-- prettier-ignore -->
```html
<div
  class="data-[state=show]:animate-in data-[state=hide]:animate-out fade-in slide-in-from-top-8
    fade-out slide-out-to-top-8 duration-500"
  data-state="show"
>
  <p>
    If the element has the <code>data-state="show"</code> attribute,<br />
    fade in from 0% opacity,<br />
    slide from top by 8 spacing units (2rem),<br />
    with a 500ms duration.
  </p>
  <p>
    If the element has the <code>data-state="hide"</code> attribute,<br />
    fade out to 0% opacity,<br />
    slide to top by 8 spacing units (2rem),<br />
    with a 500ms duration.
  </p>
</div>
```

By default, an element shows again once `animate-out` ends, and shows during the delay before `animate-in` starts. To keep it hidden after an exit, remove it from the layout, or keep it hidden through a delay, see [Start and End State][Docs_Start_End_State].

## Notes on Compatibility

> [!NOTE]
> I use only a small portion of the original plugin, so it might not be a 100% compatible drop-in replacement. If you notice any inconsistencies, feel free to contribute to this repository by opening a pull-request.

<!-- Links -->

[Original_Plugin_GitHub]: https://github.com/jamiebuilds/tailwindcss-animate
[Original_Plugin_Docs]: https://github.com/jamiebuilds/tailwindcss-animate/blob/main/README.md
[TailwindCSS_Custom_Utilities]: https://tailwindcss.com/docs/adding-custom-styles#adding-custom-utilities
[TailwindCSS_Delay]: https://tailwindcss.com/docs/transition-delay
[TailwindCSS_Prefix]: https://tailwindcss.com/docs/styling-with-utility-classes#using-the-prefix-option
[Docs_IO]: ./docs/animations/in-out.md
[Docs_Duration]: ./docs/parameters/animation-duration.md
[Docs_Ease]: ./docs/parameters/animation-timing-function.md
[Docs_Delay]: ./docs/parameters/animation-delay.md
[Docs_Repeat]: ./docs/parameters/animation-iteration-count.md
[Docs_Direction]: ./docs/parameters/animation-direction.md
[Docs_Fill_Mode]: ./docs/parameters/animation-fill-mode.md
[Docs_Blur]: ./docs/transforms/blur.md
[Docs_Fade]: ./docs/transforms/opacity.md
[Docs_Zoom]: ./docs/transforms/scale.md
[Docs_Spin]: ./docs/transforms/rotate.md
[Docs_Slide]: ./docs/transforms/translate.md
[Docs_Shadow]: ./docs/transforms/shadow.md
[Docs_Accordion]: ./docs/animations/accordion.md
[Docs_Collapsible]: ./docs/animations/collapsible.md
[Docs_Caret]: ./docs/animations/caret-blink.md
[Docs_Start_End_State]: ./docs/animations/start-end-state.md
[MDN_Duration]: https://developer.mozilla.org/en-US/docs/Web/CSS/animation-duration
[MDN_Ease]: https://developer.mozilla.org/en-US/docs/Web/CSS/animation-timing-function
[MDN_Delay]: https://developer.mozilla.org/en-US/docs/Web/CSS/animation-delay
[MDN_Repeat]: https://developer.mozilla.org/en-US/docs/Web/CSS/animation-iteration-count
[MDN_Direction]: https://developer.mozilla.org/en-US/docs/Web/CSS/animation-direction
[MDN_Fill_Mode]: https://developer.mozilla.org/en-US/docs/Web/CSS/animation-fill-mode
[MDN_Play_State]: https://developer.mozilla.org/en-US/docs/Web/CSS/animation-play-state
[Create_Issue]: https://github.com/Wombosvideo/tw-animate-css/issues/new
[CSS_File]: https://raw.githubusercontent.com/Wombosvideo/tw-animate-css/refs/heads/main/src/tw-animate.css
