---
source_repo: hoverkraft-tech/ci-github-go
source_path: .github/workflows/continuous-integration.md
source_branch: main
source_run_id: 51537818878
last_synced: 2026-12-24T07:44:02.172Z
---

<!-- header:start -->

# GitHub Reusable Workflow: Go Continuous Integration

<div align="center">
  <img src="/ci-github-go/assets/github/logo.svg" width="60px" align="center" alt="Go Continuous Integration" />
</div>

---

<!-- header:end -->

<!-- jscpd:ignore-start -->
<!-- Generated repository badges repeat across references. -->

<!-- badges:start -->

[![Release](https://img.shields.io/github/v/release/hoverkraft-tech/ci-github-go)](https://github.com/hoverkraft-tech/ci-github-go/releases)
[![License](https://img.shields.io/github/license/hoverkraft-tech/ci-github-go)](http://choosealicense.com/licenses/mit/)
[![Stars](https://img.shields.io/github/stars/hoverkraft-tech/ci-github-go?style=social)](https://img.shields.io/github/stars/hoverkraft-tech/ci-github-go?style=social)
[![PRs Welcome](https://img.shields.io/badge/PRs-welcome-brightgreen.svg)](https://github.com/hoverkraft-tech/ci-github-go/blob/main/CONTRIBUTING.md)
![GitHub Verified Creator](https://img.shields.io/badge/GitHub-Verified%20Creator-4493F8?logo=data:image/svg%2bxml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAxNiAxNiIgd2lkdGg9IjE2IiBoZWlnaHQ9IjE2IiBmaWxsPSJyZ2IoNjgsIDE0NywgMjQ4KSI+CiAgPHBhdGggZD0ibTkuNTg1LjUyLjkyOS42OGMuMTUzLjExMi4zMzEuMTg2LjUxOC4yMTVsMS4xMzguMTc1YTIuNjc4IDIuNjc4IDAgMCAxIDIuMjQgMi4yNGwuMTc0IDEuMTM5Yy4wMjkuMTg3LjEwMy4zNjUuMjE1LjUxOGwuNjguOTI4YTIuNjc3IDIuNjc3IDAgMCAxIDAgMy4xN2wtLjY4LjkyOGExLjE3NCAxLjE3NCAwIDAgMC0uMjE1LjUxOGwtLjE3NSAxLjEzOGEyLjY3OCAyLjY3OCAwIDAgMS0yLjI0MSAyLjI0MWwtMS4xMzguMTc1YTEuMTcgMS4xNyAwIDAgMC0uNTE4LjIxNWwtLjkyOC42OGEyLjY3NyAyLjY3NyAwIDAgMS0zLjE3IDBsLS45MjgtLjY4YTEuMTc0IDEuMTc0IDAgMCAwLS41MTgtLjIxNUwzLjgzIDE0LjQxYTIuNjc4IDIuNjc4IDAgMCAxLTIuMjQtMi4yNGwtLjE3NS0xLjEzOGExLjE3IDEuMTcgMCAwIDAtLjIxNS0uNTE4bC0uNjgtLjkyOGEyLjY3NyAyLjY3NyAwIDAgMSAwLTMuMTdsLjY4LS45MjhjLjExMi0uMTUzLjE4Ni0uMzMxLjIxNS0uNTE4bC4xNzUtMS4xNGEyLjY3OCAyLjY3OCAwIDAgMSAyLjI0LTIuMjRsMS4xMzktLjE3NWMuMTg3LS4wMjkuMzY1LS4xMDMuNTE4LS4yMTVsLjkyOC0uNjhhMi42NzcgMi42NzcgMCAwIDEgMy4xNyAwWk03LjMwMyAxLjcyOGwtLjkyNy42OGEyLjY3IDIuNjcgMCAwIDEtMS4xOC40ODlsLTEuMTM3LjE3NGExLjE3OSAxLjE3OSAwIDAgMC0uOTg3Ljk4N2wtLjE3NCAxLjEzNmEyLjY3NyAyLjY3NyAwIDAgMS0uNDg5IDEuMThsLS42OC45MjhhMS4xOCAxLjE4IDAgMCAwIDAgMS4zOTRsLjY4LjkyN2MuMjU2LjM0OC40MjQuNzUzLjQ4OSAxLjE4bC4xNzQgMS4xMzdjLjA3OC41MDkuNDc4LjkwOS45ODcuOTg3bDEuMTM2LjE3NGEyLjY3IDIuNjcgMCAwIDEgMS4xOC40ODlsLjkyOC42OGMuNDE0LjMwNS45NzkuMzA1IDEuMzk0IDBsLjkyNy0uNjhhMi42NyAyLjY3IDAgMCAxIDEuMTgtLjQ4OWwxLjEzNy0uMTc0YTEuMTggMS4xOCAwIDAgMCAuOTg3LS45ODdsLjE3NC0xLjEzNmEyLjY3IDIuNjcgMCAwIDEgLjQ4OS0xLjE4bC42OC0uOTI4YTEuMTc2IDEuMTc2IDAgMCAwIDAtMS4zOTRsLS42OC0uOTI3YTIuNjg2IDIuNjg2IDAgMCAxLS40ODktMS4xOGwtLjE3NC0xLjEzN2ExLjE3OSAxLjE3OSAwIDAgMC0uOTg3LS45ODdsLTEuMTM2LS4xNzRhMi42NzcgMi42NzcgMCAwIDEtMS4xOC0uNDg5bC0uOTI4LS42OGExLjE3NiAxLjE3NiAwIDAgMC0xLjM5NCAwWk0xMS4yOCA2Ljc4bC0zLjc1IDMuNzVhLjc1Ljc1IDAgMCAxLTEuMDYgMEw0LjcyIDguNzhhLjc1MS43NTEgMCAwIDEgLjAxOC0xLjA0Mi43NTEuNzUxIDAgMCAxIDEuMDQyLS4wMThMNyA4Ljk0bDMuMjItMy4yMmEuNzUxLjc1MSAwIDAgMSAxLjA0Mi4wMTguNzUxLjc1MSAwIDAgMSAuMDE4IDEuMDQyWiI+PC9wYXRoPgo8L3N2Zz4K)
[![Continuous Integration](https://github.com/hoverkraft-tech/ci-github-go/actions/workflows/__main-ci.yml/badge.svg)](https://github.com/hoverkraft-tech/ci-github-go/actions/workflows/__main-ci.yml)

<!-- badges:end -->

<!-- jscpd:ignore-end -->

<!-- overview:start -->

## Overview

Run opinionated checks with project-owned configuration.

### Quick start

```yaml
name: CI
on: [push, pull_request]
permissions: {}
jobs:
  go:
    uses: hoverkraft-tech/ci-github-go/.github/workflows/continuous-integration.yml@main
    permissions:
      actions: read
      contents: read
      security-events: write
    with:
      working-directory: .
      go-versions: '["1.26", "1.27"]'
```

An empty versions input uses project detection once. The highest configured version is
the primary version: lint, audit and build checks run there, and only
that version contributes coverage. Tests run on every entry with fail-fast disabled.
Duplicate, malformed and non-string versions are rejected. `runs-on` is a JSON
array of Linux labels and applies to every job, including configuration.

`checks: false` disables every check. Set `lint` or `test` to the string
`"false"`, `"null"` or an empty string to disable that check. A command string or
JSON object with `command` replaces its default. Commands are trusted Bash
programs and run unchanged with failure propagation; do not populate them from
untrusted pull request text. Unknown options fail before any project execution.

Dependency review runs only on pull requests. Disable it with
`dependency-review: false` when unavailable for the caller repository.
`audit: false` disables the dependency audit. Audit results depend on the
current vulnerability database and require network access.

### CodeQL

CodeQL scans Go across the repository once per workflow call, regardless of
`working-directory` or the Go version matrix. Grant `security-events: write`
to the calling job. Common's linter scans GitHub Actions by default.

Set `code-ql: ""` when [GitHub default setup](https://docs.github.com/en/code-security/reference/code-scanning/sarif-files/troubleshoot-sarif-uploads/default-setup-enabled)
is active or another call already scans Go. To customize the scan, provide
a configuration file relative to the repository root.

```yaml
with:
  code-ql: '{"config-file":".github/codeql/config.yml"}'
```

### Go projects

Each job targets one module. The setup action uses `go.mod` (including a
`toolchain` directive) unless `go-version` is supplied. Pin a supported
toolchain in the project. Explicit matrix versions should use major/minor
strings to receive their latest patch releases.

Setup downloads and verifies modules. Default lint owns `go mod tidy -diff`.
`GOWORK=off` isolates the module, and `GOTOOLCHAIN=local`
prevents a matrix entry silently switching compilers. Use a caller matrix
over `working-directory` for repositories containing several modules.

Default lint checks gofmt, module tidiness and golangci-lint v2. Put project
rules in `.golangci.yml`; the default is the standard linter set. The
pinned linter must support the chosen Go version. Tests use gotestsum with
`-race`, `-count=1`, a five-minute package timeout and atomic coverage.
Set `test: '{"race":false}'` when the runner cannot use the race detector.
Audit reports reachable govulncheck findings under lint, including
standard-library advisories. The scanner still fails on reachable vulnerabilities.

Build checks all packages by default. To retain a binary:

```yaml
with:
  build: '{"command":"go build -mod=readonly -trimpath -o dist/server ./cmd/server","artifact":"dist"}'
```

`build-artifact-id` identifies that upload. Artifact paths are directories
inside the checkout. Each invocation uses a unique artifact name.
Build output is not published as a release.

### Distribution packages

Omit `package` to skip packaging. Set `package: "true"` for a snapshot or
pass a version tag such as `package: "v1.2.3"` for a release build. Both use
the project's GoReleaser file when present. Otherwise, a single Go command
is packaged with the archive preset.

| Preset    | Linux and macOS (amd64, arm64) | Windows (amd64) |
| --------- | ------------------------------ | --------------- |
| `archive` | tar.gz                         | ZIP             |
| `binary`  | Executable                     | .exe            |

Both presets include SHA-256 checksums. Use JSON to select a preset or
command explicitly, overriding the project file. Omit `tag` for a snapshot.

```yaml
with:
  package: '{"tag":"v1.2.3","preset":"binary","main":"./cmd/client"}'
```

When [release preparation](prepare-package-release.md) returns `ready`,
use `package: ${{ needs.prepare.outputs.tag }}`. After validation, pass
`package-artifact-id` and the same tag to [release](release.md). The
[package action](../../actions/package/index.md) never publishes files.

### Report artifacts

Every runtime retains validated JUnit test results. Lint and coverage run once
on the highest configured version; the default command disables instrumentation
on other versions. Custom commands receive CI_REPORTS_DIR and CI_TEST_COVERAGE.
The test action converts its native profile to standard line coverage with gocover-cobertura.
The lint, audit and test actions validate their outputs and retain reports,
including after command failure. Missing or malformed required reports fail the action.

The caller publishes these artifacts once with `publish-ci-reports.yml`.
To send coverage to Coveralls, set `test-coverage-reporters: coveralls` on
that publishing job. The Go test input `coverage` controls collection only.
See the [common reporting guide](https://github.com/hoverkraft-tech/ci-github-common/blob/8.1.1/.github/workflows/publish-ci-reports.md#consumer-workflow).

### Permissions

- **`actions`**: `read`
- **`contents`**: `read`
- **`security-events`**: `write`

<!-- overview:end -->

<!-- jscpd:ignore-start -->
<!-- Generated API reference repeats action and workflow metadata. -->

<!-- usage:start -->

## Usage

```yaml
name: Go Continuous Integration
on:
  push:
    branches:
      - main
permissions: {}
jobs:
  continuous-integration:
    uses: hoverkraft-tech/ci-github-go/.github/workflows/continuous-integration.yml@c6d466679c40ca5a64ca448ea58d662c1f151687 # 3.0.0
    permissions:
      actions: read
      contents: read
      security-events: write
    with:
      # JSON array of Linux runner labels for all jobs.
      # Default: `["ubuntu-latest"]`
      runs-on: '["ubuntu-latest"]'

      # Enable checks, builds and optional packaging.
      # Default: `true`
      checks: true

      # One project directory inside the checkout. Use a caller matrix for multiple projects.
      # Default: `.`
      working-directory: .

      # JSON array of Go versions. Every version retains test results; the highest configured version runs lint, audit, build and coverage. Empty uses project detection once.
      go-versions: ""

      # true for defaults, a Bash command or JSON options (command). false, null or empty disables lint.
      # Default: `true`
      lint: "true"

      # true for defaults, a Bash command or JSON options (command, race, coverage). Supported report files are discovered automatically under CI_REPORTS_DIR. false, null or empty disables tests.
      # Default: `true`
      test: "true"

      # Check production dependencies for known vulnerabilities.
      # Default: `true`
      audit: true

      # CodeQL language or JSON object with optional languages and config-file. An empty string disables CodeQL.
      # Default: `go`
      code-ql: go

      # Review dependency changes on pull requests. Requires GitHub dependency review availability.
      # Default: `true`
      dependency-review: true

      # true for go build, a trusted Bash command, or a JSON object with command and artifact (one project-relative directory). false, null or empty disables build.
      # Default: `true`
      build: "true"

      # Use "true" for a snapshot, a version tag for a release build, or JSON with tag, preset and main. False, null or empty disables packaging.
      # Default: `false`
      package: "false"

      # Pinned golangci-lint v2 release used by the lint action.
      # Default: `v2.16.0`
      golangci-lint-version: v2.16.0
```

<!-- usage:end -->

<!-- inputs:start -->

## Inputs

### Workflow Call Inputs

| **Input**                   | **Description**                                                                                                                                                                             | **Required** | **Type**    | **Default**         |
| --------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------ | ----------- | ------------------- |
| **`runs-on`**               | JSON array of Linux runner labels for all jobs.                                                                                                                                             | **false**    | **string**  | `["ubuntu-latest"]` |
| **`checks`**                | Enable checks, builds and optional packaging.                                                                                                                                               | **false**    | **boolean** | `true`              |
| **`working-directory`**     | One project directory inside the checkout. Use a caller matrix for multiple projects.                                                                                                       | **false**    | **string**  | `.`                 |
| **`go-versions`**           | JSON array of Go versions. Every version retains test results; the highest configured version runs lint, audit, build and coverage. Empty uses project detection once.                      | **false**    | **string**  | -                   |
| **`lint`**                  | true for defaults, a Bash command or JSON options (command). false, null or empty disables lint.                                                                                            | **false**    | **string**  | `true`              |
| **`test`**                  | true for defaults, a Bash command or JSON options (command, race, coverage). Supported report files are discovered automatically under CI_REPORTS_DIR. false, null or empty disables tests. | **false**    | **string**  | `true`              |
| **`audit`**                 | Check production dependencies for known vulnerabilities.                                                                                                                                    | **false**    | **boolean** | `true`              |
| **`code-ql`**               | CodeQL language or JSON object with optional languages and config-file. An empty string disables CodeQL.                                                                                    | **false**    | **string**  | `go`                |
| **`dependency-review`**     | Review dependency changes on pull requests. Requires GitHub dependency review availability.                                                                                                 | **false**    | **boolean** | `true`              |
| **`build`**                 | true for go build, a trusted Bash command, or a JSON object with command and artifact (one project-relative directory). false, null or empty disables build.                                | **false**    | **string**  | `true`              |
| **`package`**               | Use "true" for a snapshot, a version tag for a release build, or JSON with tag, preset and main. False, null or empty disables packaging.                                                   | **false**    | **string**  | `false`             |
| **`golangci-lint-version`** | Pinned golangci-lint v2 release used by the lint action.                                                                                                                                    | **false**    | **string**  | `v2.16.0`           |

<!-- inputs:end -->

<!-- secrets:start -->
<!-- secrets:end -->

<!-- outputs:start -->

## Outputs

| **Output**                | **Description**                                                           |
| ------------------------- | ------------------------------------------------------------------------- |
| **`package-artifact-id`** | Immutable release artifact ID, available only after successful packaging. |
| **`build-artifact-id`**   | Build artifact ID when build.artifact is configured.                      |

<!-- outputs:end -->

<!-- jscpd:ignore-end -->

<!-- examples:start -->
<!-- examples:end -->

<!-- jscpd:ignore-start -->
<!-- Generated repository and tool boilerplate repeats across references. -->

<!-- contributing:start -->

## Contributing

Contributions are welcome! Please see the [contributing guidelines](https://github.com/hoverkraft-tech/ci-github-go/blob/main/CONTRIBUTING.md) for more details.

<!-- contributing:end -->

<!-- security:start -->
<!-- security:end -->

<!-- license:start -->

## License

This project is licensed under the MIT License.

SPDX-License-Identifier: MIT

Copyright © 2026 hoverkraft-tech

For more details, see the [license](http://choosealicense.com/licenses/mit/).

<!-- license:end -->

<!-- generated:start -->

---

This documentation was automatically generated by [CI Dokumentor](https://github.com/hoverkraft-tech/ci-dokumentor).

<!-- generated:end -->

<!-- jscpd:ignore-end -->
