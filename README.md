# Xcode Select Version GitHub Action

This action sets the Xcode version to use for subsequent steps in a workflow.
It supports only the installed Xcode versions on the GitHub-hosted runners.

## Xcode versions

The installed Xcode versions depend on the runner image. See the
[macOS runner images overview](https://github.com/actions/runner-images/tree/main/images/macos)
for the full list. The versions below reflect the current images and may change
over time — always check the linked runner page for the authoritative list.

| Runner image | Labels (arm64) | Labels (Intel) | Default Xcode |
| ------------ | -------------- | -------------- | ------------- |
| Xcode 27 (macOS 27) | `xcode-27`, `xcode-27-xlarge` | – | 27.1 |
| macOS 26 | `macos-26`, `macos-latest`, `macos-26-xlarge` | `macos-26-intel`, `macos-26-large`, `macos-latest-large` | 26.6 |
| macOS 15 | `macos-15`, `macos-15-xlarge` | `macos-15-intel`, `macos-15-large` | 16.4 |

The Intel images contain the same Xcode versions as the arm64 images.

### xcode-27 (arm64)

See the [xcode-27-arm64 runner page](https://github.com/actions/runner-images/blob/main/images/macos/xcode-27-arm64-Readme.md#xcode).

| Version        | Build   | Path                         |
| -------------- | ------- | ---------------------------- |
| 27.3 (release candidate) | 27C47 | /Applications/Xcode_27.3.app |
| 27.2           | 27B52   | /Applications/Xcode_27.2.app |
| 27.1 (default) | 27A9275 | /Applications/Xcode_27.1.app |
| 27.0           | 27A266a | /Applications/Xcode_27.0.app |

### macos-26 (arm64)

See the [macos-26-arm64 runner page](https://github.com/actions/runner-images/blob/main/images/macos/macos-26-arm64-Readme.md#xcode).

| Version        | Build  | Path                           |
| -------------- | ------ | ------------------------------ |
| 26.6 (default) | 17F113 | /Applications/Xcode_26.6.app   |
| 26.5           | 17F42  | /Applications/Xcode_26.5.app   |
| 26.4.1         | 17E202 | /Applications/Xcode_26.4.1.app |
| 26.3           | 17C529 | /Applications/Xcode_26.3.app   |
| 26.2           | 17C52  | /Applications/Xcode_26.2.app   |
| 26.1.1         | 17B100 | /Applications/Xcode_26.1.1.app |
| 26.0.1         | 17A400 | /Applications/Xcode_26.0.1.app |

### macos-15 (arm64)

> [!WARNING]
> GitHub [retires the macOS 15 images](https://github.com/actions/runner-images/issues/15456) on November 29, 2027. Jobs already fail temporarily on some days in November 2027.

See the [macos-15-arm64 runner page](https://github.com/actions/runner-images/blob/main/images/macos/macos-15-arm64-Readme.md#xcode).

| Version        | Build    | Path                           |
| -------------- | -------- | ------------------------------ |
| 26.3           | 17C529   | /Applications/Xcode_26.3.app   |
| 26.2           | 17C52    | /Applications/Xcode_26.2.app   |
| 26.1.1         | 17B100   | /Applications/Xcode_26.1.1.app |
| 26.0.1         | 17A400   | /Applications/Xcode_26.0.1.app |
| 16.4 (default) | 16F6     | /Applications/Xcode_16.4.app   |
| 16.3           | 16E140   | /Applications/Xcode_16.3.app   |
| 16.2           | 16C5032a | /Applications/Xcode_16.2.app   |
| 16.1           | 16B40    | /Applications/Xcode_16.1.app   |
| 16.0           | 16A242d  | /Applications/Xcode_16.0.app   |

## Usage

```yaml
on: [push]

jobs:
  main:
    runs-on: xcode-27
    steps:
      - uses: actions/checkout@v7
      - name: Xcode Select Version
        uses: mobiledevops/xcode-select-version-action@v1
        with:
          xcode-select-version: "27.2"
      - run: xcodebuild -version
```

Put the version in quotes. Without quotes, YAML reads a version such as `16.0` as a number.
