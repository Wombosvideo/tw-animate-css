# Animation Duration

Utilities for setting how long one cycle of an animation takes.

## `animation-duration-*`

| Class                                    | Properties                                                                                          |
| ---------------------------------------- | --------------------------------------------------------------------------------------------------- |
| `animation-duration-<number>`            | `--tw-animation-duration: calc(<number> * 1ms);`<br>`animation-duration: calc(<number> * 1ms);`     |
| `animation-duration-initial`             | `--tw-animation-duration: initial;`<br>`animation-duration: initial;`                               |
| `animation-duration-(<custom-property>)` | `--tw-animation-duration: var(<custom-property>);`<br>`animation-duration: var(<custom-property>);` |
| `animation-duration-[<value>]`           | `--tw-animation-duration: <value>;`<br>`animation-duration: <value>;`                               |

## `duration-*`

> [!CAUTION]
> Using this utility to set `animation-duration` is deprecated and support will be removed in a future version. This is because with the old approach it wasn't possible to set different durations for transitions and animations.

| Class                          | Properties                                                                                 |
| ------------------------------ | ------------------------------------------------------------------------------------------ |
| `duration-<number>`            | `--tw-duration: <number>ms;`<br>`transition-duration: <number>ms;`                         |
| `duration-initial`             | `--tw-duration: initial;`                                                                  |
| `duration-(<custom-property>)` | `--tw-duration: var(<custom-property>);`<br>`transition-duration: var(<custom-property>);` |
| `duration-[<value>]`           | `--tw-duration: <value>;`<br>`transition-duration: <value>;`                               |

> [!NOTE]
> The `duration-*` utility is not defined in `tw-animate-css` and is included only for completeness. It sets `--tw-duration`, which the enter, exit, accordion, collapsible and shadow animations read as their duration, and also Tailwind's own `transition-duration`. With neither set, the duration is 150ms, or 200ms for accordion and collapsible. Use `animation-duration-*` to set the animation's duration alone. `duration-<number>` takes a whole number: `duration-2.5` writes no rule. Check out the [Tailwind CSS documentation][TailwindCSS_Duration] to see the actual implementation.

## Usage

```html
<!-- A quick fade and a slow fade -->
<div class="animate-in fade-in animation-duration-300">...</div>
<div class="animate-in fade-in animation-duration-700">...</div>
```

<!-- Links -->

[TailwindCSS_Duration]: https://tailwindcss.com/docs/transition-duration
