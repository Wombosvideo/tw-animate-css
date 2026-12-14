# Start and End State

> Keep an element hidden before or after its animation, or remove it from the layout once it has faded out.

An animation only styles the element while it runs. Once `animate-out` ends, the element goes back to its own styles, so it shows again at full opacity in its first place. During a delay, before `animate-in` starts, the element shows at full opacity too. The recipes below keep the state you want before and after the animation.

## Stay Hidden After an Exit

Add [`fill-mode-forwards`](../reference/animation/fill-mode.md) to keep the last frame of the exit:

<!-- prettier-ignore -->
```html
<div
  class="data-[state=show]:animate-in data-[state=hide]:animate-out fade-in slide-in-from-top-8
    fade-out slide-out-to-top-8 fill-mode-forwards duration-500"
  data-state="show"
>
  Fades out, slides up and stays that way when data-state is "hide".
</div>
```

Use it when the element stays mounted and should stay out of sight. It still takes up its space in the layout.

## Remove the Element From the Layout After an Exit

To hide the element with `display: none` once it has faded out, use Tailwind's own transitions with [`transition-discrete`](https://tailwindcss.com/docs/transition-behavior) and the [`starting`](https://tailwindcss.com/docs/hover-focus-and-other-states#starting-style) variant in place of `animate-out`:

<!-- prettier-ignore -->
```html
<div
  class="transition-all transition-discrete duration-500
    data-[state=hide]:hidden data-[state=hide]:opacity-0 starting:opacity-0"
  data-state="show"
>
  Fades out, then takes no space when data-state is "hide".
</div>
```

`transition-discrete` keeps the element displayed until the fade ends, then applies `hidden`, so the elements after it move up. `starting:opacity-0` fades it in when it first renders, and again when `data-state` goes back to `show`. Use it when the element should stop taking up space after its exit.

> [!NOTE]
> As of Firefox 162, Firefox does not transition `display`, so the element hides at once, without the fade out. The fade in still works.

## Stay Hidden Through a Delay

With a [delay](../reference/animation/delay.md), an enter animation starts only after the delay, so the element shows at full opacity until then. Add [`fill-mode-both`](../reference/animation/fill-mode.md) (or `fill-mode-backwards`) to apply the first frame during the delay:

```html
<div class="animate-in fade-in fill-mode-both delay-500 duration-300">
  Stays hidden for 500ms, then fades in.
</div>
```

Use it on any enter animation that has a delay.

## Related Pages

- Previous: [Guides](./README.md)
- Next: [Migrating From `tailwindcss-animate`](./migrating.md)
