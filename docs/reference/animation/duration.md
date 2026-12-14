# Animation Duration

Use the `animation-duration-{amount}` utilities to control an element's [`animation-duration`](https://developer.mozilla.org/en-US/docs/Web/CSS/animation-duration).

## `animation-duration-*`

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

`animation-duration-<number>`

</td>
<td>

```css
--tw-animation-duration: calc(<number> * 1ms);
animation-duration: calc(<number> * 1ms);
```

</td>
</tr>
<tr>
<td>

`animation-duration-initial`

</td>
<td>

```css
--tw-animation-duration: initial;
animation-duration: initial;
```

</td>
</tr>
<tr>
<td>

`animation-duration-(<custom-property>)`

</td>
<td>

```css
--tw-animation-duration: var(<custom-property>);
animation-duration: var(<custom-property>);
```

</td>
</tr>
<tr>
<td>

`animation-duration-[<value>]`

</td>
<td>

```css
--tw-animation-duration: <value>;
animation-duration: <value>;
```

</td>
</tr>
</tbody>
</table>

## `duration-*`

> [!CAUTION]
> Using this utility to set `animation-duration` is deprecated and support will be removed in a future version. This is because with the old approach it wasn't possible to set different durations for transitions and animations.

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

`duration-<number>`

</td>
<td>

```css
--tw-duration: <number>ms;
transition-duration: <number>ms;
```

</td>
</tr>
<tr>
<td>

`duration-initial`

</td>
<td>

```css
--tw-duration: initial;
```

</td>
</tr>
<tr>
<td>

`duration-(<custom-property>)`

</td>
<td>

```css
--tw-duration: var(<custom-property>);
transition-duration: var(<custom-property>);
```

</td>
</tr>
<tr>
<td>

`duration-[<value>]`

</td>
<td>

```css
--tw-duration: <value>;
transition-duration: <value>;
```

</td>
</tr>
</tbody>
</table>

> [!NOTE]
> The `duration-*` utility is not defined in `tw-animate-css` and is included only for completeness. It sets `--tw-duration`, which the enter, exit, accordion, collapsible and shadow animations read as their duration, and also Tailwind's own `transition-duration`. With neither set, the duration is 150ms, or 200ms for accordion and collapsible. Use `animation-duration-*` to set the animation's duration alone. `duration-<number>` takes a whole number: `duration-2.5` writes no rule. Check out the [Tailwind CSS documentation][TailwindCSS_Duration] to see the actual implementation.

## Usage

```html
<!-- A quick fade and a slow fade -->
<div class="animate-in fade-in animation-duration-300">...</div>
<div class="animate-in fade-in animation-duration-700">...</div>
```

<img src="../../assets/timing.svg" alt="animate-in fade-in slide-in-from-bottom-4 with animation-duration-300, animation-duration-1000 and animation-delay-500: the boxes enter fast, slow and late" width="600" />

## Related Pages

- Previous: [Shadow](../effects/shadow.md)
- Next: [Animation Timing Function](./ease.md)

<!-- Links -->

[TailwindCSS_Duration]: https://tailwindcss.com/docs/transition-duration
