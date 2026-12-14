# Caret Blink Animation

Utilities for making a caret or cursor blink.

## `animate-caret-blink`

Animation for a blinking caret/cursor effect. This animation is typically used in text input fields to indicate where the user can type.

```css
animation: caret-blink 1.25s ease-out infinite;

@keyframes caret-blink {
  0%,
  70%,
  100% {
    opacity: 1;
  }
  20%,
  50% {
    opacity: 0;
  }
}
```

## Usage

```html
<span class="animate-caret-blink">|</span>
```

<img src="../../assets/caret-blink.svg" alt="animate-caret-blink on a caret after npm i tw-animate-css: the caret fades out and back in every 1.25 s" width="600" />

Previous: [Collapsible Animations](./collapsible.md) · Next: [Animation Duration](./duration.md) · [Reference](../README.md)
