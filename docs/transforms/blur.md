# Blur

While technically not a transform, blur can be used to unblur elements when they appear or blur them when they disappear.

> [!NOTE]
> You also need to apply [`animate-in`][Animate_in] or [`animate-out`][Animate_out] classes respectively.

## `blur-in-*`

| Class                         | Properties                                 |
| ----------------------------- | ------------------------------------------ |
| `blur-in`                     | `--tw-enter-blur: 20px;`                   |
| `blur-in-<number>`            | `--tw-enter-blur: calc(<number> * 1px);`   |
| `blur-in-(<custom-property>)` | `--tw-enter-blur: var(<custom-property>);` |
| `blur-in-[<value>]`           | `--tw-enter-blur: <value>;`                |

## `blur-out-*`

| Class                          | Properties                                |
| ------------------------------ | ----------------------------------------- |
| `blur-out`                     | `--tw-exit-blur: 20px;`                   |
| `blur-out-<number>`            | `--tw-exit-blur: calc(<number> * 1px);`   |
| `blur-out-(<custom-property>)` | `--tw-exit-blur: var(<custom-property>);` |
| `blur-out-[<value>]`           | `--tw-exit-blur: <value>;`                |

## Usage

```html
<!-- Unblur on enter -->
<div class="animate-in blur-in">...</div>

<!-- Blur by 8px on exit -->
<div class="animate-out blur-out-8">...</div>
```

<!-- Links -->

[Animate_in]: ../animations/in-out.md#animate-in
[Animate_out]: ../animations/in-out.md#animate-out
