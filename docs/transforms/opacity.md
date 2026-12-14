# Opacity

While technically not a transform, opacity can be used to fade elements in and out.

> [!NOTE]
> You also need to apply [`animate-in`][Animate_in] or [`animate-out`][Animate_out] classes respectively.

## `fade-in-*`

| Class                         | Properties                                    |
| ----------------------------- | --------------------------------------------- |
| `fade-in`                     | `--tw-enter-opacity: 0;`                      |
| `fade-in-<number>`            | `--tw-enter-opacity: calc(<number> / 100);`   |
| `fade-in-(<custom-property>)` | `--tw-enter-opacity: var(<custom-property>);` |
| `fade-in-[<value>]`           | `--tw-enter-opacity: <value>;`                |

## `fade-out-*`

| Class                          | Properties                                   |
| ------------------------------ | -------------------------------------------- |
| `fade-out`                     | `--tw-exit-opacity: 0;`                      |
| `fade-out-<number>`            | `--tw-exit-opacity: calc(<number> / 100);`   |
| `fade-out-(<custom-property>)` | `--tw-exit-opacity: var(<custom-property>);` |
| `fade-out-[<value>]`           | `--tw-exit-opacity: <value>;`                |

## Usage

```html
<!-- Fade in from transparent -->
<div class="animate-in fade-in">...</div>

<!-- Fade out to half opacity -->
<div class="animate-out fade-out-50">...</div>
```

<!-- Links -->

[Animate_in]: ../animations/in-out.md#animate-in
[Animate_out]: ../animations/in-out.md#animate-out
