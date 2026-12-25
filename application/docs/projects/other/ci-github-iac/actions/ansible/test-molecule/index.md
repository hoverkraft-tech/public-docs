---
title: Test Molecule
source_repo: hoverkraft-tech/ci-github-iac
source_path: actions/ansible/test-molecule/README.md
source_branch: main
source_run_id: 51750847698
last_synced: 2026-12-25T08:01:36.565Z
---

<!-- header:start -->

# ![Icon](data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIyNCIgaGVpZ2h0PSIyNCIgdmlld0JveD0iMCAwIDI0IDI0IiBmaWxsPSJub25lIiBzdHJva2U9ImN1cnJlbnRDb2xvciIgc3Ryb2tlLXdpZHRoPSIyIiBzdHJva2UtbGluZWNhcD0icm91bmQiIHN0cm9rZS1saW5lam9pbj0icm91bmQiIGNsYXNzPSJmZWF0aGVyIGZlYXRoZXItY2hlY2stY2lyY2xlIiBjb2xvcj0icHVycGxlIj48cGF0aCBkPSJNMjIgMTEuMDhWMTJhMTAgMTAgMCAxIDEtNS45My05LjE0Ij48L3BhdGg+PHBvbHlsaW5lIHBvaW50cz0iMjIgNCAxMiAxNC4wMSA5IDExLjAxIj48L3BvbHlsaW5lPjwvc3ZnPg==) GitHub Action: Ansible - Test Molecule

<div align="center">
  <img src="/ci-github-iac/assets/github/logo.svg" width="60px" align="center" alt="Ansible - Test Molecule" />
</div>

---

<!-- header:end -->
<!-- badges:start -->

[![Marketplace](https://img.shields.io/badge/Marketplace-ansible------test--molecule-blue?logo=github-actions)](https://github.com/marketplace/actions/ansible---test-molecule)
[![Release](https://img.shields.io/github/v/release/hoverkraft-tech/ci-github-iac)](https://github.com/hoverkraft-tech/ci-github-iac/releases)
[![License](https://img.shields.io/github/license/hoverkraft-tech/ci-github-iac)](http://choosealicense.com/licenses/mit/)
[![Stars](https://img.shields.io/github/stars/hoverkraft-tech/ci-github-iac?style=social)](https://img.shields.io/github/stars/hoverkraft-tech/ci-github-iac?style=social)
[![PRs Welcome](https://img.shields.io/badge/PRs-welcome-brightgreen.svg)](https://github.com/hoverkraft-tech/ci-github-iac/blob/main/CONTRIBUTING.md)
![GitHub Verified Creator](https://img.shields.io/badge/GitHub-Verified%20Creator-4493F8?logo=data:image/svg%2bxml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAxNiAxNiIgd2lkdGg9IjE2IiBoZWlnaHQ9IjE2IiBmaWxsPSJyZ2IoNjgsIDE0NywgMjQ4KSI+CiAgPHBhdGggZD0ibTkuNTg1LjUyLjkyOS42OGMuMTUzLjExMi4zMzEuMTg2LjUxOC4yMTVsMS4xMzguMTc1YTIuNjc4IDIuNjc4IDAgMCAxIDIuMjQgMi4yNGwuMTc0IDEuMTM5Yy4wMjkuMTg3LjEwMy4zNjUuMjE1LjUxOGwuNjguOTI4YTIuNjc3IDIuNjc3IDAgMCAxIDAgMy4xN2wtLjY4LjkyOGExLjE3NCAxLjE3NCAwIDAgMC0uMjE1LjUxOGwtLjE3NSAxLjEzOGEyLjY3OCAyLjY3OCAwIDAgMS0yLjI0MSAyLjI0MWwtMS4xMzguMTc1YTEuMTcgMS4xNyAwIDAgMC0uNTE4LjIxNWwtLjkyOC42OGEyLjY3NyAyLjY3NyAwIDAgMS0zLjE3IDBsLS45MjgtLjY4YTEuMTc0IDEuMTc0IDAgMCAwLS41MTgtLjIxNUwzLjgzIDE0LjQxYTIuNjc4IDIuNjc4IDAgMCAxLTIuMjQtMi4yNGwtLjE3NS0xLjEzOGExLjE3IDEuMTcgMCAwIDAtLjIxNS0uNTE4bC0uNjgtLjkyOGEyLjY3NyAyLjY3NyAwIDAgMSAwLTMuMTdsLjY4LS45MjhjLjExMi0uMTUzLjE4Ni0uMzMxLjIxNS0uNTE4bC4xNzUtMS4xNGEyLjY3OCAyLjY3OCAwIDAgMSAyLjI0LTIuMjRsMS4xMzktLjE3NWMuMTg3LS4wMjkuMzY1LS4xMDMuNTE4LS4yMTVsLjkyOC0uNjhhMi42NzcgMi42NzcgMCAwIDEgMy4xNyAwWk03LjMwMyAxLjcyOGwtLjkyNy42OGEyLjY3IDIuNjcgMCAwIDEtMS4xOC40ODlsLTEuMTM3LjE3NGExLjE3OSAxLjE3OSAwIDAgMC0uOTg3Ljk4N2wtLjE3NCAxLjEzNmEyLjY3NyAyLjY3NyAwIDAgMS0uNDg5IDEuMThsLS42OC45MjhhMS4xOCAxLjE4IDAgMCAwIDAgMS4zOTRsLjY4LjkyN2MuMjU2LjM0OC40MjQuNzUzLjQ4OSAxLjE4bC4xNzQgMS4xMzdjLjA3OC41MDkuNDc4LjkwOS45ODcuOTg3bDEuMTM2LjE3NGEyLjY3IDIuNjcgMCAwIDEgMS4xOC40ODlsLjkyOC42OGMuNDE0LjMwNS45NzkuMzA1IDEuMzk0IDBsLjkyNy0uNjhhMi42NyAyLjY3IDAgMCAxIDEuMTgtLjQ4OWwxLjEzNy0uMTc0YTEuMTggMS4xOCAwIDAgMCAuOTg3LS45ODdsLjE3NC0xLjEzNmEyLjY3IDIuNjcgMCAwIDEgLjQ4OS0xLjE4bC42OC0uOTI4YTEuMTc2IDEuMTc2IDAgMCAwIDAtMS4zOTRsLS42OC0uOTI3YTIuNjg2IDIuNjg2IDAgMCAxLS40ODktMS4xOGwtLjE3NC0xLjEzN2ExLjE3OSAxLjE3OSAwIDAgMC0uOTg3LS45ODdsLTEuMTM2LS4xNzRhMi42NzcgMi42NzcgMCAwIDEtMS4xOC0uNDg5bC0uOTI4LS42OGExLjE3NiAxLjE3NiAwIDAgMC0xLjM5NCAwWk0xMS4yOCA2Ljc4bC0zLjc1IDMuNzVhLjc1Ljc1IDAgMCAxLTEuMDYgMEw0LjcyIDguNzhhLjc1MS43NTEgMCAwIDEgLjAxOC0xLjA0Mi43NTEuNzUxIDAgMCAxIDEuMDQyLS4wMThMNyA4Ljk0bDMuMjItMy4yMmEuNzUxLjc1MSAwIDAgMSAxLjA0Mi4wMTguNzUxLjc1MSAwIDAgMSAuMDE4IDEuMDQyWiI+PC9wYXRoPgo8L3N2Zz4K)
[![Continuous Integration](https://github.com/hoverkraft-tech/ci-github-iac/actions/workflows/__main-ci.yml/badge.svg)](https://github.com/hoverkraft-tech/ci-github-iac/actions/workflows/__main-ci.yml)

<!-- badges:end -->
<!-- overview:start -->

## Overview

Run molecule tests and retain validated native evidence for consolidated CI reporting.

Run a native Molecule scenario and publish its Ansible task reports.
The report identifies the scenario by its checkout-relative directory.

### Run a scenario

Molecule and Ansible run on the GitHub runner. Your scenario selects its inventory,
target environment and test sequence: containers, an existing test host or a VM.
This action installs the pinned tools, runs `molecule test`, and publishes results.
Use [ansible/test](../test/index.md) for test playbooks and collection sanity.

```yaml
- name: Test Ansible with Molecule
  uses: hoverkraft-tech/ci-github-iac/actions/ansible/test-molecule@<reviewed-full-commit-sha>
  with:
    molecule-scenario: tests/molecule/default
    ansible-requirements: requirements.txt
    python-version-file: .python-version
```

Supply a directory containing `molecule.yml` with
[Ansible-native configuration](https://docs.ansible.com/projects/molecule/ansible-native/).
Configure inventories, playbook locations, Galaxy dependencies and the sequence
in that file. The action supplies no base configuration, inventory or reboot step.
Use a workflow matrix to test multiple scenarios. The selected scenario must
produce native Ansible JUnit task reports; empty report sets fail.
The [local fixture](https://github.com/hoverkraft-tech/ci-github-iac/blob/main/tests/fixture/molecule/local/molecule.yml) runs
without a VM. Molecule's [container examples](https://docs.ansible.com/projects/molecule/examples/)
show how scenarios can manage container targets.

### Runtime and cleanup

Use a fresh Linux GitHub-hosted runner. Supply an exact stable `ansible-core==X.Y.Z`
pin in `ansible-requirements`; the action installs that pin and its maintained
Molecule release into a private environment. The action owns Python setup through
actions/setup-python. Pass `python-version-file` for the consumer's maintained
controller pin; otherwise setup-python reads the root `.python-version` or uses
the Python already on PATH. Select a version supported by both pinned tools.
Configure extra target dependencies and collection search paths in the scenario
or `ansible-config`. Input files must remain inside the checkout and use letters,
digits, dots, underscores, hyphens and slashes.

Molecule honors the scenario's native resource lifecycle and failure cleanup.
Scenarios that create resources must provide idempotent cleanup/destroy playbooks
and include destruction in their test sequence. If the test process is interrupted
or times out, the action retries native `molecule destroy` with a two-minute limit.
Timeouts and cleanup failures remain failures. Allow time for cleanup and reporting
in the job timeout. Forced runner termination can interrupt cleanup entirely;
externally hosted resources need their own recovery policy.

### Test an existing VM

When a scenario needs a full OS, [vm/create](../../vm/create/index.md) can create
it in the same job. Pass its `ssh-config` and `name` outputs through step environment
variables referenced by your scenario's inventory. The
[QEMU fixture](https://github.com/hoverkraft-tech/ci-github-iac/blob/main/tests/fixture/molecule/smoke/molecule.yml) demonstrates
this connection and chooses to test reboot persistence. No VM input is required.
Keep [vm/destroy](../../vm/destroy/index.md) in an `always()` workflow step;
a scenario targeting an externally created VM must not destroy it itself.
[vm/test](../../vm/test/index.md) can verify the installed state afterward.

### Publish results

Only native test outcomes are retained; no execution-status test is invented.
Runtime state, inventory, installed tools and raw logs stay private. Native
assertion details are public: use synthetic data and no_log for private values.
Call common publish-ci-reports once after all producers, then a separate CI complete
gate. Producers need contents: read and actions: read, without comment permissions.
Never execute untrusted tests via pull_request_target.

<!-- overview:end -->
<!-- usage:start -->

## Usage

```yaml
- uses: hoverkraft-tech/ci-github-iac/actions/ansible/test-molecule@33d6775c34d91454c813e77cfd0e6ef14bda6b67 # 2.0.2
  with:
    # Checkout-relative directory containing molecule.yml. The scenario defines its inventory, playbooks and test sequence.
    # This input is required.
    molecule-scenario: ""

    # Checkout-relative requirements file containing exactly one stable ansible-core==X.Y.Z pin.
    # This input is required.
    ansible-requirements: ""

    # Controller Python version file for the pinned Molecule runtime. Empty uses the root .python-version, then the runner Python.
    python-version-file: ""

    # Optional checkout-relative ansible.cfg for scenario execution and collection search paths.
    ansible-config: ""

    # Native test sequence deadline, from 1 to 40 minutes. Interrupted runs allow two additional minutes for scenario cleanup.
    # Default: `20`
    test-timeout-minutes: "20"
```

<!-- usage:end -->
<!-- inputs:start -->

## Inputs

| **Input**                  | **Description**                                                                                                              | **Required** | **Default** |
| -------------------------- | ---------------------------------------------------------------------------------------------------------------------------- | ------------ | ----------- |
| **`molecule-scenario`**    | Checkout-relative directory containing molecule.yml. The scenario defines its inventory, playbooks and test sequence.        | **true**     | -           |
| **`ansible-requirements`** | Checkout-relative requirements file containing exactly one stable ansible-core==X.Y.Z pin.                                   | **true**     | -           |
| **`python-version-file`**  | Controller Python version file for the pinned Molecule runtime. Empty uses the root .python-version, then the runner Python. | **false**    | -           |
| **`ansible-config`**       | Optional checkout-relative ansible.cfg for scenario execution and collection search paths.                                   | **false**    | -           |
| **`test-timeout-minutes`** | Native test sequence deadline, from 1 to 40 minutes. Interrupted runs allow two additional minutes for scenario cleanup.     | **false**    | `20`        |

<!-- inputs:end -->
<!-- secrets:start -->
<!-- secrets:end -->
<!-- outputs:start -->

## Outputs

| **Output**               | **Description**                                |
| ------------------------ | ---------------------------------------------- |
| **`report-artifact-id`** | Artifact ID for the Molecule scenario results. |

<!-- outputs:end -->
<!-- examples:start -->
<!-- examples:end -->
<!-- contributing:start -->

## Contributing

Contributions are welcome! Please see the [contributing guidelines](https://github.com/hoverkraft-tech/ci-github-iac/blob/main/CONTRIBUTING.md) for more details.

<!-- contributing:end -->
<!-- security:start -->
<!-- security:end -->
<!-- license:start -->

## License

This project is licensed under the MIT License.

SPDX-License-Identifier: MIT

Copyright © 2026 Hoverkraft

For more details, see the [license](http://choosealicense.com/licenses/mit/).

<!-- license:end -->
<!-- generated:start -->

---

This documentation was automatically generated by [CI Dokumentor](https://github.com/hoverkraft-tech/ci-dokumentor).

<!-- generated:end -->
