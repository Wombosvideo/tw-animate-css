# Reference

> Each page covers one class family and is named after its class, in the groups Tailwind CSS uses for its own docs.

Each page's rows show the CSS Tailwind CSS v4.3.5 compiles for the class with the default import, the `--tw-animation-*` variable the animations read included, where `<number>`, `<custom-property>` and `<value>` stand for the value in the class name: `animation-delay-7` compiles to `calc(7 * 1ms)`. A theme value also writes its theme form, with the same value: `animation-delay-500` writes `calc(500 * 1ms)`, then `0.5s`.

For the recipes that combine classes, see the [guides](../guides/README.md), such as [start and end state](../guides/start-end-state.md).

## Animation

These mirror Tailwind CSS's Transitions & Animation group, as in [`animation`](https://tailwindcss.com/docs/animation).

- [Enter/Exit Animations](./animation/animate-in-out.md) can be used to animate elements when they enter or exit the DOM. This is useful for creating smooth transitions between different states of your application.
- [Accordion Animations](./animation/accordion.md) can be used to animate the opening and closing of accordions. This allows for a more visually appealing experience when interacting with accordions.
- [Collapsible Animations](./animation/collapsible.md) can be used to animate the opening and closing of collapsible elements. This is an alias for accordion animations.
- [Caret Blink Animation](./animation/caret-blink.md) can be used to create a blinking caret/cursor effect. This is useful for custom input fields or text areas where you want to indicate that the user can type.

Parameter classes are used to modify the behavior of the animation classes. They are used to set the duration, delay, and other properties of the animation.

| Class                                   | Description                                                                                                                                                                                                                            |
| --------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| [`duration-*`][Docs_Duration]           | Sets `--tw-duration`, which the enter, exit, accordion, collapsible and shadow animations read as their [`animation-duration`][MDN_Duration], and Tailwind's `transition-duration`, see [Tailwind CSS docs][TailwindCSS_Duration].     |
| [`animation-duration-*`][Docs_Duration] | Sets [`animation-duration`][MDN_Duration] alone. Possible values: Any `<number>`, `initial`, or any other `[<value>]`.                                                                                                                 |
| [`ease-*`][Docs_Ease]                   | Sets `--tw-ease`, which the enter, exit, accordion, collapsible and shadow animations read as their [`animation-timing-function`][MDN_Ease], and Tailwind's `transition-timing-function`, see [Tailwind CSS docs][TailwindCSS_Easing]. |
| [`delay-*`][Docs_Delay]                 | Sets [`animation-delay`][MDN_Delay]. Possible values: Any `<number>`, `initial` or any other `[<value>]`.                                                                                                                              |
| [`animation-delay-*`][Docs_Delay]       | Sets [`animation-delay`][MDN_Delay] alone. Possible values: Any `<number>`, `initial`, or any other `[<value>]`.                                                                                                                       |
| [`repeat-*`][Docs_Repeat]               | Sets [`animation-iteration-count`][MDN_Repeat]. Possible values: Any `<number>`, `infinite`, `initial` or any other `[<value>]`.                                                                                                       |
| [`direction-*`][Docs_Direction]         | Sets [`animation-direction`][MDN_Direction]. Possible values: `normal`, `reverse`, `alternate`, `alternate-reverse`, `initial` or any other `[<value>]`.                                                                               |
| [`fill-mode-*`][Docs_Fill_Mode]         | Sets [`animation-fill-mode`][MDN_Fill_Mode]. Possible values: `none`, `forwards`, `backwards`, `both`, `initial` or any other `[<value>]`.                                                                                             |
| [`running`][Docs_Running]               | Sets [`animation-play-state`][MDN_Play_State] to `running`.                                                                                                                                                                            |
| [`paused`][Docs_Paused]                 | Sets [`animation-play-state`][MDN_Play_State] to `paused`.                                                                                                                                                                             |
| [`play-state-*`][Docs_Play_State]       | Sets [`animation-play-state`][MDN_Play_State]. Possible values: `initial` or any other `[<value>]`.                                                                                                                                    |

## Transforms

These mirror Tailwind CSS's Transforms group: `zoom-*` is [`scale`](https://tailwindcss.com/docs/scale), `spin-*` is [`rotate`](https://tailwindcss.com/docs/rotate) and `slide-*` is [`translate`](https://tailwindcss.com/docs/translate).

Transforms are used to modify how an element is rendered on the screen. They are used to set the position, size, and rotation of an element.

In the context of animations, transforms define the starting and ending styles of the animated element.

> [!NOTE]
> You also need to apply [`animate-in`][Animate_in] or [`animate-out`][Animate_out] classes respectively, here and in the effects and filters below.

| Class                                                 | Description                                                                                                                                                                                                                                                                                                                                                                                       |
| ----------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| [`zoom-in`][Docs_Zoom_In]                             | Zooms the element in from `scale3D(0,0,0)`.                                                                                                                                                                                                                                                                                                                                                       |
| [`zoom-in-*`][Docs_Zoom_In]                           | Zooms the element in from the specified value. Possible values: Any `<number>` (percentage) or any other `[<value>]`. A `-` prefix negates it, such as `-zoom-in-50`.                                                                                                                                                                                                                             |
| [`zoom-out`][Docs_Zoom_Out]                           | Zooms the element out to `scale3D(0,0,0)`.                                                                                                                                                                                                                                                                                                                                                        |
| [`zoom-out-*`][Docs_Zoom_Out]                         | Zooms the element out to the specified value. Possible values: Any `<number>` (percentage) or any other `[<value>]`. A `-` prefix negates it, such as `-zoom-out-75`.                                                                                                                                                                                                                             |
| [`spin-in`][Docs_Spin_In]                             | Spins the element in from `rotate(30deg)`. A `-` prefix negates it, such as `-spin-in`.                                                                                                                                                                                                                                                                                                           |
| [`spin-in-*`][Docs_Spin_In]                           | Spins the element in from the specified value. Possible values: Any `<number>` (degrees) or any other `[<value>]`. A `-` prefix negates it, such as `-spin-in-90`.                                                                                                                                                                                                                                |
| [`spin-out`][Docs_Spin_Out]                           | Spins the element out to `rotate(30deg)`. A `-` prefix negates it, such as `-spin-out`.                                                                                                                                                                                                                                                                                                           |
| [`spin-out-*`][Docs_Spin_Out]                         | Spins the element out to the specified value. Possible values: Any `<number>` (degrees) or any other `[<value>]`. A `-` prefix negates it, such as `-spin-out-45`.                                                                                                                                                                                                                                |
| [`slide-in-from-top`][Docs_Slide_In_From_Top]         | Slides the element in from the top (`100%`).                                                                                                                                                                                                                                                                                                                                                      |
| [`slide-in-from-top-*`][Docs_Slide_In_From_Top]       | Slides the element in from the top by the specified value. Possible values: a multiple of 5 from `0` to `100`, a fraction or `full` (percentage), any other number in steps of `0.25` (spacing steps), `px` (`1px`), or any other `[<value>]`. A `-` prefix negates it, such as `-slide-in-from-top-4`.                                                                                           |
| [`slide-in-from-bottom`][Docs_Slide_In_From_Bottom]   | Slides the element in from the bottom (`100%`).                                                                                                                                                                                                                                                                                                                                                   |
| [`slide-in-from-bottom-*`][Docs_Slide_In_From_Bottom] | Slides the element in from the bottom by the specified value. Possible values: a multiple of 5 from `0` to `100`, a fraction or `full` (percentage), any other number in steps of `0.25` (spacing steps), `px` (`1px`), or any other `[<value>]`. A `-` prefix negates it, such as `-slide-in-from-bottom-4`.                                                                                     |
| [`slide-in-from-left`][Docs_Slide_In_From_Left]       | Slides the element in from the left (`100%`).                                                                                                                                                                                                                                                                                                                                                     |
| [`slide-in-from-left-*`][Docs_Slide_In_From_Left]     | Slides the element in from the left by the specified value. Possible values: a multiple of 5 from `0` to `100`, a fraction or `full` (percentage), any other number in steps of `0.25` (spacing steps), `px` (`1px`), or any other `[<value>]`. A `-` prefix negates it, such as `-slide-in-from-left-4`.                                                                                         |
| [`slide-in-from-right`][Docs_Slide_In_From_Right]     | Slides the element in from the right (`100%`).                                                                                                                                                                                                                                                                                                                                                    |
| [`slide-in-from-right-*`][Docs_Slide_In_From_Right]   | Slides the element in from the right by the specified value. Possible values: a multiple of 5 from `0` to `100`, a fraction or `full` (percentage), any other number in steps of `0.25` (spacing steps), `px` (`1px`), or any other `[<value>]`. A `-` prefix negates it, such as `-slide-in-from-right-4`.                                                                                       |
| [`slide-in-from-start`][Docs_Slide_In_From_Start]     | Slides the element in from `inline-start` (`100%`). Corresponds to `slide-in-from-left` in LTR and `slide-in-from-right` in RTL.                                                                                                                                                                                                                                                                  |
| [`slide-in-from-start-*`][Docs_Slide_In_From_Start]   | Slides the element in from `inline-start` by the specified value. Corresponds to `slide-in-from-left-*` in LTR and `slide-in-from-right-*` in RTL. Possible values: a multiple of 5 from `0` to `100`, a fraction or `full` (percentage), any other number in steps of `0.25` (spacing steps), `px` (`1px`), or any other `[<value>]`. A `-` prefix negates it, such as `-slide-in-from-start-4`. |
| [`slide-in-from-end`][Docs_Slide_In_From_End]         | Slides the element in from `inline-end` (`100%`). Corresponds to `slide-in-from-right` in LTR and `slide-in-from-left` in RTL.                                                                                                                                                                                                                                                                    |
| [`slide-in-from-end-*`][Docs_Slide_In_From_End]       | Slides the element in from `inline-end` by the specified value. Corresponds to `slide-in-from-right-*` in LTR and `slide-in-from-left-*` in RTL. Possible values: a multiple of 5 from `0` to `100`, a fraction or `full` (percentage), any other number in steps of `0.25` (spacing steps), `px` (`1px`), or any other `[<value>]`. A `-` prefix negates it, such as `-slide-in-from-end-4`.     |
| [`slide-out-to-top`][Docs_Slide_Out_To_Top]           | Slides the element out to the top (`100%`).                                                                                                                                                                                                                                                                                                                                                       |
| [`slide-out-to-top-*`][Docs_Slide_Out_To_Top]         | Slides the element out to the top by the specified value. Possible values: a multiple of 5 from `0` to `100`, a fraction or `full` (percentage), any other number in steps of `0.25` (spacing steps), `px` (`1px`), or any other `[<value>]`. A `-` prefix negates it, such as `-slide-out-to-top-4`.                                                                                             |
| [`slide-out-to-bottom`][Docs_Slide_Out_To_Bottom]     | Slides the element out to the bottom (`100%`).                                                                                                                                                                                                                                                                                                                                                    |
| [`slide-out-to-bottom-*`][Docs_Slide_Out_To_Bottom]   | Slides the element out to the bottom by the specified value. Possible values: a multiple of 5 from `0` to `100`, a fraction or `full` (percentage), any other number in steps of `0.25` (spacing steps), `px` (`1px`), or any other `[<value>]`. A `-` prefix negates it, such as `-slide-out-to-bottom-4`.                                                                                       |
| [`slide-out-to-left`][Docs_Slide_Out_To_Left]         | Slides the element out to the left (`100%`).                                                                                                                                                                                                                                                                                                                                                      |
| [`slide-out-to-left-*`][Docs_Slide_Out_To_Left]       | Slides the element out to the left by the specified value. Possible values: a multiple of 5 from `0` to `100`, a fraction or `full` (percentage), any other number in steps of `0.25` (spacing steps), `px` (`1px`), or any other `[<value>]`. A `-` prefix negates it, such as `-slide-out-to-left-4`.                                                                                           |
| [`slide-out-to-right`][Docs_Slide_Out_To_Right]       | Slides the element out to the right (`100%`).                                                                                                                                                                                                                                                                                                                                                     |
| [`slide-out-to-right-*`][Docs_Slide_Out_To_Right]     | Slides the element out to the right by the specified value. Possible values: a multiple of 5 from `0` to `100`, a fraction or `full` (percentage), any other number in steps of `0.25` (spacing steps), `px` (`1px`), or any other `[<value>]`. A `-` prefix negates it, such as `-slide-out-to-right-4`.                                                                                         |
| [`slide-out-to-start`][Docs_Slide_Out_To_Start]       | Slides the element out to `inline-start` (`100%`). Corresponds to `slide-out-to-left` in LTR and `slide-out-to-right` in RTL.                                                                                                                                                                                                                                                                     |
| [`slide-out-to-start-*`][Docs_Slide_Out_To_Start]     | Slides the element out to `inline-start` by the specified value. Corresponds to `slide-out-to-left-*` in LTR and `slide-out-to-right-*` in RTL. Possible values: a multiple of 5 from `0` to `100`, a fraction or `full` (percentage), any other number in steps of `0.25` (spacing steps), `px` (`1px`), or any other `[<value>]`. A `-` prefix negates it, such as `-slide-out-to-start-4`.     |
| [`slide-out-to-end`][Docs_Slide_Out_To_End]           | Slides the element out to `inline-end` (`100%`). Corresponds to `slide-out-to-right` in LTR and `slide-out-to-left` in RTL.                                                                                                                                                                                                                                                                       |
| [`slide-out-to-end-*`][Docs_Slide_Out_To_End]         | Slides the element out to `inline-end` by the specified value. Corresponds to `slide-out-to-right-*` in LTR and `slide-out-to-left-*` in RTL. Possible values: a multiple of 5 from `0` to `100`, a fraction or `full` (percentage), any other number in steps of `0.25` (spacing steps), `px` (`1px`), or any other `[<value>]`. A `-` prefix negates it, such as `-slide-out-to-end-4`.         |

## Effects

These mirror Tailwind CSS's Effects group: `fade-*` is [`opacity`](https://tailwindcss.com/docs/opacity) and `shadow-*` is [`box-shadow`](https://tailwindcss.com/docs/box-shadow).

| Class                             | Description                                                                                                                                                                              |
| --------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| [`fade-in`][Docs_Fade_In]         | Fades the element in from `opacity: 0`.                                                                                                                                                  |
| [`fade-in-*`][Docs_Fade_In]       | Fades the element in from the specified value. Possible values: Any `<number>` (percentage) or any other `[<value>]`.                                                                    |
| [`fade-out`][Docs_Fade_Out]       | Fades the element out to `opacity: 0`.                                                                                                                                                   |
| [`fade-out-*`][Docs_Fade_Out]     | Fades the element out to the specified value. Possible values: Any `<number>` (percentage) or any other `[<value>]`.                                                                     |
| [`shadow-in`][Docs_Shadow_In]     | Animates the box shadow in from none (`0 0 #0000`). Runs the `animate-in` animation itself.                                                                                              |
| [`shadow-in-*`][Docs_Shadow_In]   | Animates the box shadow in from the specified value. Runs the `animate-in` animation itself. Possible values: a `--shadow-*` theme key, `(<custom-property>)`, or any other `[<value>]`. |
| [`shadow-out`][Docs_Shadow_Out]   | Animates the box shadow out to none (`0 0 #0000`). Runs the `animate-out` animation itself.                                                                                              |
| [`shadow-out-*`][Docs_Shadow_Out] | Animates the box shadow out to the specified value. Runs the `animate-out` animation itself. Possible values: a `--shadow-*` theme key, `(<custom-property>)`, or any other `[<value>]`. |

## Filters

These mirror Tailwind CSS's Filters group: `blur-*` is [`blur`](https://tailwindcss.com/docs/filter-blur).

| Class                         | Description                                                                                                       |
| ----------------------------- | ----------------------------------------------------------------------------------------------------------------- |
| [`blur-in`][Docs_Blur_In]     | Blurs the element in from `20px`.                                                                                 |
| [`blur-in-*`][Docs_Blur_In]   | Blurs the element in from the specified value. Possible values: Any `<number>` (pixels) or any other `[<value>]`. |
| [`blur-out`][Docs_Blur_Out]   | Blurs the element out to `20px`.                                                                                  |
| [`blur-out-*`][Docs_Blur_Out] | Blurs the element out to the specified value. Possible values: Any `<number>` (pixels) or any other `[<value>]`.  |

Next: [Enter/Exit Animations](./animation/animate-in-out.md) · [Guides](../guides/README.md)

<!-- Links -->

[TailwindCSS_Duration]: https://tailwindcss.com/docs/transition-duration
[TailwindCSS_Easing]: https://tailwindcss.com/docs/transition-timing-function
[TailwindCSS_Delay]: https://tailwindcss.com/docs/transition-delay
[Docs_Duration]: ./animation/duration.md
[Docs_Ease]: ./animation/ease.md
[Docs_Delay]: ./animation/delay.md
[Docs_Repeat]: ./animation/repeat.md
[Docs_Direction]: ./animation/direction.md
[Docs_Fill_Mode]: ./animation/fill-mode.md
[Docs_Running]: ./animation/play-state.md#running
[Docs_Paused]: ./animation/play-state.md#paused
[Docs_Play_State]: ./animation/play-state.md#play-state-
[MDN_Duration]: https://developer.mozilla.org/en-US/docs/Web/CSS/animation-duration
[MDN_Ease]: https://developer.mozilla.org/en-US/docs/Web/CSS/animation-timing-function
[MDN_Delay]: https://developer.mozilla.org/en-US/docs/Web/CSS/animation-delay
[MDN_Repeat]: https://developer.mozilla.org/en-US/docs/Web/CSS/animation-iteration-count
[MDN_Direction]: https://developer.mozilla.org/en-US/docs/Web/CSS/animation-direction
[MDN_Fill_Mode]: https://developer.mozilla.org/en-US/docs/Web/CSS/animation-fill-mode
[MDN_Play_State]: https://developer.mozilla.org/en-US/docs/Web/CSS/animation-play-state
[Animate_in]: ./animation/animate-in-out.md#animate-in
[Animate_out]: ./animation/animate-in-out.md#animate-out
[Docs_Blur_In]: ./filters/blur.md#blur-in-
[Docs_Blur_Out]: ./filters/blur.md#blur-out-
[Docs_Fade_In]: ./effects/fade.md#fade-in-
[Docs_Fade_Out]: ./effects/fade.md#fade-out-
[Docs_Zoom_In]: ./transforms/zoom.md#zoom-in-
[Docs_Zoom_Out]: ./transforms/zoom.md#zoom-out-
[Docs_Spin_In]: ./transforms/spin.md#spin-in-
[Docs_Spin_Out]: ./transforms/spin.md#spin-out-
[Docs_Slide_In_From_Top]: ./transforms/slide.md#slide-in-from-top-
[Docs_Slide_In_From_Bottom]: ./transforms/slide.md#slide-in-from-bottom-
[Docs_Slide_In_From_Left]: ./transforms/slide.md#slide-in-from-left-
[Docs_Slide_In_From_Right]: ./transforms/slide.md#slide-in-from-right-
[Docs_Slide_In_From_Start]: ./transforms/slide.md#slide-in-from-start-
[Docs_Slide_In_From_End]: ./transforms/slide.md#slide-in-from-end-
[Docs_Slide_Out_To_Top]: ./transforms/slide.md#slide-out-to-top-
[Docs_Slide_Out_To_Bottom]: ./transforms/slide.md#slide-out-to-bottom-
[Docs_Slide_Out_To_Left]: ./transforms/slide.md#slide-out-to-left-
[Docs_Slide_Out_To_Right]: ./transforms/slide.md#slide-out-to-right-
[Docs_Slide_Out_To_Start]: ./transforms/slide.md#slide-out-to-start-
[Docs_Slide_Out_To_End]: ./transforms/slide.md#slide-out-to-end-
[Docs_Shadow_In]: ./effects/shadow.md#shadow-in-
[Docs_Shadow_Out]: ./effects/shadow.md#shadow-out-
