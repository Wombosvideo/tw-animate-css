# Animation Direction

Utilities for setting whether an animation plays forwards, backwards or alternates between the two.

## `direction-*`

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

`direction-normal`

</td>
<td>

```css
animation-direction: normal;
--tw-animation-direction: normal;
```

</td>
</tr>
<tr>
<td>

`direction-reverse`

</td>
<td>

```css
animation-direction: reverse;
--tw-animation-direction: reverse;
```

</td>
</tr>
<tr>
<td>

`direction-alternate`

</td>
<td>

```css
animation-direction: alternate;
--tw-animation-direction: alternate;
```

</td>
</tr>
<tr>
<td>

`direction-alternate-reverse`

</td>
<td>

```css
animation-direction: alternate-reverse;
--tw-animation-direction: alternate-reverse;
```

</td>
</tr>
<tr>
<td>

`direction-initial`

</td>
<td>

```css
animation-direction: initial;
--tw-animation-direction: initial;
```

</td>
</tr>
<tr>
<td>

`direction-(<custom-property>)`

</td>
<td>

```css
animation-direction: var(<custom-property>);
--tw-animation-direction: var(<custom-property>);
```

</td>
</tr>
<tr>
<td>

`direction-[<value>]`

</td>
<td>

```css
animation-direction: <value>;
--tw-animation-direction: <value>;
```

</td>
</tr>
</tbody>
</table>

## Usage

```html
<!-- Zoom in, then back out, forever -->
<div class="animate-in zoom-in-95 repeat-infinite direction-alternate">...</div>
```

<img src="../../assets/direction.svg" alt="animate-in fade-in slide-in-from-left-8 repeat-2 duration-500 with direction-reverse, direction-alternate and direction-alternate-reverse: the boxes slide out twice, in then out, and out then in" width="600" />

Previous: [Animation Iteration Count](./repeat.md) · Next: [Animation Fill Mode](./fill-mode.md) · [Reference](../README.md)

<!-- Links -->

[MDN_Direction]: https://developer.mozilla.org/en-US/docs/Web/CSS/animation-direction
