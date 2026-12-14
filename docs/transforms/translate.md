# Translate

Translate transforms can be used to slide elements in and out from different directions.

> [!NOTE]
> You also need to apply [`animate-in`][Animate_in] or [`animate-out`][Animate_out] classes respectively.

> [!NOTE]
> A number is spacing steps, so `slide-in-from-top-8` slides by `2rem` with the default spacing. It can step by `0.25`, such as `slide-in-from-top-0.5`, and `px` is `1px`, the same as Tailwind CSS's `translate-y-*`. A multiple of 5 from `0` to `100` is the exception: it is a percentage of the element, so `slide-in-from-top-50` slides by `50%`. A fraction such as `1/2`, and `full`, are percentages too. A custom property works bare, such as `slide-in-from-top-(--my-offset)`, or with a type hint, such as `slide-in-from-top-(length:--my-offset)`.

> [!TIP]
> To make a value read the same way in every version, write a fraction or an arbitrary value for a percentage, such as `slide-in-from-top-1/10` or `slide-in-from-top-[10%]`, and a spacing number otherwise. A multiple of 5 from `0` to `100` keeps reading as a percentage until the next major version, so `slide-in-from-top-10` slides by `10%`: for 10 spacing steps with the default spacing, write `slide-in-from-top-[2.5rem]`.

> [!NOTE]
> A `-` in front of a class with a value negates it, for every side: `-slide-in-from-top-4` sets `--tw-enter-translate-y: calc(4 * var(--spacing))`, `-slide-out-to-left-1/2` sets `--tw-exit-translate-x: calc(1 / 2 * 100%)`, and `-slide-in-from-bottom-[2rem]` sets `--tw-enter-translate-y: calc(2rem * -1)`. A negated class gives the same value as the opposite side, so `-slide-in-from-top-4` matches `slide-in-from-bottom-4`, and a negated `start` or `end` class flips both reading directions. The bare `slide-in-from-top` and the other bare slide classes have no negative form.

> [!WARNING]
> In older browsers (Safari before 16.4, Firefox before 128), a slide class with a value that is not a length, such as the v3 shorthand `slide-in-from-top-[--x]` or `[45deg]`, can drop a zoom or spin on the same element. The typed form `slide-in-from-top-(length:--x)` works everywhere.

## `slide-in-from-top-*`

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

`slide-in-from-top`

</td>
<td>

```css
--tw-enter-translate-y: -100%;
```

</td>
</tr>
<tr>
<td>

`slide-in-from-top-<number>`

</td>
<td>

```css
--tw-enter-translate-y: calc(<number> * var(--spacing) * -1);
```

</td>
</tr>
<tr>
<td>

`slide-in-from-top-(<custom-property>)`

</td>
<td>

```css
--tw-enter-translate-y: calc(var(<custom-property>) * -1);
```

</td>
</tr>
<tr>
<td>

`slide-in-from-top-[<value>]`

</td>
<td>

```css
--tw-enter-translate-y: calc(<value> * -1);
```

</td>
</tr>
<tr>
<td>

`-slide-in-from-top-<number>`

</td>
<td>

```css
--tw-enter-translate-y: calc(<number> * var(--spacing));
```

</td>
</tr>
<tr>
<td>

`-slide-in-from-top-(<custom-property>)`

</td>
<td>

```css
--tw-enter-translate-y: var(<custom-property>);
```

</td>
</tr>
<tr>
<td>

`-slide-in-from-top-[<value>]`

</td>
<td>

```css
--tw-enter-translate-y: <value>;
```

</td>
</tr>
</tbody>
</table>

## `slide-in-from-bottom-*`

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

`slide-in-from-bottom`

</td>
<td>

```css
--tw-enter-translate-y: 100%;
```

</td>
</tr>
<tr>
<td>

`slide-in-from-bottom-<number>`

</td>
<td>

```css
--tw-enter-translate-y: calc(<number> * var(--spacing));
```

</td>
</tr>
<tr>
<td>

`slide-in-from-bottom-(<custom-property>)`

</td>
<td>

```css
--tw-enter-translate-y: var(<custom-property>);
```

</td>
</tr>
<tr>
<td>

`slide-in-from-bottom-[<value>]`

</td>
<td>

```css
--tw-enter-translate-y: <value>;
```

</td>
</tr>
<tr>
<td>

`-slide-in-from-bottom-<number>`

</td>
<td>

```css
--tw-enter-translate-y: calc(<number> * var(--spacing) * -1);
```

</td>
</tr>
<tr>
<td>

`-slide-in-from-bottom-(<custom-property>)`

</td>
<td>

```css
--tw-enter-translate-y: calc(var(<custom-property>) * -1);
```

</td>
</tr>
<tr>
<td>

`-slide-in-from-bottom-[<value>]`

</td>
<td>

```css
--tw-enter-translate-y: calc(<value> * -1);
```

</td>
</tr>
</tbody>
</table>

## `slide-in-from-left-*`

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

`slide-in-from-left`

</td>
<td>

```css
--tw-enter-translate-x: -100%;
```

</td>
</tr>
<tr>
<td>

`slide-in-from-left-<number>`

</td>
<td>

```css
--tw-enter-translate-x: calc(<number> * var(--spacing) * -1);
```

</td>
</tr>
<tr>
<td>

`slide-in-from-left-(<custom-property>)`

</td>
<td>

```css
--tw-enter-translate-x: calc(var(<custom-property>) * -1);
```

</td>
</tr>
<tr>
<td>

`slide-in-from-left-[<value>]`

</td>
<td>

```css
--tw-enter-translate-x: calc(<value> * -1);
```

</td>
</tr>
<tr>
<td>

`-slide-in-from-left-<number>`

</td>
<td>

```css
--tw-enter-translate-x: calc(<number> * var(--spacing));
```

</td>
</tr>
<tr>
<td>

`-slide-in-from-left-(<custom-property>)`

</td>
<td>

```css
--tw-enter-translate-x: var(<custom-property>);
```

</td>
</tr>
<tr>
<td>

`-slide-in-from-left-[<value>]`

</td>
<td>

```css
--tw-enter-translate-x: <value>;
```

</td>
</tr>
</tbody>
</table>

## `slide-in-from-right-*`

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

`slide-in-from-right`

</td>
<td>

```css
--tw-enter-translate-x: 100%;
```

</td>
</tr>
<tr>
<td>

`slide-in-from-right-<number>`

</td>
<td>

```css
--tw-enter-translate-x: calc(<number> * var(--spacing));
```

</td>
</tr>
<tr>
<td>

`slide-in-from-right-(<custom-property>)`

</td>
<td>

```css
--tw-enter-translate-x: var(<custom-property>);
```

</td>
</tr>
<tr>
<td>

`slide-in-from-right-[<value>]`

</td>
<td>

```css
--tw-enter-translate-x: <value>;
```

</td>
</tr>
<tr>
<td>

`-slide-in-from-right-<number>`

</td>
<td>

```css
--tw-enter-translate-x: calc(<number> * var(--spacing) * -1);
```

</td>
</tr>
<tr>
<td>

`-slide-in-from-right-(<custom-property>)`

</td>
<td>

```css
--tw-enter-translate-x: calc(var(<custom-property>) * -1);
```

</td>
</tr>
<tr>
<td>

`-slide-in-from-right-[<value>]`

</td>
<td>

```css
--tw-enter-translate-x: calc(<value> * -1);
```

</td>
</tr>
</tbody>
</table>

## `slide-in-from-start-*`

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

`slide-in-from-start`

</td>
<td>

```css
&:dir(ltr) {
  --tw-enter-translate-x: -100%;
}
&:dir(rtl) {
  --tw-enter-translate-x: 100%;
}
```

</td>
</tr>
<tr>
<td>

`slide-in-from-start-<number>`

</td>
<td>

```css
&:dir(ltr) {
  --tw-enter-translate-x: calc(<number> * var(--spacing) * -1);
}
&:dir(rtl) {
  --tw-enter-translate-x: calc(<number> * var(--spacing));
}
```

</td>
</tr>
<tr>
<td>

`slide-in-from-start-(<custom-property>)`

</td>
<td>

```css
&:dir(ltr) {
  --tw-enter-translate-x: calc(var(<custom-property>) * -1);
}
&:dir(rtl) {
  --tw-enter-translate-x: var(<custom-property>);
}
```

</td>
</tr>
<tr>
<td>

`slide-in-from-start-[<value>]`

</td>
<td>

```css
&:dir(ltr) {
  --tw-enter-translate-x: calc(<value> * -1);
}
&:dir(rtl) {
  --tw-enter-translate-x: calc(<value>);
}
```

</td>
</tr>
<tr>
<td>

`-slide-in-from-start-<number>`

</td>
<td>

```css
&:dir(ltr) {
  --tw-enter-translate-x: calc(<number> * var(--spacing));
}
&:dir(rtl) {
  --tw-enter-translate-x: calc(<number> * var(--spacing) * -1);
}
```

</td>
</tr>
<tr>
<td>

`-slide-in-from-start-(<custom-property>)`

</td>
<td>

```css
&:dir(ltr) {
  --tw-enter-translate-x: var(<custom-property>);
}
&:dir(rtl) {
  --tw-enter-translate-x: calc(var(<custom-property>) * -1);
}
```

</td>
</tr>
<tr>
<td>

`-slide-in-from-start-[<value>]`

</td>
<td>

```css
&:dir(ltr) {
  --tw-enter-translate-x: <value>;
}
&:dir(rtl) {
  --tw-enter-translate-x: calc(<value> * -1);
}
```

</td>
</tr>
</tbody>
</table>

## `slide-in-from-end-*`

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

`slide-in-from-end`

</td>
<td>

```css
&:dir(ltr) {
  --tw-enter-translate-x: 100%;
}
&:dir(rtl) {
  --tw-enter-translate-x: -100%;
}
```

</td>
</tr>
<tr>
<td>

`slide-in-from-end-<number>`

</td>
<td>

```css
&:dir(ltr) {
  --tw-enter-translate-x: calc(<number> * var(--spacing));
}
&:dir(rtl) {
  --tw-enter-translate-x: calc(<number> * var(--spacing) * -1);
}
```

</td>
</tr>
<tr>
<td>

`slide-in-from-end-(<custom-property>)`

</td>
<td>

```css
&:dir(ltr) {
  --tw-enter-translate-x: var(<custom-property>);
}
&:dir(rtl) {
  --tw-enter-translate-x: calc(var(<custom-property>) * -1);
}
```

</td>
</tr>
<tr>
<td>

`slide-in-from-end-[<value>]`

</td>
<td>

```css
&:dir(ltr) {
  --tw-enter-translate-x: calc(<value>);
}
&:dir(rtl) {
  --tw-enter-translate-x: calc(<value> * -1);
}
```

</td>
</tr>
<tr>
<td>

`-slide-in-from-end-<number>`

</td>
<td>

```css
&:dir(ltr) {
  --tw-enter-translate-x: calc(<number> * var(--spacing) * -1);
}
&:dir(rtl) {
  --tw-enter-translate-x: calc(<number> * var(--spacing));
}
```

</td>
</tr>
<tr>
<td>

`-slide-in-from-end-(<custom-property>)`

</td>
<td>

```css
&:dir(ltr) {
  --tw-enter-translate-x: calc(var(<custom-property>) * -1);
}
&:dir(rtl) {
  --tw-enter-translate-x: var(<custom-property>);
}
```

</td>
</tr>
<tr>
<td>

`-slide-in-from-end-[<value>]`

</td>
<td>

```css
&:dir(ltr) {
  --tw-enter-translate-x: calc(<value> * -1);
}
&:dir(rtl) {
  --tw-enter-translate-x: <value>;
}
```

</td>
</tr>
</tbody>
</table>

## `slide-out-to-top-*`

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

`slide-out-to-top`

</td>
<td>

```css
--tw-exit-translate-y: -100%;
```

</td>
</tr>
<tr>
<td>

`slide-out-to-top-<number>`

</td>
<td>

```css
--tw-exit-translate-y: calc(<number> * var(--spacing) * -1);
```

</td>
</tr>
<tr>
<td>

`slide-out-to-top-(<custom-property>)`

</td>
<td>

```css
--tw-exit-translate-y: calc(var(<custom-property>) * -1);
```

</td>
</tr>
<tr>
<td>

`slide-out-to-top-[<value>]`

</td>
<td>

```css
--tw-exit-translate-y: calc(<value> * -1);
```

</td>
</tr>
<tr>
<td>

`-slide-out-to-top-<number>`

</td>
<td>

```css
--tw-exit-translate-y: calc(<number> * var(--spacing));
```

</td>
</tr>
<tr>
<td>

`-slide-out-to-top-(<custom-property>)`

</td>
<td>

```css
--tw-exit-translate-y: var(<custom-property>);
```

</td>
</tr>
<tr>
<td>

`-slide-out-to-top-[<value>]`

</td>
<td>

```css
--tw-exit-translate-y: <value>;
```

</td>
</tr>
</tbody>
</table>

## `slide-out-to-bottom-*`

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

`slide-out-to-bottom`

</td>
<td>

```css
--tw-exit-translate-y: 100%;
```

</td>
</tr>
<tr>
<td>

`slide-out-to-bottom-<number>`

</td>
<td>

```css
--tw-exit-translate-y: calc(<number> * var(--spacing));
```

</td>
</tr>
<tr>
<td>

`slide-out-to-bottom-(<custom-property>)`

</td>
<td>

```css
--tw-exit-translate-y: var(<custom-property>);
```

</td>
</tr>
<tr>
<td>

`slide-out-to-bottom-[<value>]`

</td>
<td>

```css
--tw-exit-translate-y: <value>;
```

</td>
</tr>
<tr>
<td>

`-slide-out-to-bottom-<number>`

</td>
<td>

```css
--tw-exit-translate-y: calc(<number> * var(--spacing) * -1);
```

</td>
</tr>
<tr>
<td>

`-slide-out-to-bottom-(<custom-property>)`

</td>
<td>

```css
--tw-exit-translate-y: calc(var(<custom-property>) * -1);
```

</td>
</tr>
<tr>
<td>

`-slide-out-to-bottom-[<value>]`

</td>
<td>

```css
--tw-exit-translate-y: calc(<value> * -1);
```

</td>
</tr>
</tbody>
</table>

## `slide-out-to-left-*`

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

`slide-out-to-left`

</td>
<td>

```css
--tw-exit-translate-x: -100%;
```

</td>
</tr>
<tr>
<td>

`slide-out-to-left-<number>`

</td>
<td>

```css
--tw-exit-translate-x: calc(<number> * var(--spacing) * -1);
```

</td>
</tr>
<tr>
<td>

`slide-out-to-left-(<custom-property>)`

</td>
<td>

```css
--tw-exit-translate-x: calc(var(<custom-property>) * -1);
```

</td>
</tr>
<tr>
<td>

`slide-out-to-left-[<value>]`

</td>
<td>

```css
--tw-exit-translate-x: calc(<value> * -1);
```

</td>
</tr>
<tr>
<td>

`-slide-out-to-left-<number>`

</td>
<td>

```css
--tw-exit-translate-x: calc(<number> * var(--spacing));
```

</td>
</tr>
<tr>
<td>

`-slide-out-to-left-(<custom-property>)`

</td>
<td>

```css
--tw-exit-translate-x: var(<custom-property>);
```

</td>
</tr>
<tr>
<td>

`-slide-out-to-left-[<value>]`

</td>
<td>

```css
--tw-exit-translate-x: <value>;
```

</td>
</tr>
</tbody>
</table>

## `slide-out-to-right-*`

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

`slide-out-to-right`

</td>
<td>

```css
--tw-exit-translate-x: 100%;
```

</td>
</tr>
<tr>
<td>

`slide-out-to-right-<number>`

</td>
<td>

```css
--tw-exit-translate-x: calc(<number> * var(--spacing));
```

</td>
</tr>
<tr>
<td>

`slide-out-to-right-(<custom-property>)`

</td>
<td>

```css
--tw-exit-translate-x: var(<custom-property>);
```

</td>
</tr>
<tr>
<td>

`slide-out-to-right-[<value>]`

</td>
<td>

```css
--tw-exit-translate-x: <value>;
```

</td>
</tr>
<tr>
<td>

`-slide-out-to-right-<number>`

</td>
<td>

```css
--tw-exit-translate-x: calc(<number> * var(--spacing) * -1);
```

</td>
</tr>
<tr>
<td>

`-slide-out-to-right-(<custom-property>)`

</td>
<td>

```css
--tw-exit-translate-x: calc(var(<custom-property>) * -1);
```

</td>
</tr>
<tr>
<td>

`-slide-out-to-right-[<value>]`

</td>
<td>

```css
--tw-exit-translate-x: calc(<value> * -1);
```

</td>
</tr>
</tbody>
</table>

## `slide-out-to-start-*`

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

`slide-out-to-start`

</td>
<td>

```css
&:dir(ltr) {
  --tw-exit-translate-x: -100%;
}
&:dir(rtl) {
  --tw-exit-translate-x: 100%;
}
```

</td>
</tr>
<tr>
<td>

`slide-out-to-start-<number>`

</td>
<td>

```css
&:dir(ltr) {
  --tw-exit-translate-x: calc(<number> * var(--spacing) * -1);
}
&:dir(rtl) {
  --tw-exit-translate-x: calc(<number> * var(--spacing));
}
```

</td>
</tr>
<tr>
<td>

`slide-out-to-start-(<custom-property>)`

</td>
<td>

```css
&:dir(ltr) {
  --tw-exit-translate-x: calc(var(<custom-property>) * -1);
}
&:dir(rtl) {
  --tw-exit-translate-x: var(<custom-property>);
}
```

</td>
</tr>
<tr>
<td>

`slide-out-to-start-[<value>]`

</td>
<td>

```css
&:dir(ltr) {
  --tw-exit-translate-x: calc(<value> * -1);
}
&:dir(rtl) {
  --tw-exit-translate-x: calc(<value>);
}
```

</td>
</tr>
<tr>
<td>

`-slide-out-to-start-<number>`

</td>
<td>

```css
&:dir(ltr) {
  --tw-exit-translate-x: calc(<number> * var(--spacing));
}
&:dir(rtl) {
  --tw-exit-translate-x: calc(<number> * var(--spacing) * -1);
}
```

</td>
</tr>
<tr>
<td>

`-slide-out-to-start-(<custom-property>)`

</td>
<td>

```css
&:dir(ltr) {
  --tw-exit-translate-x: var(<custom-property>);
}
&:dir(rtl) {
  --tw-exit-translate-x: calc(var(<custom-property>) * -1);
}
```

</td>
</tr>
<tr>
<td>

`-slide-out-to-start-[<value>]`

</td>
<td>

```css
&:dir(ltr) {
  --tw-exit-translate-x: <value>;
}
&:dir(rtl) {
  --tw-exit-translate-x: calc(<value> * -1);
}
```

</td>
</tr>
</tbody>
</table>

## `slide-out-to-end-*`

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

`slide-out-to-end`

</td>
<td>

```css
&:dir(ltr) {
  --tw-exit-translate-x: 100%;
}
&:dir(rtl) {
  --tw-exit-translate-x: -100%;
}
```

</td>
</tr>
<tr>
<td>

`slide-out-to-end-<number>`

</td>
<td>

```css
&:dir(ltr) {
  --tw-exit-translate-x: calc(<number> * var(--spacing));
}
&:dir(rtl) {
  --tw-exit-translate-x: calc(<number> * var(--spacing) * -1);
}
```

</td>
</tr>
<tr>
<td>

`slide-out-to-end-(<custom-property>)`

</td>
<td>

```css
&:dir(ltr) {
  --tw-exit-translate-x: var(<custom-property>);
}
&:dir(rtl) {
  --tw-exit-translate-x: calc(var(<custom-property>) * -1);
}
```

</td>
</tr>
<tr>
<td>

`slide-out-to-end-[<value>]`

</td>
<td>

```css
&:dir(ltr) {
  --tw-exit-translate-x: calc(<value>);
}
&:dir(rtl) {
  --tw-exit-translate-x: calc(<value> * -1);
}
```

</td>
</tr>
<tr>
<td>

`-slide-out-to-end-<number>`

</td>
<td>

```css
&:dir(ltr) {
  --tw-exit-translate-x: calc(<number> * var(--spacing) * -1);
}
&:dir(rtl) {
  --tw-exit-translate-x: calc(<number> * var(--spacing));
}
```

</td>
</tr>
<tr>
<td>

`-slide-out-to-end-(<custom-property>)`

</td>
<td>

```css
&:dir(ltr) {
  --tw-exit-translate-x: calc(var(<custom-property>) * -1);
}
&:dir(rtl) {
  --tw-exit-translate-x: var(<custom-property>);
}
```

</td>
</tr>
<tr>
<td>

`-slide-out-to-end-[<value>]`

</td>
<td>

```css
&:dir(ltr) {
  --tw-exit-translate-x: calc(<value> * -1);
}
&:dir(rtl) {
  --tw-exit-translate-x: <value>;
}
```

</td>
</tr>
</tbody>
</table>

<!-- Links -->

[Animate_in]: ../animations/in-out.md#animate-in
[Animate_out]: ../animations/in-out.md#animate-out
