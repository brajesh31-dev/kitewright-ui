# Preflight Checks

Four independent checkboxes update the marks on an illustrated field clipboard. The native controls are the source of interaction and remain readable regardless of the illustration. The check marks disappear if a person unchecks an item. A round ink seal appears only when the fourth item is checked; this represents completeness, not safety certification.

```html
<script type="module" src="./components/preflight-checks/index.js"></script>
<kw-preflight-checks value="sail bridle"></kw-preflight-checks>
```

The `value` attribute takes a space-separated list. The `value` property returns a new array of recognized keys in display order. It also accepts an array on assignment so a form controller can load saved state. Duplicates and unknown keys are ignored.

| Key | Display label |
| --- | --- |
| `sail` | Inspect the sail |
| `bridle` | Check the bridle |
| `clearance` | Clear the launch area |
| `retrieval` | Confirm the retrieval plan |

A user edit dispatches a bubbling, composed `kitewright-change` event with `detail: {value}`. Programmatic writes do not dispatch it. The component does not encode field values in an enclosing form. Applications needing submission should read the array or mirror it in named inputs.

Tab and Space use native checkbox behavior. The art draws each press as one finite ink stroke; its readiness seal reflects actual state and works without motion. The status text and focus stay in the native controls. The windline shift and stroke transitions are disabled when reduced motion is preferred.
