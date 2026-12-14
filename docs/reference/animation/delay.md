# Animation Delay

Use the `animation-delay-{amount}` utilities to control an element's [`animation-delay`](https://developer.mozilla.org/en-US/docs/Web/CSS/animation-delay).

A theme key, such as `75`, `500` or `1000`, also writes its theme form, with the same value: `animation-delay-500` writes `calc(500 * 1ms)`, then `.5s`. The `<number>` rows below show the first form.

## `animation-delay-*`

> [!NOTE]
> Until the next major version, `delay-*` also sets `animation-delay`, so do not use it on the same element as `animation-delay-*`: which one wins depends on the values. To set a transition delay that differs from the animation delay, use `animation-delay-*` with an arbitrary `[transition-delay:<value>]`.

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

`animation-delay-<number>`

</td>
<td>

```css
--tw-animation-delay: calc(<number> * 1ms);
animation-delay: calc(<number> * 1ms);
```

</td>
</tr>
<tr>
<td>

`animation-delay-initial`

</td>
<td>

```css
--tw-animation-delay: initial;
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
--tw-animation-delay: var(<custom-property>);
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
--tw-animation-delay: <value>;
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
<th>Properties</th>
</tr>
</thead>
<tbody>
<tr>
<td>

`delay-<number>`

</td>
<td>

```css
transition-delay: <number>ms;
animation-delay: calc(<number> * 1ms);
--tw-animation-delay: calc(<number> * 1ms);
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
--tw-animation-delay: initial;
```

</td>
</tr>
<tr>
<td>

`delay-(<custom-property>)`

</td>
<td>

```css
transition-delay: var(<custom-property>);
animation-delay: var(<custom-property>);
--tw-animation-delay: var(<custom-property>);
```

</td>
</tr>
<tr>
<td>

`delay-[<value>]`

</td>
<td>

```css
transition-delay: <value>;
animation-delay: <value>;
--tw-animation-delay: <value>;
```

</td>
</tr>
</tbody>
</table>

With a whole number, `delay-*` also sets Tailwind's `transition-delay`; a decimal such as `delay-2.5` sets only the animation delay.

## Usage

```html
<!-- Stagger three entrances, each hidden until it starts -->
<div class="animate-in fade-in fill-mode-both animation-delay-150">...</div>
<div class="animate-in fade-in fill-mode-both animation-delay-300">...</div>
<div class="animate-in fade-in fill-mode-both animation-delay-700">...</div>
```

<img src="../../assets/timing.svg" alt="animate-in fade-in slide-in-from-bottom-4 with animation-duration-300, animation-duration-1000 and animation-delay-500: the boxes enter fast, slow and late" width="600" />

## Related Pages

- Previous: [Animation Timing Function](./ease.md)
- Next: [Animation Iteration Count](./repeat.md)

<!-- Links -->

[MDN_Delay]: https://developer.mozilla.org/en-US/docs/Web/CSS/animation-delay
