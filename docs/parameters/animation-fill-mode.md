# Animation Fill Mode

Utilities for setting which styles an animation applies before it starts and after it ends.

## `fill-mode-*`

| Class                           | Properties                                                                                            |
| ------------------------------- | ----------------------------------------------------------------------------------------------------- |
| `fill-mode-none`                | `animation-fill-mode: none;`<br>`--tw-animation-fill-mode: none;`                                     |
| `fill-mode-forwards`            | `animation-fill-mode: forwards;`<br>`--tw-animation-fill-mode: forwards;`                             |
| `fill-mode-backwards`           | `animation-fill-mode: backwards;`<br>`--tw-animation-fill-mode: backwards;`                           |
| `fill-mode-both`                | `animation-fill-mode: both;`<br>`--tw-animation-fill-mode: both;`                                     |
| `fill-mode-initial`             | `animation-fill-mode: initial;`<br>`--tw-animation-fill-mode: initial;`                               |
| `fill-mode-(<custom-property>)` | `animation-fill-mode: var(<custom-property>);`<br>`--tw-animation-fill-mode: var(<custom-property>);` |
| `fill-mode-[<value>]`           | `animation-fill-mode: <value>;`<br>`--tw-animation-fill-mode: <value>;`                               |

## Usage

```html
<!-- Stay hidden after the exit -->
<div class="animate-out fade-out fill-mode-forwards">...</div>

<!-- Stay hidden through the delay -->
<div class="animate-in fade-in fill-mode-both animation-delay-500">...</div>
```

<!-- Links -->

[MDN_Fill_Mode]: https://developer.mozilla.org/en-US/docs/Web/CSS/animation-fill-mode
