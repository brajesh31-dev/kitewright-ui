# Spool Progress

A native determinate progress indicator with a hand-built tabletop reel as its visual companion. External values change the winding line, the exposed spokes and the final catch position together. There is no idle loop, fake download, timer or self-running progress. The caller is the only source of truth.

```html
<script type="module" src="./components/spool-progress/index.js"></script>
<kw-spool-progress id="retrieval" label="Line retrieved" max="80" value="26"></kw-spool-progress>
<script type="module">
  const meter = document.getElementById('retrieval');
  // Write an actual result supplied by your application:
  meter.value = 42;
</script>
```

| API | Behavior |
| --- | --- |
| `value` | A finite number between zero and `max`. Invalid input is displayed as zero; values outside the range are clamped. Fractional values are accepted. |
| `max` | A positive, finite number; defaults to 100. A value of zero or less uses the default. |
| `label` | Visible, programmatically associated progress name. Defaults to “Line retrieved.” |
| `kitewright-change` | Not emitted. A progress indicator displays supplied state and does not edit it. |

The native progress element exposes current and maximum values to assistive technology. The percentage next to the title is rounded for scanning, but does not replace the real numeric value. Artwork is hidden from assistive technology because it duplicates progress visually. If reduced motion is enabled, the reel jumps to position and still indicates completion. Decorative strokes stop moving when values stop arriving.
