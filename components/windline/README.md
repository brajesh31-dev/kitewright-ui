# Windline

Windline is an illustrated integer range control, not a wind simulation. The
same selection that changes the native range raises the kite, pulls slack
from its line, turns the rooftop spool and moves the cloth and the ribbons.

```html
<script type="module" src="./components/windline/index.js"></script>
<kw-windline value="18"></kw-windline>
```

## Value and events

`value` is a reflected integer attribute and property, clamped to 0–100.
Invalid values revert to 18. Set the property to change the scene from code;
only a user's slider, gust, or reset action emits the bubbling and composed
`kitewright-change` event. Read its percentage from `event.detail.value`.

```js
const line = document.querySelector('kw-windline');
line.value = 45;
line.addEventListener('kitewright-change', (event) => {
  console.log(event.detail.value);
});
```

## Animation and accessibility

The browser's actual range handles pointer, touch and keyboard. Arrows
change the value and Home/End reach the bounds. A deliberate gust starts
with a short spool preload, then the sail climbs and the delayed tail settles.
The control sleeps after the displayed state catches up. Reduced-motion
users get the final pose and same values without the staged animation.
Audio is generated locally and opt-in per element. Sound is decoration,
not feedback that someone must hear to use the control.
