# Animation Fill Mode

Use the `fill-mode-{keyword}` utilities to control an element's [`animation-fill-mode`](https://developer.mozilla.org/en-US/docs/Web/CSS/animation-fill-mode).

## `fill-mode-*`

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

`fill-mode-none`

</td>
<td>

```css
animation-fill-mode: none;
--tw-animation-fill-mode: none;
```

</td>
</tr>
<tr>
<td>

`fill-mode-forwards`

</td>
<td>

```css
animation-fill-mode: forwards;
--tw-animation-fill-mode: forwards;
```

</td>
</tr>
<tr>
<td>

`fill-mode-backwards`

</td>
<td>

```css
animation-fill-mode: backwards;
--tw-animation-fill-mode: backwards;
```

</td>
</tr>
<tr>
<td>

`fill-mode-both`

</td>
<td>

```css
animation-fill-mode: both;
--tw-animation-fill-mode: both;
```

</td>
</tr>
<tr>
<td>

`fill-mode-initial`

</td>
<td>

```css
animation-fill-mode: initial;
--tw-animation-fill-mode: initial;
```

</td>
</tr>
<tr>
<td>

`fill-mode-(<custom-property>)`

</td>
<td>

```css
animation-fill-mode: var(<custom-property>);
--tw-animation-fill-mode: var(<custom-property>);
```

</td>
</tr>
<tr>
<td>

`fill-mode-[<value>]`

</td>
<td>

```css
animation-fill-mode: <value>;
--tw-animation-fill-mode: <value>;
```

</td>
</tr>
</tbody>
</table>

## Usage

```html
<!-- Stay hidden after the exit -->
<div class="animate-out fade-out fill-mode-forwards">...</div>

<!-- Stay hidden through the delay -->
<div class="animate-in fade-in fill-mode-both animation-delay-500">...</div>
```

## Related Pages

- Previous: [Animation Direction](./direction.md)
- Next: [Animation Play State](./play-state.md)

<!-- Links -->

[MDN_Fill_Mode]: https://developer.mozilla.org/en-US/docs/Web/CSS/animation-fill-mode
