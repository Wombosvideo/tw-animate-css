# Blur

Use the `blur-in-{amount}` and `blur-out-{amount}` utilities to set the blur an element enters from or exits to.

> [!NOTE]
> You also need to apply [`animate-in`][Animate_in] or [`animate-out`][Animate_out] classes respectively.

## `blur-in-*`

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

`blur-in`

</td>
<td>

```css
--tw-enter-blur: 20px;
```

</td>
</tr>
<tr>
<td>

`blur-in-<number>`

</td>
<td>

```css
--tw-enter-blur: calc(<number> * 1px);
```

</td>
</tr>
<tr>
<td>

`blur-in-(<custom-property>)`

</td>
<td>

```css
--tw-enter-blur: var(<custom-property>);
```

</td>
</tr>
<tr>
<td>

`blur-in-[<value>]`

</td>
<td>

```css
--tw-enter-blur: <value>;
```

</td>
</tr>
</tbody>
</table>

## `blur-out-*`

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

`blur-out`

</td>
<td>

```css
--tw-exit-blur: 20px;
```

</td>
</tr>
<tr>
<td>

`blur-out-<number>`

</td>
<td>

```css
--tw-exit-blur: calc(<number> * 1px);
```

</td>
</tr>
<tr>
<td>

`blur-out-(<custom-property>)`

</td>
<td>

```css
--tw-exit-blur: var(<custom-property>);
```

</td>
</tr>
<tr>
<td>

`blur-out-[<value>]`

</td>
<td>

```css
--tw-exit-blur: <value>;
```

</td>
</tr>
</tbody>
</table>

## Usage

```html
<!-- Unblur on enter -->
<div class="animate-in blur-in">...</div>

<!-- Blur by 8px on exit -->
<div class="animate-out blur-out-8">...</div>
```

<img src="../../assets/blur.svg" alt="animate-in with blur-in, blur-in-8 and blur-in-2: each box sharpens from a 20px, 8px and 2px blur" width="600" />

## Related Pages

- Previous: [Translate](../transforms/slide.md)
- Next: [Shadow](../effects/shadow.md)

<!-- Links -->

[Animate_in]: ../animation/animate-in-out.md#animate-in
[Animate_out]: ../animation/animate-in-out.md#animate-out
