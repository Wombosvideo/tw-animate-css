# Animation Play State

Use the `running` and `paused` utilities to control an element's [`animation-play-state`](https://developer.mozilla.org/en-US/docs/Web/CSS/animation-play-state).

## `running`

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

`running`

</td>
<td>

```css
animation-play-state: running;
```

</td>
</tr>
</tbody>
</table>

## `paused`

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

`paused`

</td>
<td>

```css
animation-play-state: paused;
```

</td>
</tr>
</tbody>
</table>

## `play-state-*`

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

`play-state-initial`

</td>
<td>

```css
animation-play-state: initial;
```

</td>
</tr>
<tr>
<td>

`play-state-(<custom-property>)`

</td>
<td>

```css
animation-play-state: var(<custom-property>);
```

</td>
</tr>
<tr>
<td>

`play-state-[<value>]`

</td>
<td>

```css
animation-play-state: <value>;
```

</td>
</tr>
</tbody>
</table>

## Usage

```html
<!-- Spin forever, and pause on hover -->
<div class="animate-in spin-in-90 repeat-infinite hover:paused">...</div>
```

## Related Pages

- Previous: [Animation Fill Mode](./fill-mode.md)
- Next: [Accordion Animations](./accordion.md)

<!-- Links -->

[MDN_Play_State]: https://developer.mozilla.org/en-US/docs/Web/CSS/animation-play-state
