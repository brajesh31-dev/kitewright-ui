# Flight Queue

Arrange three dispatch tickets on an illustrated rooftop launch rack. Each ticket holds an originally drawn paper sail, so its color and shape move with its name instead of changing independently. Releasing a valid drag settles the selected ticket against the wood rail. Neighbor positions and the status announcement update from the same order.

```html
<script type="module" src="./components/flight-queue/index.js"></script>
<kw-flight-queue value="dawn,gull,ember"></kw-flight-queue>
```

| API | Behavior |
| --- | --- |
| `value` attribute | A comma-separated permutation of `dawn`, `gull`, and `ember`. Missing or invalid values revert to the original order. |
| `.value` property | Read the current order as a copy. Set with an array or comma-separated string to replace the order without firing an event. The attribute is the configuration; a user reorder does not rewrite it. |
| `disabled` | Disables drag, keyboard and move buttons. |
| `kitewright-change` | A composed, bubbling event with `detail.value` equal to the ordered ID array. Fires once per committed user reorder. |

Pointer interaction drags a handle between slots; it uses pointer capture and cancels cleanly if interrupted. Select a handle to use the Move earlier/later buttons, or press Alt + Up/Down on a focused handle for a one-position move. At either boundary, the unavailable direction is disabled. After a move the same ticket retains focus. Reduced motion keeps position, focus, highlighting and feedback without motion.

This illustrated component is meant for the supplied launch set. A general reorderable list needs application-defined identities and appropriate item text; passing different IDs here does not create additional tickets. The gallery does not send dispatch requests.
