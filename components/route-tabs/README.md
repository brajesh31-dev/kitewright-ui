# Route Tabs

The route table connects an accessible tablist to a specific launch map. Three illustrated route alternatives are printed on one survey plate: West Ridge, Canal Bend, and Orchard Gap. Selecting a tab immediately swaps its briefing and changes the ink route, landing marker, and light patch; motion is not required to read the selection.

```html
<script type="module" src="./components/route-tabs/index.js"></script>
<kw-route-tabs value="canal"></kw-route-tabs>
```

## State and events

| Surface | Contract |
| --- | --- |
| `value` | One of `ridge`, `canal`, or `orchard`. Unrecognized input falls back to `ridge`. |
| `kitewright-change` | Bubbles out of the shadow root with `detail: {value}` when a person selects a different route. Programmatic writes do not emit it. |

Left and Right wrap between routes. Home and End select the endpoints. The selected tab is the sole tablist item in the tab order; pressing Tab next enters the current briefing. Motion uses a finite dash reveal and a landing light accent. Reduced-motion users get immediate route and briefing changes, and the component does not need animation frames while idle.

These are fictional routes for illustrating selection behavior, not published flight guidance. The module registers only `kw-route-tabs`, loads no external art, and can be imported on a server for its pure `routeId` helper.
