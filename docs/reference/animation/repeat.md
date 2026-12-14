# Animation Iteration Count

Utilities for setting how many times an animation runs.

## `repeat-*`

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

`repeat-<number>`

</td>
<td>

```css
animation-iteration-count: <number>;
--tw-animation-iteration-count: <number>;
```

</td>
</tr>
<tr>
<td>

`repeat-infinite`

</td>
<td>

```css
animation-iteration-count: infinite;
--tw-animation-iteration-count: infinite;
```

</td>
</tr>
<tr>
<td>

`repeat-initial`

</td>
<td>

```css
animation-iteration-count: initial;
--tw-animation-iteration-count: initial;
```

</td>
</tr>
<tr>
<td>

`repeat-(<custom-property>)`

</td>
<td>

```css
animation-iteration-count: var(<custom-property>);
--tw-animation-iteration-count: var(<custom-property>);
```

</td>
</tr>
<tr>
<td>

`repeat-[<value>]`

</td>
<td>

```css
animation-iteration-count: <value>;
--tw-animation-iteration-count: <value>;
```

</td>
</tr>
</tbody>
</table>

## Usage

```html
<!-- Spin in three times -->
<div class="animate-in spin-in repeat-3">...</div>

<!-- Zoom in and out forever -->
<div class="animate-in zoom-in-95 repeat-infinite direction-alternate">...</div>
```

<img src="../../assets/repeat.svg" alt="animate-in fade-in zoom-in duration-500 with repeat-1, repeat-2 and repeat-3: the boxes grow in once, twice and three times" width="600" />

Previous: [Animation Delay](./delay.md) · Next: [Animation Direction](./direction.md) · [Reference](../README.md)

<!-- Links -->

[MDN_Repeat]: https://developer.mozilla.org/en-US/docs/Web/CSS/animation-iteration-count
