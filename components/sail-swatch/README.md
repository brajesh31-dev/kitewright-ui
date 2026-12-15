# Sail Swatch

Select exactly one finish with a native radio group. Selection updates the finished paper color, highlights, stitch thread and ambient reflection; the effect is not a row of colored rectangles. Suitable as a finish or theme picker. Artwork is drawn as layered inline SVG and needs no image service.

```html
<script type="module" src="./index.js"></script>
<kw-sail-swatch value="indigo"></kw-sail-swatch>
```

The `value` attribute and property accept `persimmon`, `indigo`, `mulberry`, and `pine`; invalid values resolve to `persimmon`. The boolean `disabled` attribute/property disables the selection controls. A user selection emits the bubbling and composed `kitewright-change` event with `detail.value` set to the selected ID. External writes update UI without emitting an event.

Tab focuses the selected radio and arrow keys move among finishes. Every finish has a visible text label. Under reduced motion, the paper changes color without the exchange bend, reflective wipe, or flecks. Option metadata is also available from the immutable `sails` export. This preview does not persist selection or submit a native form field on its own.
