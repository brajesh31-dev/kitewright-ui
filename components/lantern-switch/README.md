# Lantern Switch

A native binary switch for a lighting preference or a permission-free opt-in. A separate brass shutter, glass pane, flame, and field of reflected light explain the same state as the text readout; the art is not the only indication that the switch is on.

```html
<script type="module" src="./index.js"></script>
<kw-lantern-switch checked></kw-lantern-switch>
```

| Interface | Meaning |
| --- | --- |
| `checked` attribute/property | Presence means on. Use `el.checked = false` to switch off; `checked="false"` is still on. |
| `value` property | Boolean alias of `checked`. |
| `disabled` | Native checkbox suppression; does not change the selected value. |
| `kitewright-change` | On a user change, bubbles across shadow boundaries and has `detail.value: boolean`. |

The host does not emit change events for programmatic updates. Tab reaches the native switch, and Space or clicking the actual label toggles it. Reduced motion removes the shutter and light transitions. No timer runs while idle and no media is fetched. An enclosing form can read the component value in its submit handler; the custom element does not itself submit a form field.
