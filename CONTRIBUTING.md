# Contributing to Kitewright

Thank you for helping make these controls more useful. Start with the
[documentation map](./docs/INDEX.md), then the guide for the affected
component. Propose the interaction before drawing its effects: what is the
user trying to do, what native behavior already solves part of it, and
what does the new visual make clearer?

## Set up a change

Use a normal branch based on main. Install the locked tools with
`npm ci --ignore-scripts`, start the loopback gallery using `npm start`,
and open the standalone demo for the control you're changing. Keep
application-specific persistence or network calls out of the component.
When touching several things, make each file change reviewable and avoid
mixing an API correction with unrelated reformatting.

## Code and semantics

Prefer a native input, button, summary or progress element when it does the
job. A custom tab or reorder interaction needs equivalent keyboard access,
stable focus, proper names and state. A consumer should be able to import
one module without pulling in the rest of the collection. Document values,
invalid inputs, change events, whether programmatic writes emit, and how an
application handles forms and persistence. This saves the user from reading
implementation code to understand the contract.

## Illustration, motion and sound

Own the artwork or document rights before proposing it. Avoid tracing a
reference or mixing unlicensed textures, typography or sounds into
published assets. Thread, paper, bamboo, moonlight and ink give the
collection a consistent atmosphere, but each component has a different task.
Show the same control at rest, peak and settled. Check keyboard, touch and
reduced motion; sound defaults to off, and the component has to work without
it. Review at 390px as well as desktop.

## Tests and release notes

Run the Node tests, package check and Chromium entry-point checks under
[Testing](./docs/TESTING.md). Include exact local steps and what still needs
hosted verification. Do not claim screen reader or browser coverage you did
not test. If a patch modifies expected consumer code, include before/after
usage in the guide and add a changelog entry.

## Review and communication

The maintainer checks rights, usability and production gates. File bugs
with small steps using the appropriate issue form. Keep real credentials,
private data and incident evidence out of public issues. See the
[Code of Conduct](./CODE_OF_CONDUCT.md) and
[Security reporting guide](./SECURITY.md).
