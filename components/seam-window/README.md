# Seam Window

Configure a lower and upper percentage bound with two native sliders. Useful for an allowed band, a filter, or a tolerance setting. The two jaws follow the endpoint values, the seam stretches in response to the width of the band, and a separate ruler plots the selected interval.

```html
<script type="module" src="./index.js"></script>
<kw-seam-window low="22" high="70"></kw-seam-window>
```

Attributes `low` and `high` default to 18 and 65. Valid values round and clamp to integers from 0 to 100; a bulk update sorts a reversed interval. Reading `value` returns a fresh object shaped `{low:number, high:number}`. To set both endpoints atomically use `element.value = {low: 24, high: 82}`. A single endpoint property or user edit cannot cross the other endpoint and leaves it unchanged. The `disabled` property/attribute disables both sliders.

A user edit emits the bubbling and composed `kitewright-change` event with the new span in `event.detail.value`; external writes do not. Tab reaches each slider separately and native arrow, Home and End controls work. Each slider has an accessible separate label and a spoken percentage. The motion responds to current values and has no running idle timer. Reduced motion keeps the cross-section and readouts but removes transition timing and accent dust. The numbers are UI input, not physical kite safety recommendations.
