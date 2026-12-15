# Flight Ledger

Choose a local calendar date to mark a rooftop dispatch. The stamp strikes down onto a layered ledger illustration, a small ink figure appears, and the die returns. The underlying picker is the browser’s date control, and its value is a civil date: there is no conversion through UTC or a local timezone.

```html
<script type="module" src="./components/flight-ledger/index.js"></script>
<form>
  <kw-flight-ledger name="dispatch" min="2026-01-01" max="2027-12-31"
    value="2026-12-16" required></kw-flight-ledger>
  <button>Save in this application</button>
</form>
```

| API | Behavior |
| --- | --- |
| `value` attribute | Initial/reset date in `YYYY-MM-DD`, or empty. |
| `.value` property | The current civil date or empty. Assigning does not send a user event or animate the stamp. |
| `min`, `max` | Optional inclusive bounds. Dates outside them remain invalid and are not submitted. |
| `name`, `required`, `disabled` | Use standard form-associated custom-element behavior, including disabled fieldsets and native reset. |
| `kitewright-change` | Composed and bubbling; `detail.value` is a date string or an empty string after a valid clear. Invalid choices do not emit a committed value. |

The native picker’s presentation differs by platform. Keyboard, touch and autofill semantics come from the native control. The status text explains range errors and also names the accepted date. With reduced motion, the mark changes immediately. The element does not store or transmit dates; connect it to the host application if persistence is needed.
