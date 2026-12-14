# Animation Delay

Utilities for setting how long an animation waits before it starts.

## `animation-delay-*`

> [!NOTE]
> Until the next major version, `delay-*` also sets `animation-delay`, so do not use it on the same element as `animation-delay-*`: which one wins depends on the values. To set a transition delay that differs from the animation delay, use `animation-delay-*` with an arbitrary `[transition-delay:<value>]`.

| Class                                 | Properties                                                                                    |
| ------------------------------------- | --------------------------------------------------------------------------------------------- |
| `animation-delay-<number>`            | `--tw-animation-delay: calc(<number> * 1ms);`<br>`animation-delay: calc(<number> * 1ms);`     |
| `animation-delay-initial`             | `--tw-animation-delay: initial;`<br>`animation-delay: initial;`                               |
| `animation-delay-(<custom-property>)` | `--tw-animation-delay: var(<custom-property>);`<br>`animation-delay: var(<custom-property>);` |
| `animation-delay-[<value>]`           | `--tw-animation-delay: <value>;`<br>`animation-delay: <value>;`                               |

## `delay-*`

| Class                       | Properties                                                                                                                                   |
| --------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------- |
| `delay-<number>`            | `transition-delay: <number>ms;`<br>`animation-delay: calc(<number> * 1ms);`<br>`--tw-animation-delay: calc(<number> * 1ms);`                 |
| `delay-initial`             | `animation-delay: initial;`<br>`--tw-animation-delay: initial;`                                                                              |
| `delay-(<custom-property>)` | `transition-delay: var(<custom-property>);`<br>`animation-delay: var(<custom-property>);`<br>`--tw-animation-delay: var(<custom-property>);` |
| `delay-[<value>]`           | `transition-delay: <value>;`<br>`animation-delay: <value>;`<br>`--tw-animation-delay: <value>;`                                              |

With a whole number, `delay-*` also sets Tailwind's `transition-delay`; a decimal such as `delay-2.5` sets only the animation delay.

## Usage

```html
<!-- Stagger three entrances, each hidden until it starts -->
<div class="animate-in fade-in fill-mode-both animation-delay-150">...</div>
<div class="animate-in fade-in fill-mode-both animation-delay-300">...</div>
<div class="animate-in fade-in fill-mode-both animation-delay-700">...</div>
```

<!-- Links -->

[MDN_Delay]: https://developer.mozilla.org/en-US/docs/Web/CSS/animation-delay
