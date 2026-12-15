# Install and try a control

## No package manager

Download or clone the source. With Node 22 or later run `npm start`, then
open the loopback URL. To add one control to another static app, copy its
folder and import its entry as a JavaScript module. Relative assets must
keep their original paths. Serve the files over HTTP rather than opening
a modular demo as a file URL; browser module policies vary on file origins.

```html
<script type="module" src="/vendor/kitewright/windline/index.js"></script>
<kw-windline value="30"></kw-windline>
```

## Package consumers

The scope is `@brajesh31-dev`. For the GitHub npm registry put the following
registry mapping in your project's npm configuration. Keep real tokens
out of that file and consult the package visibility and your organization
before enabling automated installs.

```ini
@brajesh31-dev:registry=https://npm.pkg.github.com
```

When a release exists and your account can read it, install
`@brajesh31-dev/kitewright-ui`. Import `@brajesh31-dev/kitewright-ui/windline`
for Windline alone. npm, pnpm, Yarn and Bun are clients, not four different
publish destinations. Use one lockfile per consuming application.

For offline use, serve the browser ZIP or install the checked umbrella
tarball with your package manager. Validate the SHA-256 value first.
Avoid deriving a versioned URL from an unverified branch link.
