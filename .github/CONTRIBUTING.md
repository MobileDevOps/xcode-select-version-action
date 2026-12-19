# Contributing to Xcode Select Version

Thank you for your interest in contributing! Please follow the [code of conduct](CODE_OF_CONDUCT.md).

## Development setup

1. Fork and clone the repository
2. Create a branch: `git checkout -b feat/my-feature`
3. Change `main.js`. It has no dependencies and no build step.

On a Mac with an Xcode in `/Applications/Xcode_26.6.app`, you can run the action locally. It changes the selected Xcode of your Mac:

```sh
env 'INPUT_XCODE-SELECT-VERSION=26.6' node main.js
```

The CI runs the action on all supported runner images and checks the selected version.

## Update the runner images

When GitHub changes the [macOS images](https://github.com/actions/runner-images/tree/main/images/macos), update the tables in `README.md` and the matrix in `.github/workflows/ci.yml`. Test the newest and the oldest Xcode version of each image.

## Pull requests

1. Add your change to `CHANGELOG.md` under `[Unreleased]`
2. Open a pull request against `main` with a descriptive title

Use [Conventional Commits](https://www.conventionalcommits.org) for commit messages, for example `feat:`, `fix:`, `docs:` or `chore:`.

## Releases

Maintainers create a release like this:

1. Move the `[Unreleased]` entries in `CHANGELOG.md` to the new version and set the same version in `package.json`
2. Create a GitHub release with a new tag, for example `v1.2.0`
3. Move the major tag, so that users of `@v1` get the release: `git tag -f v1 v1.2.0 && git push -f origin v1`
