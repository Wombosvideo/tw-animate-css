# Animation Timing Function

`ease-*` is Tailwind's own utility. It sets `--tw-ease`, which the tw-animate-css animations (`animate-in`, `animate-out`, accordion, collapsible and the shadow classes) read as their timing function, and Tailwind's `transition-timing-function`. It sets no `animation-timing-function`, so it changes no other animation. `ease-initial` sets only `--tw-ease: initial`, which brings back each animation's default.

## `ease-*`

| Class                      | Styles                                                                                                                   |
| -------------------------- | ------------------------------------------------------------------------------------------------------------------------ |
| `ease-linear`              | `--tw-ease: linear;`<br>`transition-timing-function: linear;`                                                            |
| `ease-in`                  | `--tw-ease: var(--ease-in); /* cubic-bezier(0.4, 0, 1, 1) */`<br>`transition-timing-function: var(--ease-in);`           |
| `ease-out`                 | `--tw-ease: var(--ease-out); /* cubic-bezier(0, 0, 0.2, 1) */`<br>`transition-timing-function: var(--ease-out);`         |
| `ease-in-out`              | `--tw-ease: var(--ease-in-out); /* cubic-bezier(0.4, 0, 0.2, 1) */`<br>`transition-timing-function: var(--ease-in-out);` |
| `ease-initial`             | `--tw-ease: initial;`                                                                                                    |
| `ease-(<custom-property>)` | `--tw-ease: var(<custom-property>);`<br>`transition-timing-function: var(<custom-property>);`                            |
| `ease-[<value>]`           | `--tw-ease: <value>;`<br>`transition-timing-function: <value>;`                                                          |

> [!NOTE]
> This utility is not defined in `tw-animate-css` and is included only for completeness. Check out the [Tailwind CSS documentation][TailwindCSS_Easing] to see the actual implementation.

## Usage

```html
<!-- Start fast and slow down at the end -->
<div class="animate-in slide-in-from-top-8 ease-out">...</div>

<!-- Keep one speed all the way -->
<div class="animate-in spin-in ease-linear">...</div>
```

<!-- Links -->

[TailwindCSS_Easing]: https://tailwindcss.com/docs/transition-timing-function
