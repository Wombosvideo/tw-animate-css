# Shadow

Use the `shadow-in-{size}` and `shadow-out-{size}` utilities to animate an element's box shadow as it enters or exits.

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

<table>
<thead>
<tr>
<th>Class</th>
<th>Properties</th>
</tr>
</thead>
<tbody>
<tr>
<td>

`shadow-in`

</td>
<td>

```css
--tw-enter-shadow: 0 0 #0000;
animation:
  enter <timing>,
  enter-shadow <timing>;
```

</td>
</tr>
<tr>
<td>

`shadow-in-<size>`

</td>
<td>

```css
--tw-enter-shadow: var(--shadow-<size>);
animation:
  enter <timing>,
  enter-shadow <timing>;
```

</td>
</tr>
<tr>
<td>

`shadow-in-(<custom-property>)`

</td>
<td>

```css
--tw-enter-shadow: var(<custom-property>);
animation:
  enter <timing>,
  enter-shadow <timing>;
```

</td>
</tr>
<tr>
<td>

`shadow-in-[<value>]`

</td>
<td>

```css
--tw-enter-shadow: <value>;
animation:
  enter <timing>,
  enter-shadow <timing>;
```

</td>
</tr>
</tbody>
</table>

## `shadow-out-*`

<table>
<thead>
<tr>
<th>Class</th>
<th>Properties</th>
</tr>
</thead>
<tbody>
<tr>
<td>

`shadow-out`

</td>
<td>

```css
--tw-exit-shadow: 0 0 #0000;
animation:
  exit <timing>,
  exit-shadow <timing>;
```

</td>
</tr>
<tr>
<td>

`shadow-out-<size>`

</td>
<td>

```css
--tw-exit-shadow: var(--shadow-<size>);
animation:
  exit <timing>,
  exit-shadow <timing>;
```

</td>
</tr>
<tr>
<td>

`shadow-out-(<custom-property>)`

</td>
<td>

```css
--tw-exit-shadow: var(<custom-property>);
animation:
  exit <timing>,
  exit-shadow <timing>;
```

</td>
</tr>
<tr>
<td>

`shadow-out-[<value>]`

</td>
<td>

```css
--tw-exit-shadow: <value>;
animation:
  exit <timing>,
  exit-shadow <timing>;
```

</td>
</tr>
</tbody>
</table>

`<size>` is any key of Tailwind CSS's [`--shadow-*` theme][TailwindCSS_Shadow]: `2xs`, `xs`, `sm`, `md`, `lg`, `xl` or `2xl` by default. `inner` also compiles, from Tailwind CSS's deprecated `--shadow-inner`, and writes its value inline in place of `var(--shadow-inner)`.

## Usage

<!-- prettier-ignore -->
```html
<div
  class="data-[state=open]:shadow-in data-[state=open]:fade-in-0 data-[state=closed]:shadow-out
    data-[state=closed]:fade-out-0 shadow-lg"
>
  <!-- enters from no shadow to shadow-lg, and exits back to none -->
</div>
```

<img src="../../assets/shadow.svg" alt="shadow-in, then shadow-out, on a shadow-xl shadow-indigo-500/50 box: the shadow grows in, then fades out" width="600" />

## Related Pages

- Previous: [Blur](../filters/blur.md)
- Next: [Animation Duration](../animation/duration.md)

<!-- Links -->

[Animate_in]: ../animation/animate-in-out.md#animate-in
[Animate_out]: ../animation/animate-in-out.md#animate-out
[Docs_Duration]: ../animation/duration.md
[Docs_Ease]: ../animation/ease.md
[Docs_Delay]: ../animation/delay.md
[Docs_Repeat]: ../animation/repeat.md
[Docs_Direction]: ../animation/direction.md
[Docs_Fill_Mode]: ../animation/fill-mode.md
[TailwindCSS_Shadow]: https://tailwindcss.com/docs/box-shadow
