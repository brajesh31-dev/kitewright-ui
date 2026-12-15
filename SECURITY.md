# Security reporting

Use GitHub's private vulnerability reporting if enabled on the repository
Security tab. Otherwise contact the maintainer privately through the
[owner profile](https://github.com/brajesh31-dev) before disclosing details.
Do not post exploit material, credentials, unsafe attachments, or private
data in issue forms. Include the affected package or commit, the expected
and actual behavior, a safe reproducible scenario, and the scope you
verified. Disclose only what is necessary to diagnose and remediate.

## Scope and maintenance

The gallery is static and performs no account authentication, upload or
server-side state handling. An application hosting a component owns its own
CSP, data handling and dependency update policy. The current stable release
and main are the maintainer's review targets; there is no support promise
for modified copies or obsolete snapshots.

CI has independent dependency, CodeQL, secret and malware checks. The
existence of scanners is not a guarantee that there are no defects. Do not
silence a real alert to obtain a green release. If a release needs a security
fix, keep existing tag and download history intact and publish a new
version with reviewable release notes.
