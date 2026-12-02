# Releasing

## Versioning

Versions follow [semantic versioning](https://semver.org). While the version
is below 1.0, a minor bump (0.1 → 0.2) can break things and a patch bump
(0.1.0 → 0.1.1) can't.

Generated types count. If regenerated types reject code that used to compile,
for example because BigCommerce made a field required or renamed an enum
value, release it as a breaking change. Type additions and corrections that
only widen what compiles are patch releases.

Nightly type updates accumulate on `main` until a release. Merging one doesn't
publish anything.

## How to release

1. On a branch, bump the version without tagging, then open a pull request and
   merge it:

   ```bash
   npm version minor --no-git-tag-version   # or patch, major, prerelease
   ```

2. Tag the merge commit on `main` and push the tag:

   ```bash
   git checkout main && git pull
   git tag v0.2.0
   git push origin v0.2.0
   ```

3. When the workflow finishes, approve the staged version on npmjs.com, under
   your account settings' **Staged Packages** tab, or from the CLI:

   ```bash
   npm stage list @obundle/bc-api-client
   npm stage approve <stage-id>
   ```

   Both ask for 2FA. Until then, the version isn't installable. To discard it
   instead, run `npm stage reject <stage-id>`.

Only repository admins can push `v*` tags; see
[Repository settings](repository-settings.md). Only npm maintainers of the
package can approve.

## What the publish workflow does

Pushing a tag runs `.github/workflows/publish.yml`, which:

1. Checks that the tag matches the version in `package.json`.
2. Runs the typecheck, unit tests, and build, through `prepublishOnly`.
3. Stages the version on npm, unless that version is already published.
4. Creates a GitHub release with notes generated from the merged pull requests.

The GitHub release is created when the version is staged, before anyone
approves it on npm.

Prerelease versions, such as `0.2.0-beta.1`, are staged under the `next`
dist-tag and marked as prereleases, so `npm install` doesn't pick them up by
default.

## npm trusted publishing

The workflow stages versions with npm's
[trusted publishing](https://docs.npmjs.com/trusted-publishers): npm verifies
the workflow's GitHub OIDC token, so no npm token is stored anywhere. npm also
attaches a provenance statement that links each version to the workflow run
that built it.

On npmjs.com, the package's trusted publisher is set to repository
`oBundle/bc-api-client` and workflow `publish.yml`, and allows only
[staged publishing](https://docs.npmjs.com/staged-publishing). That way the
workflow can't put a version live by itself: a maintainer has to approve each
one with 2FA. Renaming the workflow file or moving the repository breaks
publishing until that setting is updated.

Staged publishing needs npm 11.15 or later, so the workflow runs on Node 24,
which bundles npm 11. Node 22 bundles npm 10.

npm only allows a trusted publisher on a package that already exists, so the
first version, 0.1.1, was published by hand. The workflow skips publishing
when the version is already on npm, which let the `v0.1.1` tag still create
its GitHub release.

Version 0.1.0 was published only to GitHub Packages, before the move to npm.
A project that installed it from there switches to npm by deleting the
`@obundle:registry=https://npm.pkg.github.com` line from its `.npmrc` and
installing again.
