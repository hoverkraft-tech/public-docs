---
source_repo: hoverkraft-tech/ci-github-python
source_path: .github/workflows/release.md
source_branch: 1.0.0
source_run_id: 50463852296
last_synced: 2026-12-19T08:16:49.253Z
---

<!-- header:start -->

# GitHub Reusable Workflow: Publish Python release

<div align="center">
  <img src="/ci-github-python/assets/github/logo.svg" width="60px" align="center" alt="Publish Python release" />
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

Publish the wheel and source distribution tested by continuous integration to a GitHub release.

Plan the release with [prepare-package-release](prepare-package-release.md).
Pass its tag as [the CI package input](continuous-integration.md#distribution-checks).
The workflow checks the artifact ID, tag, workflow run and commit before handing
the tested files to CI GitHub Publish. Only publication needs `contents: write`.

### Example

Replace each `<commit-sha>` with the same reviewed commit. The project needs
a static `project.version` and a pinned build backend in `pyproject.toml`.

```yaml
name: Release
on:
  workflow_dispatch:
  schedule:
    - cron: "30 4 * * 1"
permissions: {}
jobs:
  prepare:
    uses: hoverkraft-tech/ci-github-python/.github/workflows/prepare-package-release.yml@<commit-sha>
    permissions:
      contents: read
      pull-requests: read
  validate:
    needs: prepare
    if: needs.prepare.outputs.status == 'ready'
    uses: hoverkraft-tech/ci-github-python/.github/workflows/continuous-integration.yml@<commit-sha>
    permissions:
      actions: read
      contents: read
      security-events: write
    with:
      package: ${{ needs.prepare.outputs.tag }}
  publish:
    needs: [prepare, validate]
    uses: hoverkraft-tech/ci-github-python/.github/workflows/release.yml@<commit-sha>
    permissions:
      actions: read
      contents: write
      pull-requests: read
    with:
      tag: ${{ needs.prepare.outputs.tag }}
      artifact-id: ${{ needs.validate.outputs.package-artifact-id }}
```

### Versions and retries

Run on the default branch. The planner skips unchanged and published versions.
Use the same `release-config` and project directory throughout. Tags support
`X.Y.Z`, an optional `v` prefix and an optional `-alpha.N`, `-beta.N` or `-rc.N`
suffix. For example, uv builds `v1.2.3-rc.1` as `1.2.3rc1`. The project files
stay unchanged after the build.

Rerun a failed publication while the artifact is available. To rebuild for
an existing tag, dispatch on that tag. Publication never moves a tag.
Use a protected GitHub environment to require approval before publication.

### Publish to PyPI

To make the package installable with pip, add this job to the example above.
Register a [Trusted Publisher](https://docs.pypi.org/trusted-publishers/adding-a-publisher/)
for the owner, repository, caller workflow filename and protected `pypi`
environment. PyPI requires the job in the caller workflow. Only this job
needs `id-token: write`. It runs without a checkout or package credentials.

```yaml
jobs:
  pypi:
    needs: [prepare, validate]
    runs-on: ubuntu-latest
    environment: pypi
    permissions:
      actions: read
      contents: read
      id-token: write
    steps:
      - uses: hoverkraft-tech/ci-github-python/actions/package/publish@<commit-sha>
        with:
          tag: ${{ needs.prepare.outputs.tag }}
          artifact-id: ${{ needs.validate.outputs.package-artifact-id }}
```

Set `needs: [prepare, validate, pypi]` on the GitHub `publish` job so the
planner can retry a failed PyPI upload before the GitHub release is public.
To preview without uploading, set `dry-run: "true"` on the action, remove
`id-token: write` and omit the GitHub publication job.

### Permissions

- **`actions`**: `read`
- **`contents`**: `write`
- **`pull-requests`**: `read`

<!-- overview:end -->

<!-- jscpd:ignore-start -->
<!-- Generated API reference repeats action and workflow metadata. -->

<details>
<summary>Generated input reference. Use the release example above for the trigger and commit.</summary>

<!-- usage:start -->

## Usage

```yaml
name: Publish Python release
on:
  push:
    branches:
      - main
permissions: {}
jobs:
  release:
    uses: hoverkraft-tech/ci-github-python/.github/workflows/release.yml@fa1a28c036573d98a3c61758b04f5b31402dd720 # 1.0.0
    permissions:
      actions: read
      contents: write
      pull-requests: read
    secrets:
      # Optional complete JSON summary configuration including credentials. Overrides the input.
      changelog-summary: ""
    with:
      # Prepared semantic-version tag used for packaging.
      # This input is required.
      tag: ""

      # Immutable package-artifact-id from continuous-integration.yml in this run and commit. The caller must require successful validation.
      # This input is required.
      artifact-id: ""

      # Optional project path for scoped release notes. Use the same path in preparation and publication.
      working-directory: ""

      # Partial YAML or JSON release configuration forwarded unchanged to ci-github-publish/actions/release/create. Use the same configuration when planning.
      release-config: ""

      # Optional complete JSON summary configuration. Use the secret when it contains credentials; a nonempty secret overrides this input.
      changelog-summary: ""

      # Optional GitHub environment protecting publication.
      environment: ""
```

<!-- usage:end -->

</details>

<!-- inputs:start -->

## Inputs

### Workflow Call Inputs

| **Input**               | **Description**                                                                                                                                       | **Required** | **Type**   | **Default** |
| ----------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------- | ------------ | ---------- | ----------- |
| **`tag`**               | Prepared semantic-version tag used for packaging.                                                                                                     | **true**     | **string** | -           |
| **`artifact-id`**       | Immutable package-artifact-id from continuous-integration.yml in this run and commit. The caller must require successful validation.                  | **true**     | **string** | -           |
| **`working-directory`** | Optional project path for scoped release notes. Use the same path in preparation and publication.                                                     | **false**    | **string** | -           |
| **`release-config`**    | Partial YAML or JSON release configuration forwarded unchanged to ci-github-publish/actions/release/create. Use the same configuration when planning. | **false**    | **string** | -           |
| **`changelog-summary`** | Optional complete JSON summary configuration. Use the secret when it contains credentials; a nonempty secret overrides this input.                    | **false**    | **string** | -           |
| **`environment`**       | Optional GitHub environment protecting publication.                                                                                                   | **false**    | **string** | -           |

<!-- inputs:end -->

<!-- secrets:start -->

## Secrets

| **Secret**              | **Description**                                                                          | **Required** |
| ----------------------- | ---------------------------------------------------------------------------------------- | ------------ |
| **`changelog-summary`** | Optional complete JSON summary configuration including credentials. Overrides the input. | **false**    |

<!-- secrets:end -->

<!-- outputs:start -->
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
