# Enter/Exit Animations

Use the `animate-in` and `animate-out` utilities to give an element an enter or exit animation, together with one or more of the [fade](../effects/fade.md), [zoom](../transforms/zoom.md), [spin](../transforms/spin.md), [slide](../transforms/slide.md), [blur](../filters/blur.md) and [shadow](../effects/shadow.md) utilities. The [parameter classes](../README.md#animation) change its duration, timing function and delay.

## `animate-in`

Base class for enter animations. This needs to be applied in order for enter animations to work.

The [parameter classes](../README.md#animation) (`animation-duration-*` or `duration-*`, `ease-*`, `animation-delay-*` or `delay-*`, `repeat-*`, `direction-*` and `fill-mode-*`) set the variables this `animation` reads. The `filter` line reads `--tw-enter-blur`, which only a [`blur-in-*`](../filters/blur.md) class sets.

```css
animation: enter var(--tw-animation-duration, var(--tw-duration, 150ms)) var(--tw-ease, ease)
  var(--tw-animation-delay, 0s) var(--tw-animation-iteration-count, 1)
  var(--tw-animation-direction, normal) var(--tw-animation-fill-mode, none);

@keyframes enter {
  from {
    opacity: var(--tw-enter-opacity, 1);
    transform: translate3d(var(--tw-enter-translate-x, 0), var(--tw-enter-translate-y, 0), 0)
      scale3d(var(--tw-enter-scale, 1), var(--tw-enter-scale, 1), var(--tw-enter-scale, 1))
      rotate(var(--tw-enter-rotate, 0));
    filter: blur(var(--tw-enter-blur));
  }
}
```

## `animate-out`

Base class for exit animations. This needs to be applied in order for exit animations to work.

The same parameter classes apply. The `filter` line reads `--tw-exit-blur`, which only a [`blur-out-*`](../filters/blur.md) class sets.

```css
animation: exit var(--tw-animation-duration, var(--tw-duration, 150ms)) var(--tw-ease, ease)
  var(--tw-animation-delay, 0s) var(--tw-animation-iteration-count, 1)
  var(--tw-animation-direction, normal) var(--tw-animation-fill-mode, none);

@keyframes exit {
  to {
    opacity: var(--tw-exit-opacity, 1);
    transform: translate3d(var(--tw-exit-translate-x, 0), var(--tw-exit-translate-y, 0), 0)
      scale3d(var(--tw-exit-scale, 1), var(--tw-exit-scale, 1), var(--tw-exit-scale, 1))
      rotate(var(--tw-exit-rotate, 0));
    filter: blur(var(--tw-exit-blur));
  }
}
```

## Usage

```html
<div class="animate-in fade-in">...</div>
<div class="animate-in zoom-in-95">...</div>
<div class="animate-out fade-out slide-out-to-bottom-8">...</div>
```

<img src="../../assets/enter-exit.svg" alt="animate-in fade-in zoom-in-95, then animate-out fade-out zoom-out-95: the box fades and zooms in, then out" width="600" />

## Related Pages

- Previous: [Reference](../README.md)
- Next: [Opacity](../effects/fade.md)
