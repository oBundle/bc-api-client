# Security policy

## Reporting a vulnerability

Please report vulnerabilities privately through
[GitHub's private vulnerability reporting](https://github.com/oBundle/bc-api-client/security/advisories/new),
not in a public issue. Include the affected version, how to reproduce the
problem, and its impact.

We aim to acknowledge reports within five business days and to keep you
updated until the issue is resolved.

## Supported versions

Only the latest release receives security fixes.

## Scope

This covers the client in this repository: request handling, rate limiting,
pagination, and the app OAuth helpers, including verification of
`signed_payload_jwt`. Vulnerabilities in the BigCommerce API itself should be
reported to BigCommerce.

Never include access tokens, client secrets, or store data in a report.
