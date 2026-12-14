# Scale

Use the `zoom-in-{amount}` and `zoom-out-{amount}` utilities to set the scale an element enters from or exits to.

> [!NOTE]
> You also need to apply [`animate-in`][Animate_in] or [`animate-out`][Animate_out] classes respectively.

> [!WARNING]
> In older browsers (Safari before 16.4, Firefox before 128), a zoom class with a value that is not a number or a percentage, such as `zoom-in-[45deg]` or the v3 shorthand `zoom-in-[--x]`, can drop a slide or spin on the same element.

> [!NOTE]
> A multiple of 5 from `0` to `100` also writes its theme form, with the same value: `zoom-in-50` writes `calc(50 * 1%)`, then `.5`. The `<number>` rows below show the first form.

> [!NOTE]
> A `-` in front of a class with a value negates it: `-zoom-in-50` sets `--tw-enter-scale: calc(50 * -1%)`, then `calc(.5 * -1)`, `-zoom-out-75` sets `--tw-exit-scale: calc(75 * -1%)`, then `calc(.75 * -1)`, and `-zoom-in-[0.5]` and `-zoom-in-(--my-scale)` work the same way. The bare `zoom-in` and `zoom-out` have no negative form.

## `zoom-in-*`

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

`zoom-in`

</td>
<td>

```css
--tw-enter-scale: 0;
```

</td>
</tr>
<tr>
<td>

`zoom-in-<number>`

</td>
<td>

```css
--tw-enter-scale: calc(<number> * 1%);
```

</td>
</tr>
<tr>
<td>

`zoom-in-(<custom-property>)`

</td>
<td>

```css
--tw-enter-scale: var(<custom-property>);
```

</td>
</tr>
<tr>
<td>

`zoom-in-[<value>]`

</td>
<td>

```css
--tw-enter-scale: <value>;
```

</td>
</tr>
</tbody>
</table>

## `zoom-out-*`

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

`zoom-out`

</td>
<td>

```css
--tw-exit-scale: 0;
```

</td>
</tr>
<tr>
<td>

`zoom-out-<number>`

</td>
<td>

```css
--tw-exit-scale: calc(<number> * 1%);
```

</td>
</tr>
<tr>
<td>

`zoom-out-(<custom-property>)`

</td>
<td>

```css
--tw-exit-scale: var(<custom-property>);
```

</td>
</tr>
<tr>
<td>

`zoom-out-[<value>]`

</td>
<td>

```css
--tw-exit-scale: <value>;
```

</td>
</tr>
</tbody>
</table>

## Usage

```html
<!-- Zoom in from 95% -->
<div class="animate-in zoom-in-95">...</div>

<!-- Zoom out to 75% -->
<div class="animate-out zoom-out-75">...</div>
```

<img src="../../assets/zoom.svg" alt="animate-in with zoom-in, zoom-in-50 and zoom-in-95: each box grows from 0, 50% and 95% scale" width="600" />

## Related Pages

- Previous: [Opacity](../effects/fade.md)
- Next: [Rotate](./spin.md)

<!-- Links -->

[Animate_in]: ../animation/animate-in-out.md#animate-in
[Animate_out]: ../animation/animate-in-out.md#animate-out
