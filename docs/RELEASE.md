# Release protocol

The default branch is the review source. Before publishing, resolve genuine
issues and open PRs, check dependencies and GitHub-native alerts, and verify
Quality, CodeQL, secret and malware checks on the candidate source. Pages
must return the exact verified source in its revision marker. Verify a
standalone demo and the gallery in the public site; do not infer deployed
behavior from local tests.

1. Confirm the source, version, release channels, asset rights and scope.
2. Build the browser directory and an umbrella tarball from the candidate.
3. Verify the archived paths, installation and per-component imports.
4. Check versioned downloads and their SHA-256 sums after upload.
5. Verify the GitHub registry reports the exact version and tarball
   integrity. If only publication fails, preserve the tag and use the
   package-only repair mode instead of rebuilding a different release.
6. Verify any documented tagged CDN path against the tagged bytes.

```mermaid
flowchart TD
 A[Exact main commit] --> B{CI and repository gates}
 B -->|open| C[Resolve before publishing]
 B -->|green| D[Exact Pages revision]
 D --> E[Build release and checksums]
 E --> F[Tag and downloads]
 F --> G[Verify umbrella package integrity]
 G -->|registry failure| H[Retry original archive only]
 H --> G
```

GitHub Release downloads and GitHub Packages are different destinations.
A successful Pages build is neither. Public npmjs.com is not published by
these workflows. Do not force a tag, delete user work, dismiss an alert
to make a dashboard green, or overwrite an already-published archive.
