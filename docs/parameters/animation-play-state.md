# Animation Play State

The animation play state can be controlled using the following utility classes.

## `running`

| Class     | Styles                           |
| --------- | -------------------------------- |
| `running` | `animation-play-state: running;` |

## `paused`

| Class    | Styles                          |
| -------- | ------------------------------- |
| `paused` | `animation-play-state: paused;` |

## `play-state-*`

| Class                            | Styles                                          |
| -------------------------------- | ----------------------------------------------- |
| `play-state-initial`             | `animation-play-state: initial;`                |
| `play-state-(<custom-property>)` | `animation-play-state: var(<custom-property>);` |
| `play-state-[<value>]`           | `animation-play-state: <value>;`                |

## Usage

```html
<!-- Spin forever, and pause on hover -->
<div class="animate-in spin-in-90 repeat-infinite hover:paused">...</div>
```

<!-- Links -->

[MDN_Play_State]: https://developer.mozilla.org/en-US/docs/Web/CSS/animation-play-state
