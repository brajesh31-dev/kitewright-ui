# Architecture

Kitewright is a static site and an ESM library. The same component module
is imported from its demo, from a deferred gallery card and from the
component subpath in an installed package.

```mermaid
flowchart LR
 A[Gallery catalog] --> B{Card visible or deep linked}
 B --> C[Import component]
 D[Standalone demo] --> C
 E[Application package subpath] --> C
 C --> F[Native or semantic input]
 F --> G[Normalize and update]
 G --> H[Paint animated or reduced scene]
 G --> I[Event with documented value]
 I --> J[Host decides storage or application actions]
```

The catalog describes the entry alongside its name and explanation, not its
domain state. Shadow DOM scopes illustrated controls to their own host.
Neither other controls nor the gallery pass around implicit global state.
Registering one tag in isolation must not register a second tag.

Movement is downstream of model state. Animation and optional audio do not
gate keyboard input, data reporting or events. Use compositions rather than
binding a full-gallery renderer to each raw pointer movement. At disconnect,
close cancellable work such as scheduled frames or optional sound resources.
The packaged code does not require the gallery's example data or HTTP server.
