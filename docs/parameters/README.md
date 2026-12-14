# Parameters

Parameter classes are used to modify the behavior of the animation classes. They are used to set the duration, delay, and other properties of the animation.

This index covers both halves: [timing](#timing) classes set how an animation runs, and [transform](#transforms) classes set the styles it starts from or ends at. Each class family's page is named after its class.

Each page's rows show the CSS Tailwind CSS v4.3.5 compiles for the class with the default import, the `--tw-animation-*` variable the animations read included, where `<number>`, `<custom-property>` and `<value>` stand for the value in the class name: `animation-delay-7` compiles to `calc(7 * 1ms)`. A theme value also writes its theme form, with the same value: `animation-delay-500` writes `calc(500 * 1ms)`, then `0.5s`.

## Timing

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

Transforms are used to modify how an element is rendered on the screen. They are used to set the position, size, and rotation of an element.

In the context of animations, transforms define the starting and ending styles of the animated element.

> [!NOTE]
> You also need to apply [`animate-in`][Animate_in] or [`animate-out`][Animate_out] classes respectively.

| Class                                                 | Description                                                                                                                                                                                                                                                                                                 |
| ----------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| [`blur-in`][Docs_Blur_In]                             | Blurs the element in from `20px`.                                                                                                                                                                                                                                                                           |
| [`blur-in-*`][Docs_Blur_In]                           | Blurs the element in from the specified value. Possible values: Any `<number>` (pixels) or any other `[<value>]`.                                                                                                                                                                                           |
| [`blur-out`][Docs_Blur_Out]                           | Blurs the element out to `20px`.                                                                                                                                                                                                                                                                            |
| [`blur-out-*`][Docs_Blur_Out]                         | Blurs the element out to the specified value. Possible values: Any `<number>` (pixels) or any other `[<value>]`.                                                                                                                                                                                            |
| [`fade-in`][Docs_Fade_In]                             | Fades the element in from `opacity: 0`.                                                                                                                                                                                                                                                                     |
| [`fade-in-*`][Docs_Fade_In]                           | Fades the element in from the specified value. Possible values: Any `<number>` (percentage) or any other `[<value>]`.                                                                                                                                                                                       |
| [`fade-out`][Docs_Fade_Out]                           | Fades the element out to `opacity: 0`.                                                                                                                                                                                                                                                                      |
| [`fade-out-*`][Docs_Fade_Out]                         | Fades the element out to the specified value. Possible values: Any `<number>` (percentage) or any other `[<value>]`.                                                                                                                                                                                        |
| [`zoom-in`][Docs_Zoom_In]                             | Zooms the element in from `scale3D(0,0,0)`.                                                                                                                                                                                                                                                                 |
| [`zoom-in-*`][Docs_Zoom_In]                           | Zooms the element in from the specified value. Possible values: Any `<number>` (percentage) or any other `[<value>]`. A `-` prefix negates it, such as `-zoom-in-50`.                                                                                                                                       |
| [`zoom-out`][Docs_Zoom_Out]                           | Zooms the element out to `scale3D(0,0,0)`.                                                                                                                                                                                                                                                                  |
| [`zoom-out-*`][Docs_Zoom_Out]                         | Zooms the element out to the specified value. Possible values: Any `<number>` (percentage) or any other `[<value>]`. A `-` prefix negates it, such as `-zoom-out-75`.                                                                                                                                       |
| [`spin-in`][Docs_Spin_In]                             | Spins the element in from `rotate(30deg)`. A `-` prefix negates it, such as `-spin-in`.                                                                                                                                                                                                                     |
| [`spin-in-*`][Docs_Spin_In]                           | Spins the element in from the specified value. Possible values: Any `<number>` (degrees) or any other `[<value>]`. A `-` prefix negates it, such as `-spin-in-90`.                                                                                                                                          |
| [`spin-out`][Docs_Spin_Out]                           | Spins the element out to `rotate(30deg)`. A `-` prefix negates it, such as `-spin-out`.                                                                                                                                                                                                                     |
| [`spin-out-*`][Docs_Spin_Out]                         | Spins the element out to the specified value. Possible values: Any `<number>` (degrees) or any other `[<value>]`. A `-` prefix negates it, such as `-spin-out-45`.                                                                                                                                          |
| [`slide-in-from-top`][Docs_Slide_In_From_Top]         | Slides the element in from the top (`100%`).                                                                                                                                                                                                                                                                |
| [`slide-in-from-top-*`][Docs_Slide_In_From_Top]       | Slides the element in from the top by the specified value. Possible values: a multiple of 5 from `0` to `100`, a fraction or `full` (percentage), any other whole number (spacing steps), or any other `[<value>]`.                                                                                         |
| [`slide-in-from-bottom`][Docs_Slide_In_From_Bottom]   | Slides the element in from the bottom (`100%`).                                                                                                                                                                                                                                                             |
| [`slide-in-from-bottom-*`][Docs_Slide_In_From_Bottom] | Slides the element in from the bottom by the specified value. Possible values: a multiple of 5 from `0` to `100`, a fraction or `full` (percentage), any other whole number (spacing steps), or any other `[<value>]`.                                                                                      |
| [`slide-in-from-left`][Docs_Slide_In_From_Left]       | Slides the element in from the left (`100%`).                                                                                                                                                                                                                                                               |
| [`slide-in-from-left-*`][Docs_Slide_In_From_Left]     | Slides the element in from the left by the specified value. Possible values: a multiple of 5 from `0` to `100`, a fraction or `full` (percentage), any other whole number (spacing steps), or any other `[<value>]`.                                                                                        |
| [`slide-in-from-right`][Docs_Slide_In_From_Right]     | Slides the element in from the right (`100%`).                                                                                                                                                                                                                                                              |
| [`slide-in-from-right-*`][Docs_Slide_In_From_Right]   | Slides the element in from the right by the specified value. Possible values: a multiple of 5 from `0` to `100`, a fraction or `full` (percentage), any other whole number (spacing steps), or any other `[<value>]`.                                                                                       |
| [`slide-in-from-start`][Docs_Slide_In_From_Start]     | Slides the element in from `inline-start` (`100%`). Corresponds to `slide-in-from-left` in LTR and `slide-in-from-right` in RTL.                                                                                                                                                                            |
| [`slide-in-from-start-*`][Docs_Slide_In_From_Start]   | Slides the element in from `inline-start` by the specified value. Corresponds to `slide-in-from-left-*` in LTR and `slide-in-from-right-*` in RTL. Possible values: a multiple of 5 from `0` to `100`, a fraction or `full` (percentage), any other whole number (spacing steps), or any other `[<value>]`. |
| [`slide-in-from-end`][Docs_Slide_In_From_End]         | Slides the element in from `inline-end` (`100%`). Corresponds to `slide-in-from-right` in LTR and `slide-in-from-left` in RTL.                                                                                                                                                                              |
| [`slide-in-from-end-*`][Docs_Slide_In_From_End]       | Slides the element in from `inline-end` by the specified value. Corresponds to `slide-in-from-right-*` in LTR and `slide-in-from-left-*` in RTL. Possible values: a multiple of 5 from `0` to `100`, a fraction or `full` (percentage), any other whole number (spacing steps), or any other `[<value>]`.   |
| [`slide-out-to-top`][Docs_Slide_Out_To_Top]           | Slides the element out to the top (`100%`).                                                                                                                                                                                                                                                                 |
| [`slide-out-to-top-*`][Docs_Slide_Out_To_Top]         | Slides the element out to the top by the specified value. Possible values: a multiple of 5 from `0` to `100`, a fraction or `full` (percentage), any other whole number (spacing steps), or any other `[<value>]`.                                                                                          |
| [`slide-out-to-bottom`][Docs_Slide_Out_To_Bottom]     | Slides the element out to the bottom (`100%`).                                                                                                                                                                                                                                                              |
| [`slide-out-to-bottom-*`][Docs_Slide_Out_To_Bottom]   | Slides the element out to the bottom by the specified value. Possible values: a multiple of 5 from `0` to `100`, a fraction or `full` (percentage), any other whole number (spacing steps), or any other `[<value>]`.                                                                                       |
| [`slide-out-to-left`][Docs_Slide_Out_To_Left]         | Slides the element out to the left (`100%`).                                                                                                                                                                                                                                                                |
| [`slide-out-to-left-*`][Docs_Slide_Out_To_Left]       | Slides the element out to the left by the specified value. Possible values: a multiple of 5 from `0` to `100`, a fraction or `full` (percentage), any other whole number (spacing steps), or any other `[<value>]`.                                                                                         |
| [`slide-out-to-right`][Docs_Slide_Out_To_Right]       | Slides the element out to the right (`100%`).                                                                                                                                                                                                                                                               |
| [`slide-out-to-right-*`][Docs_Slide_Out_To_Right]     | Slides the element out to the right by the specified value. Possible values: a multiple of 5 from `0` to `100`, a fraction or `full` (percentage), any other whole number (spacing steps), or any other `[<value>]`.                                                                                        |
| [`slide-out-to-start`][Docs_Slide_Out_To_Start]       | Slides the element out to `inline-start` (`100%`). Corresponds to `slide-out-to-left` in LTR and `slide-out-to-right` in RTL.                                                                                                                                                                               |
| [`slide-out-to-start-*`][Docs_Slide_Out_To_Start]     | Slides the element out to `inline-start` by the specified value. Corresponds to `slide-out-to-left-*` in LTR and `slide-out-to-right-*` in RTL. Possible values: a multiple of 5 from `0` to `100`, a fraction or `full` (percentage), any other whole number (spacing steps), or any other `[<value>]`.    |
| [`slide-out-to-end`][Docs_Slide_Out_To_End]           | Slides the element out to `inline-end` (`100%`). Corresponds to `slide-out-to-right` in LTR and `slide-out-to-left` in RTL.                                                                                                                                                                                 |
| [`slide-out-to-end-*`][Docs_Slide_Out_To_End]         | Slides the element out to `inline-end` by the specified value. Corresponds to `slide-out-to-right-*` in LTR and `slide-out-to-left-*` in RTL. Possible values: a multiple of 5 from `0` to `100`, a fraction or `full` (percentage), any other whole number (spacing steps), or any other `[<value>]`.      |
| [`shadow-in`][Docs_Shadow_In]                         | Animates the box shadow in from none (`0 0 #0000`). Runs the `animate-in` animation itself.                                                                                                                                                                                                                 |
| [`shadow-in-*`][Docs_Shadow_In]                       | Animates the box shadow in from the specified value. Runs the `animate-in` animation itself. Possible values: a `--shadow-*` theme key, `(<custom-property>)`, or any other `[<value>]`.                                                                                                                    |
| [`shadow-out`][Docs_Shadow_Out]                       | Animates the box shadow out to none (`0 0 #0000`). Runs the `animate-out` animation itself.                                                                                                                                                                                                                 |
| [`shadow-out-*`][Docs_Shadow_Out]                     | Animates the box shadow out to the specified value. Runs the `animate-out` animation itself. Possible values: a `--shadow-*` theme key, `(<custom-property>)`, or any other `[<value>]`.                                                                                                                    |

<!-- Links -->

[TailwindCSS_Duration]: https://tailwindcss.com/docs/transition-duration
[TailwindCSS_Easing]: https://tailwindcss.com/docs/transition-timing-function
[TailwindCSS_Delay]: https://tailwindcss.com/docs/transition-delay
[Docs_Duration]: ./duration.md
[Docs_Ease]: ./ease.md
[Docs_Delay]: ./delay.md
[Docs_Repeat]: ./repeat.md
[Docs_Direction]: ./direction.md
[Docs_Fill_Mode]: ./fill-mode.md
[Docs_Running]: ./play-state.md#running
[Docs_Paused]: ./play-state.md#paused
[Docs_Play_State]: ./play-state.md#play-state-
[MDN_Duration]: https://developer.mozilla.org/en-US/docs/Web/CSS/animation-duration
[MDN_Ease]: https://developer.mozilla.org/en-US/docs/Web/CSS/animation-timing-function
[MDN_Delay]: https://developer.mozilla.org/en-US/docs/Web/CSS/animation-delay
[MDN_Repeat]: https://developer.mozilla.org/en-US/docs/Web/CSS/animation-iteration-count
[MDN_Direction]: https://developer.mozilla.org/en-US/docs/Web/CSS/animation-direction
[MDN_Fill_Mode]: https://developer.mozilla.org/en-US/docs/Web/CSS/animation-fill-mode
[MDN_Play_State]: https://developer.mozilla.org/en-US/docs/Web/CSS/animation-play-state
[Animate_in]: ../animations/animate-in-out.md#animate-in
[Animate_out]: ../animations/animate-in-out.md#animate-out
[Docs_Blur_In]: ./blur.md#blur-in-
[Docs_Blur_Out]: ./blur.md#blur-out-
[Docs_Fade_In]: ./fade.md#fade-in-
[Docs_Fade_Out]: ./fade.md#fade-out-
[Docs_Zoom_In]: ./zoom.md#zoom-in-
[Docs_Zoom_Out]: ./zoom.md#zoom-out-
[Docs_Spin_In]: ./spin.md#spin-in-
[Docs_Spin_Out]: ./spin.md#spin-out-
[Docs_Slide_In_From_Top]: ./slide.md#slide-in-from-top-
[Docs_Slide_In_From_Bottom]: ./slide.md#slide-in-from-bottom-
[Docs_Slide_In_From_Left]: ./slide.md#slide-in-from-left-
[Docs_Slide_In_From_Right]: ./slide.md#slide-in-from-right-
[Docs_Slide_In_From_Start]: ./slide.md#slide-in-from-start-
[Docs_Slide_In_From_End]: ./slide.md#slide-in-from-end-
[Docs_Slide_Out_To_Top]: ./slide.md#slide-out-to-top-
[Docs_Slide_Out_To_Bottom]: ./slide.md#slide-out-to-bottom-
[Docs_Slide_Out_To_Left]: ./slide.md#slide-out-to-left-
[Docs_Slide_Out_To_Right]: ./slide.md#slide-out-to-right-
[Docs_Slide_Out_To_Start]: ./slide.md#slide-out-to-start-
[Docs_Slide_Out_To_End]: ./slide.md#slide-out-to-end-
[Docs_Shadow_In]: ./shadow.md#shadow-in-
[Docs_Shadow_Out]: ./shadow.md#shadow-out-
