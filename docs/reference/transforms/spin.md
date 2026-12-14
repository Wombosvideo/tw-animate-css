# Rotate

Use the `spin-in-{amount}` and `spin-out-{amount}` utilities to set the rotation an element enters from or exits to.

> [!NOTE]
> You also need to apply [`animate-in`][Animate_in] or [`animate-out`][Animate_out] classes respectively.

> [!WARNING]
> In older browsers (Safari before 16.4, Firefox before 128), a spin class with a value that is not an angle, such as `spin-in-[2rem]` or the v3 shorthand `spin-in-[--x]`, can drop a slide or zoom on the same element.

> [!NOTE]
> A `-` in front of a class negates it: `-spin-in` and `-spin-out` set `-30deg`, `-spin-in-90` sets `--tw-enter-rotate: calc(90 * -1deg)`, and `-spin-out-[45deg]` and `-spin-out-(--my-angle)` work the same way.

## `spin-in-*`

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

`spin-in`

</td>
<td>

```css
--tw-enter-rotate: 30deg;
```

</td>
</tr>
<tr>
<td>

`spin-in-<number>`

</td>
<td>

```css
--tw-enter-rotate: calc(<number> * 1deg);
```

</td>
</tr>
<tr>
<td>

`spin-in-(<custom-property>)`

</td>
<td>

```css
--tw-enter-rotate: var(<custom-property>);
```

</td>
</tr>
<tr>
<td>

`spin-in-[<value>]`

</td>
<td>

```css
--tw-enter-rotate: <value>;
```

</td>
</tr>
</tbody>
</table>

## `spin-out-*`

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

`spin-out`

</td>
<td>

```css
--tw-exit-rotate: 30deg;
```

</td>
</tr>
<tr>
<td>

`spin-out-<number>`

</td>
<td>

```css
--tw-exit-rotate: calc(<number> * 1deg);
```

</td>
</tr>
<tr>
<td>

`spin-out-(<custom-property>)`

</td>
<td>

```css
--tw-exit-rotate: var(<custom-property>);
```

</td>
</tr>
<tr>
<td>

`spin-out-[<value>]`

</td>
<td>

```css
--tw-exit-rotate: <value>;
```

</td>
</tr>
</tbody>
</table>

## Usage

```html
<!-- Spin in from 30deg -->
<div class="animate-in spin-in">...</div>

<!-- Spin out to -90deg -->
<div class="animate-out -spin-out-90">...</div>
```

<img src="../../assets/spin.svg" alt="animate-in with spin-in, spin-in-90 and -spin-in-90: each box turns into place, the last one the other way" width="600" />

## Related Pages

- Previous: [Scale](./zoom.md)
- Next: [Translate](./slide.md)

<!-- Links -->

[Animate_in]: ../animation/animate-in-out.md#animate-in
[Animate_out]: ../animation/animate-in-out.md#animate-out
