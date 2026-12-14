# Animation Delay

Utilities for setting how long an animation waits before it starts.

## `animation-delay-*`

> [!NOTE]
> Until the next major version, `delay-*` also sets `animation-delay`, so do not use it on the same element as `animation-delay-*`: which one wins depends on the values. To set a transition delay that differs from the animation delay, use `animation-delay-*` with an arbitrary `[transition-delay:<value>]`.

| Class                                 | Styles                                     |
| ------------------------------------- | ------------------------------------------ |
| `animation-delay-<number>`            | `animation-delay: <number>ms;`             |
| `animation-delay-initial`             | `animation-delay: initial;`                |
| `animation-delay-(<custom-property>)` | `animation-delay: var(<custom-property>);` |
| `animation-delay-[<value>]`           | `animation-delay: <value>;`                |

## `delay-*`

| Class                       | Styles                                     |
| --------------------------- | ------------------------------------------ |
| `delay-<number>`            | `animation-delay: <number>ms;`             |
| `delay-initial`             | `animation-delay: initial;`                |
| `delay-(<custom-property>)` | `animation-delay: var(<custom-property>);` |
| `delay-[<value>]`           | `animation-delay: <value>;`                |

## Usage

```html
<!-- Stagger three entrances, each hidden until it starts -->
<div class="animate-in fade-in fill-mode-both animation-delay-150">...</div>
<div class="animate-in fade-in fill-mode-both animation-delay-300">...</div>
<div class="animate-in fade-in fill-mode-both animation-delay-700">...</div>
```

<!-- Links -->

[MDN_Delay]: https://developer.mozilla.org/en-US/docs/Web/CSS/animation-delay
