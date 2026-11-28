# PDF Dark Mode Toggle

Sine mod for Zen: adds a toolbar button that flips the `user.pdf.invert` pref.
Pair it with a pref-gated rule in your profile's `chrome/userContent.css`:

```css
@media -moz-pref("user.pdf.invert") {
  #viewerContainer > #viewer > .page > .canvasWrapper > canvas {
    filter: grayscale(100%) invert(100%);
  }
}
```
