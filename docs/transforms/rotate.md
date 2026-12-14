# Rotate

Rotate transforms can be used to spin elements in and out with a rotation animation.

> [!NOTE]
> You also need to apply [`animate-in`][Animate_in] or [`animate-out`][Animate_out] classes respectively.

> [!WARNING]
> In older browsers (Safari before 16.4, Firefox before 128), a spin class with a value that is not an angle, such as `spin-in-[2rem]` or the v3 shorthand `spin-in-[--x]`, can drop a slide or zoom on the same element.

> [!NOTE]
> A `-` in front of a class negates it: `-spin-in` and `-spin-out` set `-30deg`, `-spin-in-90` sets `--tw-enter-rotate: calc(90 * -1deg)`, and `-spin-out-[45deg]` and `-spin-out-(--my-angle)` work the same way.

## `spin-in-*`

| Class                         | Properties                                   |
| ----------------------------- | -------------------------------------------- |
| `spin-in`                     | `--tw-enter-rotate: 30deg;`                  |
| `spin-in-<number>`            | `--tw-enter-rotate: calc(<number> * 1deg);`  |
| `spin-in-(<custom-property>)` | `--tw-enter-rotate: var(<custom-property>);` |
| `spin-in-[<value>]`           | `--tw-enter-rotate: <value>;`                |

## `spin-out-*`

| Class                          | Properties                                  |
| ------------------------------ | ------------------------------------------- |
| `spin-out`                     | `--tw-exit-rotate: 30deg;`                  |
| `spin-out-<number>`            | `--tw-exit-rotate: calc(<number> * 1deg);`  |
| `spin-out-(<custom-property>)` | `--tw-exit-rotate: var(<custom-property>);` |
| `spin-out-[<value>]`           | `--tw-exit-rotate: <value>;`                |

## Usage

```html
<!-- Spin in from 30deg -->
<div class="animate-in spin-in">...</div>

<!-- Spin out to -90deg -->
<div class="animate-out -spin-out-90">...</div>
```

<!-- Links -->

[Animate_in]: ../animations/in-out.md#animate-in
[Animate_out]: ../animations/in-out.md#animate-out
