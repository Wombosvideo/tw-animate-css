# Shadow

While technically not a transform, a box shadow can be animated when an element appears or disappears: it enters from the given shadow to the element's own `box-shadow`, or exits from its own `box-shadow` to the given shadow.

> [!NOTE]
> Unlike the other transforms, `shadow-in-*` and `shadow-out-*` already run the [`animate-in`][Animate_in] or [`animate-out`][Animate_out] animation, on the same timing, so `animate-in` next to them adds nothing. Put them under the same variant as the rest of the animation's classes: `data-[state=open]:animate-in data-[state=open]:shadow-in-lg`. A plain `shadow-in-lg` next to `data-[state=open]:animate-in` loses to the variant's rule and runs no shadow animation.

> [!NOTE]
> Each class sets the element's whole `animation`, so it cannot be combined with another class that sets `animation`.

Every class below sets the animation's timing from the same parameters as `animate-in` and `animate-out` ([`animation-duration-*`][Docs_Duration] or [`duration-*`][Docs_Duration], [`ease-*`][Docs_Ease], [`animation-delay-*`][Docs_Delay] or [`delay-*`][Docs_Delay], [`repeat-*`][Docs_Repeat], [`direction-*`][Docs_Direction] and [`fill-mode-*`][Docs_Fill_Mode]), written `<timing>` below:

```css
<timing>: var(--tw-animation-duration, var(--tw-duration, 150ms)) var(--tw-ease, ease)
  var(--tw-animation-delay, 0s) var(--tw-animation-iteration-count, 1)
  var(--tw-animation-direction, normal) var(--tw-animation-fill-mode, none);
```

## `shadow-in-*`

| Class                           | Properties                                                                                          |
| ------------------------------- | --------------------------------------------------------------------------------------------------- |
| `shadow-in`                     | `--tw-enter-shadow: 0 0 #0000;`<br>`animation: enter <timing>, enter-shadow <timing>;`              |
| `shadow-in-<size>`              | `--tw-enter-shadow: var(--shadow-<size>);`<br>`animation: enter <timing>, enter-shadow <timing>;`   |
| `shadow-in-(<custom-property>)` | `--tw-enter-shadow: var(<custom-property>);`<br>`animation: enter <timing>, enter-shadow <timing>;` |
| `shadow-in-[<value>]`           | `--tw-enter-shadow: <value>;`<br>`animation: enter <timing>, enter-shadow <timing>;`                |

## `shadow-out-*`

| Class                            | Properties                                                                                       |
| -------------------------------- | ------------------------------------------------------------------------------------------------ |
| `shadow-out`                     | `--tw-exit-shadow: 0 0 #0000;`<br>`animation: exit <timing>, exit-shadow <timing>;`              |
| `shadow-out-<size>`              | `--tw-exit-shadow: var(--shadow-<size>);`<br>`animation: exit <timing>, exit-shadow <timing>;`   |
| `shadow-out-(<custom-property>)` | `--tw-exit-shadow: var(<custom-property>);`<br>`animation: exit <timing>, exit-shadow <timing>;` |
| `shadow-out-[<value>]`           | `--tw-exit-shadow: <value>;`<br>`animation: exit <timing>, exit-shadow <timing>;`                |

`<size>` is any key of Tailwind CSS's [`--shadow-*` theme][TailwindCSS_Shadow]: `2xs`, `xs`, `sm`, `md`, `lg`, `xl` or `2xl` by default. `inner` also compiles, from Tailwind CSS's deprecated `--shadow-inner`, and writes its value inline in place of `var(--shadow-inner)`.

## Example

<!-- prettier-ignore -->
```html
<div
  class="data-[state=open]:shadow-in data-[state=open]:fade-in-0 data-[state=closed]:shadow-out
    data-[state=closed]:fade-out-0 shadow-lg"
>
  <!-- enters from no shadow to shadow-lg, and exits back to none -->
</div>
```

<!-- Links -->

[Animate_in]: ../animations/in-out.md#animate-in
[Animate_out]: ../animations/in-out.md#animate-out
[Docs_Duration]: ../parameters/animation-duration.md
[Docs_Ease]: ../parameters/animation-timing-function.md
[Docs_Delay]: ../parameters/animation-delay.md
[Docs_Repeat]: ../parameters/animation-iteration-count.md
[Docs_Direction]: ../parameters/animation-direction.md
[Docs_Fill_Mode]: ../parameters/animation-fill-mode.md
[TailwindCSS_Shadow]: https://tailwindcss.com/docs/box-shadow
