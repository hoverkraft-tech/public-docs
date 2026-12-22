---
title: Create
source_repo: hoverkraft-tech/ci-github-iac
source_path: actions/vm/create/README.md
source_branch: 2.0.2
source_run_id: 51071793314
last_synced: 2026-12-22T13:58:58.933Z
---

<!-- header:start -->

# ![Icon](data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIyNCIgaGVpZ2h0PSIyNCIgdmlld0JveD0iMCAwIDI0IDI0IiBmaWxsPSJub25lIiBzdHJva2U9ImN1cnJlbnRDb2xvciIgc3Ryb2tlLXdpZHRoPSIyIiBzdHJva2UtbGluZWNhcD0icm91bmQiIHN0cm9rZS1saW5lam9pbj0icm91bmQiIGNsYXNzPSJmZWF0aGVyIGZlYXRoZXItc2VydmVyIiBjb2xvcj0icHVycGxlIj48cmVjdCB4PSIyIiB5PSIyIiB3aWR0aD0iMjAiIGhlaWdodD0iOCIgcng9IjIiIHJ5PSIyIj48L3JlY3Q+PHJlY3QgeD0iMiIgeT0iMTQiIHdpZHRoPSIyMCIgaGVpZ2h0PSI4IiByeD0iMiIgcnk9IjIiPjwvcmVjdD48bGluZSB4MT0iNiIgeTE9IjYiIHgyPSI2LjAxIiB5Mj0iNiI+PC9saW5lPjxsaW5lIHgxPSI2IiB5MT0iMTgiIHgyPSI2LjAxIiB5Mj0iMTgiPjwvbGluZT48L3N2Zz4=) GitHub Action: VM - Create

<div align="center">
  <img src="/ci-github-iac/assets/github/logo.svg" width="60px" align="center" alt="VM - Create" />
</div>

---

<!-- header:end -->
<!-- badges:start -->

[![Marketplace](https://img.shields.io/badge/Marketplace-vm------create-blue?logo=github-actions)](https://github.com/marketplace/actions/vm---create)
[![Release](https://img.shields.io/github/v/release/hoverkraft-tech/ci-github-iac)](https://github.com/hoverkraft-tech/ci-github-iac/releases)
[![License](https://img.shields.io/github/license/hoverkraft-tech/ci-github-iac)](http://choosealicense.com/licenses/mit/)
[![Stars](https://img.shields.io/github/stars/hoverkraft-tech/ci-github-iac?style=social)](https://img.shields.io/github/stars/hoverkraft-tech/ci-github-iac?style=social)
[![PRs Welcome](https://img.shields.io/badge/PRs-welcome-brightgreen.svg)](https://github.com/hoverkraft-tech/ci-github-iac/blob/main/CONTRIBUTING.md)
![GitHub Verified Creator](https://img.shields.io/badge/GitHub-Verified%20Creator-4493F8?logo=data:image/svg%2bxml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAxNiAxNiIgd2lkdGg9IjE2IiBoZWlnaHQ9IjE2IiBmaWxsPSJyZ2IoNjgsIDE0NywgMjQ4KSI+CiAgPHBhdGggZD0ibTkuNTg1LjUyLjkyOS42OGMuMTUzLjExMi4zMzEuMTg2LjUxOC4yMTVsMS4xMzguMTc1YTIuNjc4IDIuNjc4IDAgMCAxIDIuMjQgMi4yNGwuMTc0IDEuMTM5Yy4wMjkuMTg3LjEwMy4zNjUuMjE1LjUxOGwuNjguOTI4YTIuNjc3IDIuNjc3IDAgMCAxIDAgMy4xN2wtLjY4LjkyOGExLjE3NCAxLjE3NCAwIDAgMC0uMjE1LjUxOGwtLjE3NSAxLjEzOGEyLjY3OCAyLjY3OCAwIDAgMS0yLjI0MSAyLjI0MWwtMS4xMzguMTc1YTEuMTcgMS4xNyAwIDAgMC0uNTE4LjIxNWwtLjkyOC42OGEyLjY3NyAyLjY3NyAwIDAgMS0zLjE3IDBsLS45MjgtLjY4YTEuMTc0IDEuMTc0IDAgMCAwLS41MTgtLjIxNUwzLjgzIDE0LjQxYTIuNjc4IDIuNjc4IDAgMCAxLTIuMjQtMi4yNGwtLjE3NS0xLjEzOGExLjE3IDEuMTcgMCAwIDAtLjIxNS0uNTE4bC0uNjgtLjkyOGEyLjY3NyAyLjY3NyAwIDAgMSAwLTMuMTdsLjY4LS45MjhjLjExMi0uMTUzLjE4Ni0uMzMxLjIxNS0uNTE4bC4xNzUtMS4xNGEyLjY3OCAyLjY3OCAwIDAgMSAyLjI0LTIuMjRsMS4xMzktLjE3NWMuMTg3LS4wMjkuMzY1LS4xMDMuNTE4LS4yMTVsLjkyOC0uNjhhMi42NzcgMi42NzcgMCAwIDEgMy4xNyAwWk03LjMwMyAxLjcyOGwtLjkyNy42OGEyLjY3IDIuNjcgMCAwIDEtMS4xOC40ODlsLTEuMTM3LjE3NGExLjE3OSAxLjE3OSAwIDAgMC0uOTg3Ljk4N2wtLjE3NCAxLjEzNmEyLjY3NyAyLjY3NyAwIDAgMS0uNDg5IDEuMThsLS42OC45MjhhMS4xOCAxLjE4IDAgMCAwIDAgMS4zOTRsLjY4LjkyN2MuMjU2LjM0OC40MjQuNzUzLjQ4OSAxLjE4bC4xNzQgMS4xMzdjLjA3OC41MDkuNDc4LjkwOS45ODcuOTg3bDEuMTM2LjE3NGEyLjY3IDIuNjcgMCAwIDEgMS4xOC40ODlsLjkyOC42OGMuNDE0LjMwNS45NzkuMzA1IDEuMzk0IDBsLjkyNy0uNjhhMi42NyAyLjY3IDAgMCAxIDEuMTgtLjQ4OWwxLjEzNy0uMTc0YTEuMTggMS4xOCAwIDAgMCAuOTg3LS45ODdsLjE3NC0xLjEzNmEyLjY3IDIuNjcgMCAwIDEgLjQ4OS0xLjE4bC42OC0uOTI4YTEuMTc2IDEuMTc2IDAgMCAwIDAtMS4zOTRsLS42OC0uOTI3YTIuNjg2IDIuNjg2IDAgMCAxLS40ODktMS4xOGwtLjE3NC0xLjEzN2ExLjE3OSAxLjE3OSAwIDAgMC0uOTg3LS45ODdsLTEuMTM2LS4xNzRhMi42NzcgMi42NzcgMCAwIDEtMS4xOC0uNDg5bC0uOTI4LS42OGExLjE3NiAxLjE3NiAwIDAgMC0xLjM5NCAwWk0xMS4yOCA2Ljc4bC0zLjc1IDMuNzVhLjc1Ljc1IDAgMCAxLTEuMDYgMEw0LjcyIDguNzhhLjc1MS43NTEgMCAwIDEgLjAxOC0xLjA0Mi43NTEuNzUxIDAgMCAxIDEuMDQyLS4wMThMNyA4Ljk0bDMuMjItMy4yMmEuNzUxLjc1MSAwIDAgMSAxLjA0Mi4wMTguNzUxLjc1MSAwIDAgMSAuMDE4IDEuMDQyWiI+PC9wYXRoPgo8L3N2Zz4K)
[![Continuous Integration](https://github.com/hoverkraft-tech/ci-github-iac/actions/workflows/__main-ci.yml/badge.svg)](https://github.com/hoverkraft-tech/ci-github-iac/actions/workflows/__main-ci.yml)

<!-- badges:end -->
<!-- overview:start -->

## Overview

Create an isolated disposable VM, rolling back resources if startup fails.

Create a disposable VM and return the reference used by testing and cleanup.

### Compose the VM actions

Create the VM, [run tests](../test/index.md) and
[destroy it](../destroy/index.md) in the same job. Pass the same `vm` output to
testing and cleanup. Choose the backend only when creating the VM; both later
actions use that reference to select the matching implementation automatically.

After checkout, supply your VM configuration and a
[Goss suite](https://github.com/hoverkraft-tech/ci-github-iac/blob/main/tests/fixture/goss/valid.yaml):

```yaml
- name: Create VM
  id: vm
  uses: hoverkraft-tech/ci-github-iac/actions/vm/create@<reviewed-full-commit-sha>
  with:
    vm-config: tests/lima.yml
- name: Test VM
  uses: hoverkraft-tech/ci-github-iac/actions/vm/test@<same-reviewed-full-commit-sha>
  with:
    vm: ${{ steps.vm.outputs.vm }}
    goss-file: tests/goss.yaml
- name: Destroy VM
  if: ${{ always() && steps.vm.outputs.vm != '' }}
  uses: hoverkraft-tech/ci-github-iac/actions/vm/destroy@<same-reviewed-full-commit-sha>
  with:
    vm: ${{ steps.vm.outputs.vm }}
```

Testing leaves the VM running. Add further `vm/test` steps or an
[Ansible Molecule scenario](../../ansible/test-molecule/index.md) before destruction to
check deployment, idempotence and reboot against the same VM.
Reference the creation step's `name` and `ssh-config` outputs in that scenario's
inventory; Molecule's target and sequence are configured by the scenario.

Call common `publish-ci-reports` once after all producers to publish the consolidated
report, then use a separate `CI complete` gate. Producers need `actions: read`.
The maintained [VM test workflow](https://github.com/hoverkraft-tech/ci-github-iac/blob/main/.github/workflows/__test-action-vm-test.yml) also
covers failures and repeated tests. No consumer Makefile is required.

### Runner and configuration

Use an ephemeral Linux x86-64 runner with KVM, network access and `contents: read`.
Check out the consumer repository with `persist-credentials: false`. Reserve a
90-minute job timeout for installation, startup, testing and cleanup. Pin all
three VM actions to the same reviewed full commit SHA.

`vm-config` must point to an existing file within the checkout, using the format
for the selected backend below. Missing or blank input fails before allocating
a runtime. Your repository supplies the image and resource settings; no default
configuration is supplied. Treat configuration and scripts as trusted repository code.

### Choose a backend

| Need                                                             | `backend`        | `vm-config`          |
| ---------------------------------------------------------------- | ---------------- | -------------------- |
| Start an image and provision it with Lima                        | `lima` (default) | Lima YAML            |
| Test an unattended installer ISO, or boot a QCOW2 image directly | `qemu`           | JSON described below |

Both choices create a VM with the same outputs and testing and cleanup actions.

#### Lima

Omit `backend` or set it to `lima`. The
[test fixture](https://github.com/hoverkraft-tech/ci-github-iac/blob/main/tests/fixture/lima.yml) provides a digest-pinned Ubuntu
configuration. The action installs Lima and QEMU and starts the guest in plain
mode: host mounts, SSH agent forwarding and dynamic port forwarding are disabled.
Provisioning defined in the configuration still runs. Lima tools can use the
returned `name` with `LIMA_HOME` set to `vm`.

#### Direct QEMU

Set `backend: qemu` to boot an unattended installer ISO, such as Proxmox, directly
on the runner. QEMU uses KVM, UEFI and a private raw disk
under `/var/tmp/iac-qemu-<uid>-<random>`. Lima's maintained setup action installs
the host dependencies; this backend does not start a Lima guest.
Supply a JSON `vm-config` with explicit resources, media, network and SSH identity:

```json
{
  "cpus": 2,
  "memoryMiB": 4096,
  "diskGiB": 32,
  "diskSerial": "TEST_DISK",
  "iso": ".local/test/installer.iso",
  "network": {
    "subnet": "192.0.2.0/24",
    "address": "192.0.2.10",
    "gateway": "192.0.2.1",
    "dns": "192.0.2.2",
    "mac": "02:00:00:00:00:01"
  },
  "ssh": { "user": "root", "privateKey": ".local/test/key" }
}
```

All media and keys must be regular checkout files. Use synthetic credentials.
Consumers verify downloads and prepare the ISO's unattended answer with matching
network, disk serial and SSH public key. The installer must power off on success;
the action then boots the installed disk without the ISO and waits for SSH.
Alternatively replace `iso` with a trusted `image` (QCOW2), optionally supplying
a cloud-init `seed` ISO. The image is converted to a private raw disk, then resized.
Images must fit diskGiB. No arbitrary QEMU arguments or host disks are accepted.
Limits are 1–16 CPUs, 1–65536 MiB memory and 1–128 GiB disk. The runner must have
sufficient disk-backed storage and memory. Network addresses must be distinct
hosts in the supplied IPv4 subnet (prefix 8–30); MAC addresses start with `02`.

SSH is exposed on a dynamically allocated loopback port, with a private key and
known-hosts file. Initial trust is confined to that owned endpoint; later calls
require the recorded host key.
The startup budget is checked while waiting for installer power-off and SSH
readiness. Preparation and subprocesses have their own bounded deadlines;
allow extra time for them and cleanup in the job timeout. Startup failure
attempts verified rollback; always schedule `vm/destroy` to retry cleanup.
Reports belong to `vm/test`; no raw console logs, keys or VM state are published.
Application readiness checks remain in consumer tests.

### Startup and cleanup

The action allocates a private runtime directory and exports it as `vm` before
starting the guest, so cleanup can retry after startup failure. The startup
budget defaults to ten minutes and accepts 1 to 40 minutes through
`startup-timeout-minutes`. Lima adds one minute to its startup subprocess deadline.
Failed startup rolls back
partial creation. The runtime is retained if rollback cannot verify removal;
keep the `always()` destruction step and let failures fail the job.

Never upload the runtime directory, which contains SSH keys and VM state.
Forced runner termination can interrupt cleanup; ephemeral runner disposal
bounds remaining resources. Persistent runners and cloud resources are outside
this action's scope. If a scenario creates external resources, verify their
cleanup before calling `vm/destroy`; destruction cannot verify
application-specific resources such as remote browser devices.

### SSH access

For host tools, both backends return a private `ssh-config` and a `name` to use
as the SSH host alias: `ssh -F <ssh-config> <name> uname -s`. Keep the SSH
configuration private. `vm/test` uses it internally to open fresh guest logins.

<!-- overview:end -->
<!-- usage:start -->

## Usage

```yaml
- uses: hoverkraft-tech/ci-github-iac/actions/vm/create@33d6775c34d91454c813e77cfd0e6ef14bda6b67 # 2.0.2
  with:
    # Creation backend, lima (default) or qemu. Testing and cleanup use the returned vm reference without another backend choice.
    # Default: `lima`
    backend: lima

    # Checkout configuration file. Lima uses YAML in plain mode; QEMU uses the JSON schema described above.
    # This input is required.
    vm-config: ""

    # Startup budget, from 1 to 40 minutes. Lima adds one minute to its startup subprocess deadline; QEMU checks the budget during installation and SSH readiness, with separate subprocess deadlines.
    # Default: `10`
    startup-timeout-minutes: "10"
```

<!-- usage:end -->
<!-- inputs:start -->

## Inputs

| **Input**                     | **Description**                                                                                                                                                                                  | **Required** | **Default** |
| ----------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------ | ----------- |
| **`backend`**                 | Creation backend, lima (default) or qemu. Testing and cleanup use the returned vm reference without another backend choice.                                                                      | **false**    | `lima`      |
| **`vm-config`**               | Checkout configuration file. Lima uses YAML in plain mode; QEMU uses the JSON schema described above.                                                                                            | **true**     | -           |
| **`startup-timeout-minutes`** | Startup budget, from 1 to 40 minutes. Lima adds one minute to its startup subprocess deadline; QEMU checks the budget during installation and SSH readiness, with separate subprocess deadlines. | **false**    | `10`        |

<!-- inputs:end -->
<!-- secrets:start -->
<!-- secrets:end -->
<!-- outputs:start -->

## Outputs

| **Output**       | **Description**                                                                                                               |
| ---------------- | ----------------------------------------------------------------------------------------------------------------------------- |
| **`ssh-config`** | Private SSH configuration for either backend, using the returned name as host alias. Never upload it.                         |
| **`vm`**         | VM reference for testing and cleanup on the same runner; the path to its private runtime directory, allocated before startup. |
| **`name`**       | Instance name and host alias for the returned ssh-config.                                                                     |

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
