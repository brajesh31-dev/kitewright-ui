# Flight Log Disclosure

A field notebook discloses notes using a native `details` element with a native summary. Opening the disclosure unfolds the three drawings one after another, like a foldout sheet, while the actual note enters the DOM's visible flow. Use it for comments, field notes, or conditional supplementary information.

```html
<script type="module" src="./components/flight-log/index.js"></script>
<kw-flight-log label="Ridge route notes">
  <p>Departures start after the next weather briefing.</p>
</kw-flight-log>
```

The unnamed slot receives the note body. Add `open` for initial expansion, or set the boolean `open` property from a script. `value` is an alias for `open`. The `label` defaults to “Flight notes.” Treat the attributes as configuration and put long content into the slot; an empty slot shows a fictional sample note.

A native summary toggle dispatches one bubbling, composed `kitewright-change` event with `detail: {value: boolean}` when it changes the reflected open state. Direct property writes update the underlying native disclosure without emitting the custom event. Supports Tab navigation and Enter or Space through native summary semantics. With reduced motion the folds are applied immediately, and the actual text is never gated on the illustration.
