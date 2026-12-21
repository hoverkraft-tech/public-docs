---
title: Ci GitHub Python
source_repo: hoverkraft-tech/ci-github-python
source_path: README.md
source_branch: 1.0.1
source_run_id: 50867319831
last_synced: 2026-12-21T18:29:30.827Z
---

<!-- header:start -->

# Continuous Integration - GitHub - Python

<div align="center">
  <img src="/ci-github-python/assets/github/logo.svg" width="60px" align="center" alt="Logo for Continuous Integration - GitHub - Python" />
</div>

---

<!-- header:end -->

<!-- badges:start -->

[![Release](https://img.shields.io/github/v/release/hoverkraft-tech/ci-github-python)](https://github.com/hoverkraft-tech/ci-github-python/releases)
[![License](https://img.shields.io/github/license/hoverkraft-tech/ci-github-python)](http://choosealicense.com/licenses/mit/)
[![Stars](https://img.shields.io/github/stars/hoverkraft-tech/ci-github-python?style=social)](https://img.shields.io/github/stars/hoverkraft-tech/ci-github-python?style=social)
[![PRs Welcome](https://img.shields.io/badge/PRs-welcome-brightgreen.svg)](https://github.com/hoverkraft-tech/ci-github-python/blob/main/CONTRIBUTING.md)
![GitHub Verified Creator](https://img.shields.io/badge/GitHub-Verified%20Creator-4493F8?logo=data:image/svg%2bxml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAxNiAxNiIgd2lkdGg9IjE2IiBoZWlnaHQ9IjE2IiBmaWxsPSJyZ2IoNjgsIDE0NywgMjQ4KSI+CiAgPHBhdGggZD0ibTkuNTg1LjUyLjkyOS42OGMuMTUzLjExMi4zMzEuMTg2LjUxOC4yMTVsMS4xMzguMTc1YTIuNjc4IDIuNjc4IDAgMCAxIDIuMjQgMi4yNGwuMTc0IDEuMTM5Yy4wMjkuMTg3LjEwMy4zNjUuMjE1LjUxOGwuNjguOTI4YTIuNjc3IDIuNjc3IDAgMCAxIDAgMy4xN2wtLjY4LjkyOGExLjE3NCAxLjE3NCAwIDAgMC0uMjE1LjUxOGwtLjE3NSAxLjEzOGEyLjY3OCAyLjY3OCAwIDAgMS0yLjI0MSAyLjI0MWwtMS4xMzguMTc1YTEuMTcgMS4xNyAwIDAgMC0uNTE4LjIxNWwtLjkyOC42OGEyLjY3NyAyLjY3NyAwIDAgMS0zLjE3IDBsLS45MjgtLjY4YTEuMTc0IDEuMTc0IDAgMCAwLS41MTgtLjIxNUwzLjgzIDE0LjQxYTIuNjc4IDIuNjc4IDAgMCAxLTIuMjQtMi4yNGwtLjE3NS0xLjEzOGExLjE3IDEuMTcgMCAwIDAtLjIxNS0uNTE4bC0uNjgtLjkyOGEyLjY3NyAyLjY3NyAwIDAgMSAwLTMuMTdsLjY4LS45MjhjLjExMi0uMTUzLjE4Ni0uMzMxLjIxNS0uNTE4bC4xNzUtMS4xNGEyLjY3OCAyLjY3OCAwIDAgMSAyLjI0LTIuMjRsMS4xMzktLjE3NWMuMTg3LS4wMjkuMzY1LS4xMDMuNTE4LS4yMTVsLjkyOC0uNjhhMi42NzcgMi42NzcgMCAwIDEgMy4xNyAwWk03LjMwMyAxLjcyOGwtLjkyNy42OGEyLjY3IDIuNjcgMCAwIDEtMS4xOC40ODlsLTEuMTM3LjE3NGExLjE3OSAxLjE3OSAwIDAgMC0uOTg3Ljk4N2wtLjE3NCAxLjEzNmEyLjY3NyAyLjY3NyAwIDAgMS0uNDg5IDEuMThsLS42OC45MjhhMS4xOCAxLjE4IDAgMCAwIDAgMS4zOTRsLjY4LjkyN2MuMjU2LjM0OC40MjQuNzUzLjQ4OSAxLjE4bC4xNzQgMS4xMzdjLjA3OC41MDkuNDc4LjkwOS45ODcuOTg3bDEuMTM2LjE3NGEyLjY3IDIuNjcgMCAwIDEgMS4xOC40ODlsLjkyOC42OGMuNDE0LjMwNS45NzkuMzA1IDEuMzk0IDBsLjkyNy0uNjhhMi42NyAyLjY3IDAgMCAxIDEuMTgtLjQ4OWwxLjEzNy0uMTc0YTEuMTggMS4xOCAwIDAgMCAuOTg3LS45ODdsLjE3NC0xLjEzNmEyLjY3IDIuNjcgMCAwIDEgLjQ4OS0xLjE4bC42OC0uOTI4YTEuMTc2IDEuMTc2IDAgMCAwIDAtMS4zOTRsLS42OC0uOTI3YTIuNjg2IDIuNjg2IDAgMCAxLS40ODktMS4xOGwtLjE3NC0xLjEzN2ExLjE3OSAxLjE3OSAwIDAgMC0uOTg3LS45ODdsLTEuMTM2LS4xNzRhMi42NzcgMi42NzcgMCAwIDEtMS4xOC0uNDg5bC0uOTI4LS42OGExLjE3NiAxLjE3NiAwIDAgMC0xLjM5NCAwWk0xMS4yOCA2Ljc4bC0zLjc1IDMuNzVhLjc1Ljc1IDAgMCAxLTEuMDYgMEw0LjcyIDguNzhhLjc1MS43NTEgMCAwIDEgLjAxOC0xLjA0Mi43NTEuNzUxIDAgMCAxIDEuMDQyLS4wMThMNyA4Ljk0bDMuMjItMy4yMmEuNzUxLjc1MSAwIDAgMSAxLjA0Mi4wMTguNzUxLjc1MSAwIDAgMSAuMDE4IDEuMDQyWiI+PC9wYXRoPgo8L3N2Zz4K)
[![Continuous Integration](https://github.com/hoverkraft-tech/ci-github-python/actions/workflows/__main-ci.yml/badge.svg)](https://github.com/hoverkraft-tech/ci-github-python/actions/workflows/__main-ci.yml)

<!-- badges:end -->

<!-- overview:start -->

## Overview

Opinionated GitHub Actions and reusable workflows for Python continuous integration.

<!-- overview:end -->

## Prerequisites

Use GitHub.com and a runner that supports same-repository `$/` references.
Pin external actions and workflows to a reviewed commit SHA.

Use a Linux runner that supports Node.js 24 actions.

Commit `pyproject.toml` and `uv.lock`. Include Ruff, Black, mypy, pytest and
pytest-cov in the default development dependency group.

Python CodeQL scanning runs by default. Check the [CodeQL options](github/workflows/continuous-integration.md#codeql)
if GitHub already scans your repository.

<!-- workflows:start -->

## Reusable workflows

| Workflow                                                                      | Description                                                                                     |
| ----------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------- |
| [Python Continuous Integration](github/workflows/continuous-integration.md)   | Run opinionated checks with project-owned configuration.                                        |
| [Prepare Python Package Release](github/workflows/prepare-package-release.md) | Plan a Python package release without changing the repository.                                  |
| [Publish Python release](github/workflows/release.md)                         | Publish the wheel and source distribution tested by continuous integration to a GitHub release. |

<!-- workflows:end -->

See the [quick start](github/workflows/continuous-integration.md#quick-start)
for a complete CI example and [report artifacts](github/workflows/continuous-integration.md#report-artifacts)
for publishing one report across all tested versions.
The [release example](github/workflows/release.md#example) shows how to publish
the tested wheel and source distribution to a GitHub release and, optionally,
[to PyPI](github/workflows/release.md#publish-to-pypi).

<!-- actions:start -->

## Actions

| Action                                        | Description                                                                   |
| --------------------------------------------- | ----------------------------------------------------------------------------- |
| [Audit Python](actions/audit/index.md)        | Audit locked production dependencies with pip-audit.                          |
| [Lint Python](actions/lint/index.md)          | Check Python using project-locked Ruff, Black and mypy.                       |
| [Setup Python](actions/setup-python/index.md) | Install Python and uv, cache downloads and synchronize locked dependencies.   |
| [Test Python](actions/test/index.md)          | Run pytest with detailed test results on every runtime and optional coverage. |

### Package

| Action                                                     | Description                                                              |
| ---------------------------------------------------------- | ------------------------------------------------------------------------ |
| [Publish Python package](actions/package/publish/index.md) | Publish the tested wheel and source distribution to PyPI or TestPyPI.    |
| [Test Python distribution](actions/package/test/index.md)  | Build, test and retain a Python wheel and source distribution.           |
| [Verify Python release](actions/package/verify/index.md)   | Check a tested package against its release tag, workflow run and commit. |

<!-- actions:end -->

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
