---
source_repo: hoverkraft-tech/ci-github-python
source_path: .github/workflows/continuous-integration.md
source_branch: main
source_run_id: 51539077089
last_synced: 2026-12-24T07:52:34.568Z
---

<!-- header:start -->

# GitHub Reusable Workflow: Python Continuous Integration

<div align="center">
  <img src="/ci-github-python/assets/github/logo.svg" width="60px" align="center" alt="Python Continuous Integration" />
</div>

---

<!-- header:end -->

<!-- jscpd:ignore-start -->
<!-- Generated repository badges repeat across references. -->

<!-- badges:start -->

[![Release](https://img.shields.io/github/v/release/hoverkraft-tech/ci-github-python)](https://github.com/hoverkraft-tech/ci-github-python/releases)
[![License](https://img.shields.io/github/license/hoverkraft-tech/ci-github-python)](http://choosealicense.com/licenses/mit/)
[![Stars](https://img.shields.io/github/stars/hoverkraft-tech/ci-github-python?style=social)](https://img.shields.io/github/stars/hoverkraft-tech/ci-github-python?style=social)
[![PRs Welcome](https://img.shields.io/badge/PRs-welcome-brightgreen.svg)](https://github.com/hoverkraft-tech/ci-github-python/blob/main/CONTRIBUTING.md)
![GitHub Verified Creator](https://img.shields.io/badge/GitHub-Verified%20Creator-4493F8?logo=data:image/svg%2bxml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAxNiAxNiIgd2lkdGg9IjE2IiBoZWlnaHQ9IjE2IiBmaWxsPSJyZ2IoNjgsIDE0NywgMjQ4KSI+CiAgPHBhdGggZD0ibTkuNTg1LjUyLjkyOS42OGMuMTUzLjExMi4zMzEuMTg2LjUxOC4yMTVsMS4xMzguMTc1YTIuNjc4IDIuNjc4IDAgMCAxIDIuMjQgMi4yNGwuMTc0IDEuMTM5Yy4wMjkuMTg3LjEwMy4zNjUuMjE1LjUxOGwuNjguOTI4YTIuNjc3IDIuNjc3IDAgMCAxIDAgMy4xN2wtLjY4LjkyOGExLjE3NCAxLjE3NCAwIDAgMC0uMjE1LjUxOGwtLjE3NSAxLjEzOGEyLjY3OCAyLjY3OCAwIDAgMS0yLjI0MSAyLjI0MWwtMS4xMzguMTc1YTEuMTcgMS4xNyAwIDAgMC0uNTE4LjIxNWwtLjkyOC42OGEyLjY3NyAyLjY3NyAwIDAgMS0zLjE3IDBsLS45MjgtLjY4YTEuMTc0IDEuMTc0IDAgMCAwLS41MTgtLjIxNUwzLjgzIDE0LjQxYTIuNjc4IDIuNjc4IDAgMCAxLTIuMjQtMi4yNGwtLjE3NS0xLjEzOGExLjE3IDEuMTcgMCAwIDAtLjIxNS0uNTE4bC0uNjgtLjkyOGEyLjY3NyAyLjY3NyAwIDAgMSAwLTMuMTdsLjY4LS45MjhjLjExMi0uMTUzLjE4Ni0uMzMxLjIxNS0uNTE4bC4xNzUtMS4xNGEyLjY3OCAyLjY3OCAwIDAgMSAyLjI0LTIuMjRsMS4xMzktLjE3NWMuMTg3LS4wMjkuMzY1LS4xMDMuNTE4LS4yMTVsLjkyOC0uNjhhMi42NzcgMi42NzcgMCAwIDEgMy4xNyAwWk03LjMwMyAxLjcyOGwtLjkyNy42OGEyLjY3IDIuNjcgMCAwIDEtMS4xOC40ODlsLTEuMTM3LjE3NGExLjE3OSAxLjE3OSAwIDAgMC0uOTg3Ljk4N2wtLjE3NCAxLjEzNmEyLjY3NyAyLjY3NyAwIDAgMS0uNDg5IDEuMThsLS42OC45MjhhMS4xOCAxLjE4IDAgMCAwIDAgMS4zOTRsLjY4LjkyN2MuMjU2LjM0OC40MjQuNzUzLjQ4OSAxLjE4bC4xNzQgMS4xMzdjLjA3OC41MDkuNDc4LjkwOS45ODcuOTg3bDEuMTM2LjE3NGEyLjY3IDIuNjcgMCAwIDEgMS4xOC40ODlsLjkyOC42OGMuNDE0LjMwNS45NzkuMzA1IDEuMzk0IDBsLjkyNy0uNjhhMi42NyAyLjY3IDAgMCAxIDEuMTgtLjQ4OWwxLjEzNy0uMTc0YTEuMTggMS4xOCAwIDAgMCAuOTg3LS45ODdsLjE3NC0xLjEzNmEyLjY3IDIuNjcgMCAwIDEgLjQ4OS0xLjE4bC42OC0uOTI4YTEuMTc2IDEuMTc2IDAgMCAwIDAtMS4zOTRsLS42OC0uOTI3YTIuNjg2IDIuNjg2IDAgMCAxLS40ODktMS4xOGwtLjE3NC0xLjEzN2ExLjE3OSAxLjE3OSAwIDAgMC0uOTg3LS45ODdsLTEuMTM2LS4xNzRhMi42NzcgMi42NzcgMCAwIDEtMS4xOC0uNDg5bC0uOTI4LS42OGExLjE3NiAxLjE3NiAwIDAgMC0xLjM5NCAwWk0xMS4yOCA2Ljc4bC0zLjc1IDMuNzVhLjc1Ljc1IDAgMCAxLTEuMDYgMEw0LjcyIDguNzhhLjc1MS43NTEgMCAwIDEgLjAxOC0xLjA0Mi43NTEuNzUxIDAgMCAxIDEuMDQyLS4wMThMNyA4Ljk0bDMuMjItMy4yMmEuNzUxLjc1MSAwIDAgMSAxLjA0Mi4wMTguNzUxLjc1MSAwIDAgMSAuMDE4IDEuMDQyWiI+PC9wYXRoPgo8L3N2Zz4K)
[![Continuous Integration](https://github.com/hoverkraft-tech/ci-github-python/actions/workflows/__main-ci.yml/badge.svg)](https://github.com/hoverkraft-tech/ci-github-python/actions/workflows/__main-ci.yml)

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
  python:
    uses: hoverkraft-tech/ci-github-python/.github/workflows/continuous-integration.yml@<commit-sha>
    permissions:
      actions: read
      contents: read
      security-events: write
    with:
      working-directory: .
      python-versions: '["3.13", "3.15"]'
```

An empty versions input uses project detection once. The highest configured version is
the primary version: lint, audit and package checks run there, and only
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
`audit: false` disables vulnerability scanning. Audit results depend on the
current vulnerability database and require network access.

### CodeQL

CodeQL scans Python once per workflow call across the repository, independent
of `working-directory` and the Python version matrix. Results appear in GitHub
code scanning. Grant `security-events: write` to the calling job.
If [GitHub default setup](https://docs.github.com/en/code-security/reference/code-scanning/sarif-files/troubleshoot-sarif-uploads/default-setup-enabled)
already scans the repository, switch to advanced setup or set `code-ql: ""`.
When calling this workflow for multiple projects, enable CodeQL on one call.

To use a CodeQL configuration file, specify its path from the repository root.
The language defaults to Python when the object only supplies a config file.

```yaml
with:
  code-ql: '{"config-file":".github/codeql/config.yml"}'
```

### Python projects

Use uv projects with committed `pyproject.toml`, `uv.lock` and preferably
`.python-version`. Explicit `python-version` takes precedence; otherwise
uv selects from `.python-version` and `requires-python`. Setup runs
`uv sync --locked`: missing or stale locks fail instead of being rewritten.
It installs uv's default dependency groups; optional extras require caller configuration.
Configure `[tool.uv].default-groups` when additional groups are needed.

Declare Ruff, Black, mypy, pytest and pytest-cov in those default groups.
Ruff reports SARIF, Black checks formatting, and mypy uses the project's
configuration. All three checks retain diagnostics, including after a failure.
Configure coverage sources under `[tool.coverage.run]` to avoid measuring
unrelated code. The [fixture](https://github.com/hoverkraft-tech/ci-github-python/blob/main/tests/python-project/pyproject.toml)
shows a typed `src/` package and project-owned tool configuration.

The audit action exports the locked production environment with hashes,
then runs pip-audit and reports affected packages and fixes under lint.
Development groups and the project itself are excluded.
Registry dependencies with hashes are the supported audit input; direct
VCS or editable dependencies may need a project-specific audit workflow.

### Distribution checks

Set `package: "true"` to test the current project version, or supply smoke tests.

```yaml
with:
  package: '{"tests":"python -I -c \"import my_package\""}'
```

The action builds with `uv build --no-sources`, installs the wheel and
sdist independently into temporary venvs, checks dependencies, and runs
the supplied commands outside the source checkout. `PACKAGE_NAME`,
`PACKAGE_VERSION` and the consumer venv's `PATH` are available. Pin the
build backend in `build-system.requires` for reproducible builds.
Build backends execute code; Python has no general equivalent to npm's
`ignore-scripts` switch.

For a [GitHub release](release.md), pass the prepared tag as `package` or
supply both `tag` and `tests` in the JSON object. Once the enabled checks pass,
the workflow builds the distributions, retains the tested files for seven days
and returns `package-artifact-id`. It never publishes them.
Each installed distribution gets a fresh `CI_REPORTS_DIR` for optional test
results. The package check reports its outcome separately from release files.

### Report artifacts

Every runtime retains detailed test results. The highest configured version runs
lint and coverage once. Default pytest commands disable coverage instrumentation
on other versions. Custom commands receive CI_TEST_COVERAGE and CI_REPORTS_DIR.
Lint, audit, test and package checks validate their outputs and retain reports,
including after command failure. Missing or malformed required reports fail the action.
Report producers use `actions: read` and `contents: read`.

The caller publishes those artifacts once with `publish-ci-reports.yml`.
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
name: Python Continuous Integration
on:
  push:
    branches:
      - main
permissions: {}
jobs:
  continuous-integration:
    uses: hoverkraft-tech/ci-github-python/.github/workflows/continuous-integration.yml@9a2a77d1c5333f9959178823aced98d0319973cb # 2.0.0
    permissions:
      actions: read
      contents: read
      security-events: write
    with:
      # JSON array of Linux runner labels for all jobs.
      # Default: `["ubuntu-latest"]`
      runs-on: '["ubuntu-latest"]'

      # Enable all checks, including distribution checks.
      # Default: `true`
      checks: true

      # One project directory inside the checkout. Use a caller matrix for multiple projects.
      # Default: `.`
      working-directory: .

      # JSON array of Python versions. The highest configured version runs lint, audit, package checks and coverage; every version retains test results. Empty uses project detection once.
      python-versions: ""

      # true for defaults, a Bash command, or JSON options (command). false, null or empty disables lint.
      # Default: `true`
      lint: "true"

      # true for defaults, a Bash command, or JSON options (command, coverage). false, null or empty disables tests.
      # Default: `true`
      test: "true"

      # Check production dependencies for known vulnerabilities.
      # Default: `true`
      audit: true

      # CodeQL language or JSON options (languages, config-file). An empty string disables CodeQL.
      # Default: `python`
      code-ql: python

      # Review dependency changes on pull requests. Requires GitHub dependency review availability.
      # Default: `true`
      dependency-review: true

      # false disables packaging. true tests the current project version. A prepared tag builds a release. A JSON object accepts tag and tests (Bash smoke commands).
      # Default: `false`
      package: "false"

      # Pinned uv release.
      # Default: `0.13.15`
      uv-version: 0.13.15
```

<!-- usage:end -->

<!-- inputs:start -->

## Inputs

### Workflow Call Inputs

| **Input**               | **Description**                                                                                                                                                                     | **Required** | **Type**    | **Default**         |
| ----------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------ | ----------- | ------------------- |
| **`runs-on`**           | JSON array of Linux runner labels for all jobs.                                                                                                                                     | **false**    | **string**  | `["ubuntu-latest"]` |
| **`checks`**            | Enable all checks, including distribution checks.                                                                                                                                   | **false**    | **boolean** | `true`              |
| **`working-directory`** | One project directory inside the checkout. Use a caller matrix for multiple projects.                                                                                               | **false**    | **string**  | `.`                 |
| **`python-versions`**   | JSON array of Python versions. The highest configured version runs lint, audit, package checks and coverage; every version retains test results. Empty uses project detection once. | **false**    | **string**  | -                   |
| **`lint`**              | true for defaults, a Bash command, or JSON options (command). false, null or empty disables lint.                                                                                   | **false**    | **string**  | `true`              |
| **`test`**              | true for defaults, a Bash command, or JSON options (command, coverage). false, null or empty disables tests.                                                                        | **false**    | **string**  | `true`              |
| **`audit`**             | Check production dependencies for known vulnerabilities.                                                                                                                            | **false**    | **boolean** | `true`              |
| **`code-ql`**           | CodeQL language or JSON options (languages, config-file). An empty string disables CodeQL.                                                                                          | **false**    | **string**  | `python`            |
| **`dependency-review`** | Review dependency changes on pull requests. Requires GitHub dependency review availability.                                                                                         | **false**    | **boolean** | `true`              |
| **`package`**           | false disables packaging. true tests the current project version. A prepared tag builds a release. A JSON object accepts tag and tests (Bash smoke commands).                       | **false**    | **string**  | `false`             |
| **`uv-version`**        | Pinned uv release.                                                                                                                                                                  | **false**    | **string**  | `0.13.15`           |

<!-- inputs:end -->

<!-- secrets:start -->
<!-- secrets:end -->

<!-- outputs:start -->

## Outputs

| **Output**                | **Description**                                                                   |
| ------------------------- | --------------------------------------------------------------------------------- |
| **`package-artifact-id`** | ID of the tested wheel and source distribution, empty when packaging is disabled. |

<!-- outputs:end -->

<!-- jscpd:ignore-end -->

<!-- examples:start -->
<!-- examples:end -->

<!-- jscpd:ignore-start -->
<!-- Generated repository and tool boilerplate repeats across references. -->

<!-- contributing:start -->

## Contributing

Contributions are welcome! Please see the [contributing guidelines](https://github.com/hoverkraft-tech/ci-github-python/blob/main/CONTRIBUTING.md) for more details.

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
