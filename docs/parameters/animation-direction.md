# Animation Direction

Utilities for setting whether an animation plays forwards, backwards or alternates between the two.

## `direction-*`

| Class                           | Styles                                         |
| ------------------------------- | ---------------------------------------------- |
| `direction-normal`              | `animation-direction: normal;`                 |
| `direction-reverse`             | `animation-direction: reverse;`                |
| `direction-alternate`           | `animation-direction: alternate;`              |
| `direction-alternate-reverse`   | `animation-direction: alternate-reverse;`      |
| `direction-initial`             | `animation-direction: initial;`                |
| `direction-(<custom-property>)` | `animation-direction: var(<custom-property>);` |
| `direction-[<value>]`           | `animation-direction: <value>;`                |

## Usage

```html
<!-- Zoom in, then back out, forever -->
<div class="animate-in zoom-in-95 repeat-infinite direction-alternate">...</div>
```

<!-- Links -->

[MDN_Direction]: https://developer.mozilla.org/en-US/docs/Web/CSS/animation-direction
