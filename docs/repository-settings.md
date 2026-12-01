# Repository settings

The repository is public, so these settings keep outside contributors from
changing anything without review. They're configured in the GitHub settings,
not in files, so this page records them.

## Rulesets

- **Protect main** (the default branch): changes only through pull requests,
  and the `test (22)`, `test (24)`, and both `minimum-node` checks must pass.
  Force pushes and deletion are blocked. No approving review is required,
  since only people with write access can merge. Admins can merge a pull
  request without the checks, which nightly type pull requests need; see
  [Generated types](generated-types.md#nightly-updates).
- **Protect release tags** (`refs/tags/v*`): only admins can create, move, or
  delete them, because pushing one publishes the package.

When a CI job is renamed, update the required checks in **Protect main**, or
pull requests wait forever for a check that no longer runs.

## Actions

- Workflows get a read-only `GITHUB_TOKEN` unless they declare more in
  `permissions`.
- Workflows may create pull requests, which the nightly types job needs.
- Runs on pull requests from contributors outside the organization wait for a
  maintainer's approval. CI uses the `pull_request` trigger, so even approved
  runs get a read-only token and no secrets.
- Third-party actions with write access are pinned to a commit.
  `.github/dependabot.yml` proposes monthly updates for them.

## Security

- Private vulnerability reporting is on; `SECURITY.md` points reporters to it.
- Secret scanning and push protection are on, so pushes containing a
  recognized token are rejected.
- Dependabot alerts are on.

## Other

- Merged branches are deleted automatically.
- The wiki is off; documentation lives in `docs/`.
