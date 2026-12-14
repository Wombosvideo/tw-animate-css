# Scale

Scale transforms can be used to zoom elements in and out.

> [!NOTE]
> You also need to apply [`animate-in`][Animate_in] or [`animate-out`][Animate_out] classes respectively.

> [!WARNING]
> In older browsers (Safari before 16.4, Firefox before 128), a zoom class with a value that is not a number or a percentage, such as `zoom-in-[45deg]` or the v3 shorthand `zoom-in-[--x]`, can drop a slide or spin on the same element.

> [!NOTE]
> A `-` in front of a class with a value negates it: `-zoom-in-50` sets `--tw-enter-scale: calc(.5 * -1)`, `-zoom-out-75` sets `--tw-exit-scale: calc(.75 * -1)`, and `-zoom-in-[0.5]` and `-zoom-in-(--my-scale)` work the same way. The bare `zoom-in` and `zoom-out` have no negative form.

## `zoom-in-*`

| Class                         | Properties                                  |
| ----------------------------- | ------------------------------------------- |
| `zoom-in`                     | `--tw-enter-scale: 0;`                      |
| `zoom-in-<number>`            | `--tw-enter-scale: calc(<number> * 1%);`    |
| `zoom-in-(<custom-property>)` | `--tw-enter-scale: var(<custom-property>);` |
| `zoom-in-[<value>]`           | `--tw-enter-scale: <value>;`                |

## `zoom-out-*`

| Class                          | Properties                                 |
| ------------------------------ | ------------------------------------------ |
| `zoom-out`                     | `--tw-exit-scale: 0;`                      |
| `zoom-out-<number>`            | `--tw-exit-scale: calc(<number> * 1%);`    |
| `zoom-out-(<custom-property>)` | `--tw-exit-scale: var(<custom-property>);` |
| `zoom-out-[<value>]`           | `--tw-exit-scale: <value>;`                |

## Usage

```html
<!-- Zoom in from 95% -->
<div class="animate-in zoom-in-95">...</div>

<!-- Zoom out to 75% -->
<div class="animate-out zoom-out-75">...</div>
```

<!-- Links -->

[Animate_in]: ../animations/in-out.md#animate-in
[Animate_out]: ../animations/in-out.md#animate-out
