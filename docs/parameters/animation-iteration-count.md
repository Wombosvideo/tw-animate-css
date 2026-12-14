# Animation Iteration Count

Utilities for setting how many times an animation runs.

## `repeat-*`

| Class                        | Properties                                                                                                        |
| ---------------------------- | ----------------------------------------------------------------------------------------------------------------- |
| `repeat-<number>`            | `animation-iteration-count: <number>;`<br>`--tw-animation-iteration-count: <number>;`                             |
| `repeat-infinite`            | `animation-iteration-count: infinite;`<br>`--tw-animation-iteration-count: infinite;`                             |
| `repeat-initial`             | `animation-iteration-count: initial;`<br>`--tw-animation-iteration-count: initial;`                               |
| `repeat-(<custom-property>)` | `animation-iteration-count: var(<custom-property>);`<br>`--tw-animation-iteration-count: var(<custom-property>);` |
| `repeat-[<value>]`           | `animation-iteration-count: <value>;`<br>`--tw-animation-iteration-count: <value>;`                               |

## Usage

```html
<!-- Spin in three times -->
<div class="animate-in spin-in repeat-3">...</div>

<!-- Zoom in and out forever -->
<div class="animate-in zoom-in-95 repeat-infinite direction-alternate">...</div>
```

<!-- Links -->

[MDN_Repeat]: https://developer.mozilla.org/en-US/docs/Web/CSS/animation-iteration-count
