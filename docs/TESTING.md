# Testing and evidence

Install the locked development tools with `npm ci --ignore-scripts`.
Install the browser with `npx --no-install playwright install chromium`,
then run `npm test`, `npm run check`, and `npm run test:browser`.
On Linux CI use Playwright's documented browser dependencies. An existing
Chromium is accepted through `KITEWRIGHT_CHROMIUM`.

| Gate | What it checks |
| --- | --- |
| Node tests | Bounds, value normalization, package isolation and component contracts |
| Package contract | Ten independent subpaths and their guides/types, clean pack list and 2 MB budget |
| Chromium | Live gallery, keyboard, pointer or touch paths, deep links, standalone demos and reduced motion |
| CodeQL and secrets/malware | Analysis and scans independently of the functional tests |
| Hosted gallery and registry | Exact Pages revision, version, downloads and integrity after publication |

## Acceptance evidence

Keep the exact commit reviewed. Separate a local browser pass from hosted
deployment and release signals. Report a failed check by name. An HTTP 200
for the gallery isn't proof that a nested demo exists. A package name in a
README isn't proof it is published. When evaluating performance, include
viewport and input, and don't treat one run as a cross-device benchmark.

For a control change, test its bounded or empty state, its normal path, and
its reduced-motion state. Add a focused regression when shipping a fix.
Do not replace all native semantics with click handlers just to make
automated tests easier.
