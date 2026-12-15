<p align="center"><img src="./assets/banner.svg" alt="Kitewright UI: paper kite in gold moonlight above indigo roofs." width="1100"></p>

# Kitewright UI

**Ten illustrated Web Components from a rooftop workshop.** A range input
tightens the thread, a queue rearranges launch entries, and a progress
display winds line back onto a spool. The illustration changes because
someone did something, not because a decorative loop is running.

`10 distinct controls` · `Native ESM` · `No runtime dependencies` · `MIT`

## 📚 Contents

- [What makes it different](#what-makes-it-different)
- [Controls](#controls)
- [Run the gallery](#run-the-gallery)
- [Install and import](#install-and-import)
- [Example](#example)
- [Artwork and accessibility](#artwork-and-accessibility)
- [Repository layout](#repository-layout)
- [Testing and distribution](#testing-and-distribution)
- [Contributing and license](#contributing-and-license)

## What makes it different

Kitewright starts with real input behavior. Every scene has a practical
value or action, appropriate labels and a distinct visual response. The
gallery doesn't own component state: each component is an independent
module with an isolated demo, documented API and type declarations.
There is no external font service, no framework to install, and no
site-wide graphics loop.

## Controls

| Control | Job | Isolated demo | API |
| --- | --- | --- | --- |
| Windline | Integer range | [Play](./components/windline/demo.html) | [Guide](./components/windline/README.md) |
| Sail Swatch | Single visual selection | [Play](./components/sail-swatch/demo.html) | [Guide](./components/sail-swatch/README.md) |
| Seam Window | Two bounded limits | [Play](./components/seam-window/demo.html) | [Guide](./components/seam-window/README.md) |
| Lantern Switch | Reversible boolean | [Play](./components/lantern-switch/demo.html) | [Guide](./components/lantern-switch/README.md) |
| Route Tabs | Associated tab panels | [Play](./components/route-tabs/demo.html) | [Guide](./components/route-tabs/README.md) |
| Preflight Checks | Independent selections | [Play](./components/preflight-checks/demo.html) | [Guide](./components/preflight-checks/README.md) |
| Flight Log | Disclosure | [Play](./components/flight-log/demo.html) | [Guide](./components/flight-log/README.md) |
| Flight Queue | Reorder a small sequence | [Play](./components/flight-queue/demo.html) | [Guide](./components/flight-queue/README.md) |
| Flight Ledger | Civil calendar date | [Play](./components/flight-ledger/demo.html) | [Guide](./components/flight-ledger/README.md) |
| Spool Progress | Report measured completion | [Play](./components/spool-progress/demo.html) | [Guide](./components/spool-progress/README.md) |

## Run the gallery

Use Node 22 or later. From the checkout, run `npm start` and open
`http://127.0.0.1:4177/`. The server is a loopback development tool, not a
backend. To create a portable site, run `npm run build`, then
`node scripts/serve.mjs dist`. Open individual demos from a gallery card or
the table above. A local copy does not need external artwork or network
access.

## Install and import

Browser users can vendor one component directory and import its module.
Package users can import a named subpath such as
`@brajesh31-dev/kitewright-ui/windline`, or import the umbrella entry to
register all ten controls. [Installation](./docs/INSTALL.md) explains local
archives, registry scope, package access and testing.

## Example

```html
<script type="module" src="./components/windline/index.js"></script>
<kw-windline value="18"></kw-windline>
<script type="module">
  const line = document.querySelector('kw-windline');
  line.addEventListener('kitewright-change', ({ detail }) => {
    console.log('Tension settings:', detail.value);
  });
</script>
```

The running app owns persistence and submitting values. Components do not
require a network endpoint. Read the per-control guide before sharing event
handlers: some values are numbers, others are enum values, a civil date,
or an ordered sequence. The scenes are not physics or safety simulations.

## Artwork and accessibility

The workshop palette is indigo sky, vermilion sail, amber moon and vellum.
Directional marks, paper texture and small shadows belong to the illustrated
objects. Windline briefly loads the reel before a gust takes the sail; the
cloth arrives before the tail. Other controls use their own visual sequence.
See [the art direction](./docs/ART-DIRECTION.md) for the rationale.

Keyboard and touch both control the same model. Reduced motion uses the
same final pose without the kinetic sequence, and optional audio is off
by default. Later gallery cards load when visible or deep-linked, not at
first paint. See [accessibility](./docs/ACCESSIBILITY.md) and
[performance](./docs/PERFORMANCE.md).

## Repository layout

```text
index.html / gallery.js     Gallery, catalog and deferred loading
components/<id>/            Independent modules, demos, guides and tests
assets/                     Original illustration for the root documentation
docs/                       Art, accessibility, engineering and release guides
scripts/                    Server, staging, package and browser checks
.github/                    CI, dependency updates and issue templates
```

## Testing and distribution

Run `npm test` for the models and registrations, `npm run check` for export,
size and file contracts, and `npm run test:browser` for Chromium. The
[testing guide](./docs/TESTING.md) lists what CI does and does not prove.
Before labeling a release complete, verify the exact source, Pages revision,
checksums, browser ZIP, and umbrella GitHub package. None implies the others.

## Contributing and license

Start with the [contributor handbook](./CONTRIBUTING.md), then the
[documentation map](./docs/INDEX.md). For private security reports, see
[SECURITY.md](./SECURITY.md). Copyright © 2026 Brajesh Kumar. Original
Kitewright code and artwork are under the [MIT License](./LICENSE).
See [third-party notices](./THIRD_PARTY_NOTICES.md) for development tools.
