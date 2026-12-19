# Changelog

All notable changes to this project will be documented in this file.

The format follows [Keep a Changelog](https://keepachangelog.com/) and this project adheres to [Semantic Versioning](https://semver.org/).

## [Unreleased]

## [1.2.0] - 2026-12-19

### Added

- Documentation and tests for the `xcode-27` runner image
- License, Dependabot configuration, issue forms, support and changelog files

### Changed

- `main.js` uses only Node.js built-ins
- Tests check the selected Xcode version and the error for a missing version

### Removed

- `@actions/core` and the `node_modules` folder

### Security

- Removed the vulnerable transitive dependency `undici`
- The version is no longer passed through a shell

## [1.1.0] - 2026-07-04

### Changed

- Runtime updated from `node16` to `node24`
- `main.js` converted to ES modules
- `@actions/core` updated to 3.0.1
- Documentation and tests for the `macos-26` and `macos-15` runner images

## [1.0.0] - 2023-03-23

### Added

- Initial release

[Unreleased]: https://github.com/MobileDevOps/xcode-select-version-action/compare/v1.2.0...HEAD
[1.2.0]: https://github.com/MobileDevOps/xcode-select-version-action/compare/v1.1.0...v1.2.0
[1.1.0]: https://github.com/MobileDevOps/xcode-select-version-action/compare/v1.0.0...v1.1.0
[1.0.0]: https://github.com/MobileDevOps/xcode-select-version-action/releases/tag/v1.0.0
