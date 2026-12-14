# Translate

Translate transforms can be used to slide elements in and out from different directions.

> [!NOTE]
> You also need to apply [`animate-in`][Animate_in] or [`animate-out`][Animate_out] classes respectively.

> [!NOTE]
> A whole number is spacing steps, so `slide-in-from-top-8` slides by `2rem` with the default spacing. A multiple of 5 from `0` to `100` is the exception: it is a percentage of the element, so `slide-in-from-top-50` slides by `50%`. A fraction such as `1/2`, and `full`, are percentages too. Such a class writes both forms, and the percentage, written second, wins, as the `-50` rows below show. A value that is not a whole number, such as `slide-in-from-top-2.5`, writes no rule. A custom property works bare, such as `slide-in-from-top-(--my-offset)`, or with a type hint, such as `slide-in-from-top-(length:--my-offset)`.

> [!WARNING]
> In older browsers (Safari before 16.4, Firefox before 128), a slide class with a value that is not a length, such as the v3 shorthand `slide-in-from-top-[--x]` or `[45deg]`, can drop a zoom or spin on the same element. The typed form `slide-in-from-top-(length:--x)` works everywhere.

> [!NOTE]
> The `start` and `end` classes slide by the reading direction. The bare class (`slide-in-from-start`) uses `:dir(ltr)` and `:dir(rtl)`. A class with a value (`slide-in-from-start-4`) uses `:where(:dir(ltr), [dir="ltr"], [dir="ltr"] *)` and the same for `rtl`, so it also follows a `dir` attribute in browsers without `:dir()`.

## `slide-in-from-top-*`

| Class                                   | Properties                                                                                                |
| --------------------------------------- | --------------------------------------------------------------------------------------------------------- |
| `slide-in-from-top`                     | `--tw-enter-translate-y: -100%;`                                                                          |
| `slide-in-from-top-<number>`            | `--tw-enter-translate-y: calc(<number> * var(--spacing) * -1);`                                           |
| `slide-in-from-top-50`                  | `--tw-enter-translate-y: calc(50 * var(--spacing) * -1);`<br>`--tw-enter-translate-y: calc(0.5 * -100%);` |
| `slide-in-from-top-(<custom-property>)` | `--tw-enter-translate-y: calc(var(<custom-property>) * -1);`                                              |
| `slide-in-from-top-[<value>]`           | `--tw-enter-translate-y: calc(<value> * -1);`                                                             |

## `slide-in-from-bottom-*`

| Class                                      | Properties                                                                                          |
| ------------------------------------------ | --------------------------------------------------------------------------------------------------- |
| `slide-in-from-bottom`                     | `--tw-enter-translate-y: 100%;`                                                                     |
| `slide-in-from-bottom-<number>`            | `--tw-enter-translate-y: calc(<number> * var(--spacing));`                                          |
| `slide-in-from-bottom-50`                  | `--tw-enter-translate-y: calc(50 * var(--spacing));`<br>`--tw-enter-translate-y: calc(0.5 * 100%);` |
| `slide-in-from-bottom-(<custom-property>)` | `--tw-enter-translate-y: var(<custom-property>);`                                                   |
| `slide-in-from-bottom-[<value>]`           | `--tw-enter-translate-y: <value>;`                                                                  |

## `slide-in-from-left-*`

| Class                                    | Properties                                                                                                |
| ---------------------------------------- | --------------------------------------------------------------------------------------------------------- |
| `slide-in-from-left`                     | `--tw-enter-translate-x: -100%;`                                                                          |
| `slide-in-from-left-<number>`            | `--tw-enter-translate-x: calc(<number> * var(--spacing) * -1);`                                           |
| `slide-in-from-left-50`                  | `--tw-enter-translate-x: calc(50 * var(--spacing) * -1);`<br>`--tw-enter-translate-x: calc(0.5 * -100%);` |
| `slide-in-from-left-(<custom-property>)` | `--tw-enter-translate-x: calc(var(<custom-property>) * -1);`                                              |
| `slide-in-from-left-[<value>]`           | `--tw-enter-translate-x: calc(<value> * -1);`                                                             |

## `slide-in-from-right-*`

| Class                                     | Properties                                                                                          |
| ----------------------------------------- | --------------------------------------------------------------------------------------------------- |
| `slide-in-from-right`                     | `--tw-enter-translate-x: 100%;`                                                                     |
| `slide-in-from-right-<number>`            | `--tw-enter-translate-x: calc(<number> * var(--spacing));`                                          |
| `slide-in-from-right-50`                  | `--tw-enter-translate-x: calc(50 * var(--spacing));`<br>`--tw-enter-translate-x: calc(0.5 * 100%);` |
| `slide-in-from-right-(<custom-property>)` | `--tw-enter-translate-x: var(<custom-property>);`                                                   |
| `slide-in-from-right-[<value>]`           | `--tw-enter-translate-x: <value>;`                                                                  |

## `slide-in-from-start-*`

| Class                                     | Properties                                                                                                                                                                                                                                                                                                   |
| ----------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `slide-in-from-start`                     | `&:dir(ltr) { --tw-enter-translate-x: -100%; }`<br>`&:dir(rtl) { --tw-enter-translate-x: 100%; }`                                                                                                                                                                                                            |
| `slide-in-from-start-<number>`            | `&:where(:dir(ltr), [dir="ltr"], [dir="ltr"] *) { --tw-enter-translate-x: calc(<number> * var(--spacing) * -1); }`<br>`&:where(:dir(rtl), [dir="rtl"], [dir="rtl"] *) { --tw-enter-translate-x: calc(<number> * var(--spacing)); }`                                                                          |
| `slide-in-from-start-50`                  | `&:where(:dir(ltr), [dir="ltr"], [dir="ltr"] *) { --tw-enter-translate-x: calc(50 * var(--spacing) * -1); --tw-enter-translate-x: calc(0.5 * -100%); }`<br>`&:where(:dir(rtl), [dir="rtl"], [dir="rtl"] *) { --tw-enter-translate-x: calc(50 * var(--spacing)); --tw-enter-translate-x: calc(0.5 * 100%); }` |
| `slide-in-from-start-(<custom-property>)` | `&:where(:dir(ltr), [dir="ltr"], [dir="ltr"] *) { --tw-enter-translate-x: calc(var(<custom-property>) * -1); }`<br>`&:where(:dir(rtl), [dir="rtl"], [dir="rtl"] *) { --tw-enter-translate-x: var(<custom-property>); }`                                                                                      |
| `slide-in-from-start-[<value>]`           | `&:where(:dir(ltr), [dir="ltr"], [dir="ltr"] *) { --tw-enter-translate-x: calc(<value> * -1); }`<br>`&:where(:dir(rtl), [dir="rtl"], [dir="rtl"] *) { --tw-enter-translate-x: <value>; }`                                                                                                                    |

## `slide-in-from-end-*`

| Class                                   | Properties                                                                                                                                                                                                                                                                                                   |
| --------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `slide-in-from-end`                     | `&:dir(ltr) { --tw-enter-translate-x: 100%; }`<br>`&:dir(rtl) { --tw-enter-translate-x: -100%; }`                                                                                                                                                                                                            |
| `slide-in-from-end-<number>`            | `&:where(:dir(ltr), [dir="ltr"], [dir="ltr"] *) { --tw-enter-translate-x: calc(<number> * var(--spacing)); }`<br>`&:where(:dir(rtl), [dir="rtl"], [dir="rtl"] *) { --tw-enter-translate-x: calc(<number> * var(--spacing) * -1); }`                                                                          |
| `slide-in-from-end-50`                  | `&:where(:dir(ltr), [dir="ltr"], [dir="ltr"] *) { --tw-enter-translate-x: calc(50 * var(--spacing)); --tw-enter-translate-x: calc(0.5 * 100%); }`<br>`&:where(:dir(rtl), [dir="rtl"], [dir="rtl"] *) { --tw-enter-translate-x: calc(50 * var(--spacing) * -1); --tw-enter-translate-x: calc(0.5 * -100%); }` |
| `slide-in-from-end-(<custom-property>)` | `&:where(:dir(ltr), [dir="ltr"], [dir="ltr"] *) { --tw-enter-translate-x: var(<custom-property>); }`<br>`&:where(:dir(rtl), [dir="rtl"], [dir="rtl"] *) { --tw-enter-translate-x: calc(var(<custom-property>) * -1); }`                                                                                      |
| `slide-in-from-end-[<value>]`           | `&:where(:dir(ltr), [dir="ltr"], [dir="ltr"] *) { --tw-enter-translate-x: <value>; }`<br>`&:where(:dir(rtl), [dir="rtl"], [dir="rtl"] *) { --tw-enter-translate-x: calc(<value> * -1); }`                                                                                                                    |

## `slide-out-to-top-*`

| Class                                  | Properties                                                                                              |
| -------------------------------------- | ------------------------------------------------------------------------------------------------------- |
| `slide-out-to-top`                     | `--tw-exit-translate-y: -100%;`                                                                         |
| `slide-out-to-top-<number>`            | `--tw-exit-translate-y: calc(<number> * var(--spacing) * -1);`                                          |
| `slide-out-to-top-50`                  | `--tw-exit-translate-y: calc(50 * var(--spacing) * -1);`<br>`--tw-exit-translate-y: calc(0.5 * -100%);` |
| `slide-out-to-top-(<custom-property>)` | `--tw-exit-translate-y: calc(var(<custom-property>) * -1);`                                             |
| `slide-out-to-top-[<value>]`           | `--tw-exit-translate-y: calc(<value> * -1);`                                                            |

## `slide-out-to-bottom-*`

| Class                                     | Properties                                                                                        |
| ----------------------------------------- | ------------------------------------------------------------------------------------------------- |
| `slide-out-to-bottom`                     | `--tw-exit-translate-y: 100%;`                                                                    |
| `slide-out-to-bottom-<number>`            | `--tw-exit-translate-y: calc(<number> * var(--spacing));`                                         |
| `slide-out-to-bottom-50`                  | `--tw-exit-translate-y: calc(50 * var(--spacing));`<br>`--tw-exit-translate-y: calc(0.5 * 100%);` |
| `slide-out-to-bottom-(<custom-property>)` | `--tw-exit-translate-y: var(<custom-property>);`                                                  |
| `slide-out-to-bottom-[<value>]`           | `--tw-exit-translate-y: <value>;`                                                                 |

## `slide-out-to-left-*`

| Class                                   | Properties                                                                                              |
| --------------------------------------- | ------------------------------------------------------------------------------------------------------- |
| `slide-out-to-left`                     | `--tw-exit-translate-x: -100%;`                                                                         |
| `slide-out-to-left-<number>`            | `--tw-exit-translate-x: calc(<number> * var(--spacing) * -1);`                                          |
| `slide-out-to-left-50`                  | `--tw-exit-translate-x: calc(50 * var(--spacing) * -1);`<br>`--tw-exit-translate-x: calc(0.5 * -100%);` |
| `slide-out-to-left-(<custom-property>)` | `--tw-exit-translate-x: calc(var(<custom-property>) * -1);`                                             |
| `slide-out-to-left-[<value>]`           | `--tw-exit-translate-x: calc(<value> * -1);`                                                            |

## `slide-out-to-right-*`

| Class                                    | Properties                                                                                        |
| ---------------------------------------- | ------------------------------------------------------------------------------------------------- |
| `slide-out-to-right`                     | `--tw-exit-translate-x: 100%;`                                                                    |
| `slide-out-to-right-<number>`            | `--tw-exit-translate-x: calc(<number> * var(--spacing));`                                         |
| `slide-out-to-right-50`                  | `--tw-exit-translate-x: calc(50 * var(--spacing));`<br>`--tw-exit-translate-x: calc(0.5 * 100%);` |
| `slide-out-to-right-(<custom-property>)` | `--tw-exit-translate-x: var(<custom-property>);`                                                  |
| `slide-out-to-right-[<value>]`           | `--tw-exit-translate-x: <value>;`                                                                 |

## `slide-out-to-start-*`

| Class                                    | Properties                                                                                                                                                                                                                                                                                               |
| ---------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `slide-out-to-start`                     | `&:dir(ltr) { --tw-exit-translate-x: -100%; }`<br>`&:dir(rtl) { --tw-exit-translate-x: 100%; }`                                                                                                                                                                                                          |
| `slide-out-to-start-<number>`            | `&:where(:dir(ltr), [dir="ltr"], [dir="ltr"] *) { --tw-exit-translate-x: calc(<number> * var(--spacing) * -1); }`<br>`&:where(:dir(rtl), [dir="rtl"], [dir="rtl"] *) { --tw-exit-translate-x: calc(<number> * var(--spacing)); }`                                                                        |
| `slide-out-to-start-50`                  | `&:where(:dir(ltr), [dir="ltr"], [dir="ltr"] *) { --tw-exit-translate-x: calc(50 * var(--spacing) * -1); --tw-exit-translate-x: calc(0.5 * -100%); }`<br>`&:where(:dir(rtl), [dir="rtl"], [dir="rtl"] *) { --tw-exit-translate-x: calc(50 * var(--spacing)); --tw-exit-translate-x: calc(0.5 * 100%); }` |
| `slide-out-to-start-(<custom-property>)` | `&:where(:dir(ltr), [dir="ltr"], [dir="ltr"] *) { --tw-exit-translate-x: calc(var(<custom-property>) * -1); }`<br>`&:where(:dir(rtl), [dir="rtl"], [dir="rtl"] *) { --tw-exit-translate-x: var(<custom-property>); }`                                                                                    |
| `slide-out-to-start-[<value>]`           | `&:where(:dir(ltr), [dir="ltr"], [dir="ltr"] *) { --tw-exit-translate-x: calc(<value> * -1); }`<br>`&:where(:dir(rtl), [dir="rtl"], [dir="rtl"] *) { --tw-exit-translate-x: <value>; }`                                                                                                                  |

## `slide-out-to-end-*`

| Class                                  | Properties                                                                                                                                                                                                                                                                                               |
| -------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `slide-out-to-end`                     | `&:dir(ltr) { --tw-exit-translate-x: 100%; }`<br>`&:dir(rtl) { --tw-exit-translate-x: -100%; }`                                                                                                                                                                                                          |
| `slide-out-to-end-<number>`            | `&:where(:dir(ltr), [dir="ltr"], [dir="ltr"] *) { --tw-exit-translate-x: calc(<number> * var(--spacing)); }`<br>`&:where(:dir(rtl), [dir="rtl"], [dir="rtl"] *) { --tw-exit-translate-x: calc(<number> * var(--spacing) * -1); }`                                                                        |
| `slide-out-to-end-50`                  | `&:where(:dir(ltr), [dir="ltr"], [dir="ltr"] *) { --tw-exit-translate-x: calc(50 * var(--spacing)); --tw-exit-translate-x: calc(0.5 * 100%); }`<br>`&:where(:dir(rtl), [dir="rtl"], [dir="rtl"] *) { --tw-exit-translate-x: calc(50 * var(--spacing) * -1); --tw-exit-translate-x: calc(0.5 * -100%); }` |
| `slide-out-to-end-(<custom-property>)` | `&:where(:dir(ltr), [dir="ltr"], [dir="ltr"] *) { --tw-exit-translate-x: var(<custom-property>); }`<br>`&:where(:dir(rtl), [dir="rtl"], [dir="rtl"] *) { --tw-exit-translate-x: calc(var(<custom-property>) * -1); }`                                                                                    |
| `slide-out-to-end-[<value>]`           | `&:where(:dir(ltr), [dir="ltr"], [dir="ltr"] *) { --tw-exit-translate-x: <value>; }`<br>`&:where(:dir(rtl), [dir="rtl"], [dir="rtl"] *) { --tw-exit-translate-x: calc(<value> * -1); }`                                                                                                                  |

## Usage

```html
<!-- Slide in from 2rem above -->
<div class="animate-in slide-in-from-top-8">...</div>

<!-- Slide out by half the element's width to the reading start -->
<div class="animate-out slide-out-to-start-50">...</div>
```

<!-- Links -->

[Animate_in]: ../animations/in-out.md#animate-in
[Animate_out]: ../animations/in-out.md#animate-out
