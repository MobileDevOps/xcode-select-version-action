# Copilot Instructions

## Project overview

GitHub Action that selects one of the Xcode versions installed on a GitHub-hosted macOS runner. It does not download Xcode.

## Tech stack

- JavaScript (ES modules) on the Node.js runtime set in `action.yml`
- No npm dependencies and no build step: GitHub runs `main.js` directly from the repository

## Conventions

- Use Node.js built-ins only. A dependency would need `node_modules` or a bundle in the repository
- Never pass inputs to a shell. Use `execFileSync` with an argument array
- The input `xcode-select-version` is public API: renaming it is a breaking change
- Put Xcode versions in YAML in quotes, otherwise `16.0` becomes a number

## Testing

- `.github/workflows/ci.yml` runs the action on every supported image and compares the result with `xcodebuild -version`
- The Xcode versions in the README and in the test matrix must exist on the image
