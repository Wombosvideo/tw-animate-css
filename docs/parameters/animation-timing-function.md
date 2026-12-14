# Animation Timing Function

`ease-*` is Tailwind's own utility. It sets `--tw-ease`, which the tw-animate-css animations (`animate-in`, `animate-out`, accordion, collapsible and the shadow classes) read as their timing function, and Tailwind's `transition-timing-function`. It sets no `animation-timing-function`, so it changes no other animation. `ease-initial` sets only `--tw-ease: initial`, which brings back each animation's default.

## `ease-*`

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

`ease-linear`

</td>
<td>

```css
--tw-ease: linear;
transition-timing-function: linear;
```

</td>
</tr>
<tr>
<td>

`ease-in`

</td>
<td>

```css
--tw-ease: var(--ease-in); /* cubic-bezier(0.4, 0, 1, 1) */
transition-timing-function: var(--ease-in);
```

</td>
</tr>
<tr>
<td>

`ease-out`

</td>
<td>

```css
--tw-ease: var(--ease-out); /* cubic-bezier(0, 0, 0.2, 1) */
transition-timing-function: var(--ease-out);
```

</td>
</tr>
<tr>
<td>

`ease-in-out`

</td>
<td>

```css
--tw-ease: var(--ease-in-out); /* cubic-bezier(0.4, 0, 0.2, 1) */
transition-timing-function: var(--ease-in-out);
```

</td>
</tr>
<tr>
<td>

`ease-initial`

</td>
<td>

```css
--tw-ease: initial;
```

</td>
</tr>
<tr>
<td>

`ease-(<custom-property>)`

</td>
<td>

```css
--tw-ease: var(<custom-property>);
transition-timing-function: var(<custom-property>);
```

</td>
</tr>
<tr>
<td>

`ease-[<value>]`

</td>
<td>

```css
--tw-ease: <value>;
transition-timing-function: <value>;
```

</td>
</tr>
</tbody>
</table>

> [!NOTE]
> This utility is not defined in `tw-animate-css` and is included only for completeness. Check out the [Tailwind CSS documentation][TailwindCSS_Easing] to see the actual implementation.

<!-- Links -->

[TailwindCSS_Easing]: https://tailwindcss.com/docs/transition-timing-function
