# Animation Delay

## `animation-delay-*`

> [!NOTE]
> Until the next major version, `delay-*` also sets `animation-delay`, so do not use it on the same element as `animation-delay-*`: which one wins depends on the values. To set a transition delay that differs from the animation delay, use `animation-delay-*` with an arbitrary `[transition-delay:<value>]`.

<table>
<thead>
<tr>
<th>Class</th>
<th>Styles</th>
</tr>
</thead>
<tbody>
<tr>
<td>

`animation-delay-<number>`

</td>
<td>

```css
animation-delay: <number>ms;
```

</td>
</tr>
<tr>
<td>

`animation-delay-initial`

</td>
<td>

```css
animation-delay: initial;
```

</td>
</tr>
<tr>
<td>

`animation-delay-(<custom-property>)`

</td>
<td>

```css
animation-delay: var(<custom-property>);
```

</td>
</tr>
<tr>
<td>

`animation-delay-[<value>]`

</td>
<td>

```css
animation-delay: <value>;
```

</td>
</tr>
</tbody>
</table>

## `delay-*`

<table>
<thead>
<tr>
<th>Class</th>
<th>Styles</th>
</tr>
</thead>
<tbody>
<tr>
<td>

`delay-<number>`

</td>
<td>

```css
animation-delay: <number>ms;
```

</td>
</tr>
<tr>
<td>

`delay-initial`

</td>
<td>

```css
animation-delay: initial;
```

</td>
</tr>
<tr>
<td>

`delay-(<custom-property>)`

</td>
<td>

```css
animation-delay: var(<custom-property>);
```

</td>
</tr>
<tr>
<td>

`delay-[<value>]`

</td>
<td>

```css
animation-delay: <value>;
```

</td>
</tr>
</tbody>
</table>

<!-- Links -->

[MDN_Delay]: https://developer.mozilla.org/en-US/docs/Web/CSS/animation-delay
