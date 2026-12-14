# Opacity

Use the `fade-in-{amount}` and `fade-out-{amount}` utilities to set the opacity an element enters from or exits to.

> [!NOTE]
> You also need to apply [`animate-in`][Animate_in] or [`animate-out`][Animate_out] classes respectively.

> [!NOTE]
> A multiple of 5 from `0` to `100` also writes its theme form, with the same value: `fade-in-50` writes `calc(50 / 100)`, then `.5`. The `<number>` rows below show the first form.

## `fade-in-*`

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

`fade-in`

</td>
<td>

```css
--tw-enter-opacity: 0;
```

</td>
</tr>
<tr>
<td>

`fade-in-<number>`

</td>
<td>

```css
--tw-enter-opacity: calc(<number> / 100);
```

</td>
</tr>
<tr>
<td>

`fade-in-(<custom-property>)`

</td>
<td>

```css
--tw-enter-opacity: var(<custom-property>);
```

</td>
</tr>
<tr>
<td>

`fade-in-[<value>]`

</td>
<td>

```css
--tw-enter-opacity: <value>;
```

</td>
</tr>
</tbody>
</table>

## `fade-out-*`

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

`fade-out`

</td>
<td>

```css
--tw-exit-opacity: 0;
```

</td>
</tr>
<tr>
<td>

`fade-out-<number>`

</td>
<td>

```css
--tw-exit-opacity: calc(<number> / 100);
```

</td>
</tr>
<tr>
<td>

`fade-out-(<custom-property>)`

</td>
<td>

```css
--tw-exit-opacity: var(<custom-property>);
```

</td>
</tr>
<tr>
<td>

`fade-out-[<value>]`

</td>
<td>

```css
--tw-exit-opacity: <value>;
```

</td>
</tr>
</tbody>
</table>

## Usage

```html
<!-- Fade in from transparent -->
<div class="animate-in fade-in">...</div>

<!-- Fade out to half opacity -->
<div class="animate-out fade-out-50">...</div>
```

<img src="../../assets/fade.svg" alt="animate-in with fade-in, fade-in-25 and fade-in-50: each box fades in from 0, 25% and 50% opacity" width="600" />

## Related Pages

- Previous: [Enter/Exit Animations](../animation/animate-in-out.md)
- Next: [Scale](../transforms/zoom.md)

<!-- Links -->

[Animate_in]: ../animation/animate-in-out.md#animate-in
[Animate_out]: ../animation/animate-in-out.md#animate-out
