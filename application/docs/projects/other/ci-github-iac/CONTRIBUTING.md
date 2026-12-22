---
source_repo: hoverkraft-tech/ci-github-iac
source_path: CONTRIBUTING.md
source_branch: 2.0.2
source_run_id: 51071793314
last_synced: 2026-12-22T13:58:58.933Z
---

# Contributing

Use the [common commit process](https://github.com/hoverkraft-tech/ci-github-common/blob/d851f5469b2817379e43e1f56e4a771ef9f1114e/docs/usage/commits.md)
for commit messages, PR titles and dependency updates.

## Make and workflow conventions

Follow the [Hoverkraft Makefile](https://github.com/hoverkraft-tech/ci-github-container/blob/main/Makefile)
and [workflow layout](https://github.com/hoverkraft-tech/ci-github-container/tree/main/.github/workflows).
Use annotated Make targets for generated help and a shared `run_linter` helper
for `lint` and `lint-fix`. The container uses Linux amd64, the caller's UID/GID,
and the checkout's absolute path for its workspace. A failed image build stops
the command before linting.

`make help` lists commands. `make lint-fix` applies supported automatic fixes;
`make lint docs/` limits linting to matching paths. Positional filters are accepted
only for lint commands; unknown standalone targets still fail. `make ci` runs
dependency installation, unit tests and linting without applying fixes. VM integration tests run in hosted action-test workflows.

Internal `__main-ci.yml` and `__pull-request-ci.yml` call `__shared-ci.yml`, which runs `__checks.yml`, publishes its reports and checks completion.
Main supports branch and tag pushes and manual runs; PR CI also supports merge queues. Both
cancel superseded runs for the same workflow and ref. Each public action has a
dedicated test workflow, with backend and scenario variants inside it. Other actions
provide fixture setup or cleanup; assertions verify the action named by the workflow.
Consumers compose the same actions in their VM jobs.
Use `test-action-` caller IDs in [the checks workflow](https://github.com/hoverkraft-tech/ci-github-iac/blob/main/.github/workflows/__checks.yml).
Name test steps `Arrange - ...`,
`Act - ...` and `Assert - ...`; place assertions next to the behavior they verify.
Use explicit `Cleanup - ...` steps with `always()` for fixture teardown, even when
an action or assertion fails. Repeat Act/Assert pairs for independent cases sharing
the same fixture; repeated calls may form one Act phase when testing report isolation.
Workflows start with `permissions: {}` and grant only the permissions required by
each job. Keep Actions pinned and step names descriptive.

Add each action with a JavaScript package to the `continuous-integration` matrix.
Each entry passes its directory to the shared Node.js workflow, which detects the
test command and collects coverage. The first entry also runs JavaScript CodeQL
and dependency review for the repository. The shared linter handles Actions CodeQL.

## Repository automation

Keep the five Hoverkraft maintenance workflows alongside the CI entrypoints:

- `__greetings.yml` welcomes first-time contributors on new issues and PRs.
- `__need-fix-to-issue.yml` turns fix markers into issues after main pushes, or
  for a manually selected commit range.
- `__semantic-pull-request.yml` validates Conventional Commit PR titles.
- `__renovate.yml` runs dependency updates weekly and on manual dispatch.
- `__stale.yml` manages inactive issues and PRs daily using shared defaults.

The four collaboration workflows reuse the pinned ci-github-common workflows.
Renovate uses the organization's `CI_BOT_APP_CLIENT_ID` Actions variable and
`CI_BOT_APP_PRIVATE_KEY` Actions secret. Its GitHub App must be installed on this
repository with the permissions requested by the token-generation step.
The internal `tests/fixture/prepare-vm` action prepares synthetic VM configurations
without starting guests or asserting action behavior. Keep its Ubuntu image URL and
checksum aligned with `tests/fixture/lima.yml`.

The Lima version is maintained in `actions/vm/create/action.yml`.
Keep the token scoped to this repository and the repository configuration in
`.github/renovate.json`. Dependabot owns Actions, Dockerfile, Python and action
test-package updates. Its npm directory globs `/actions/*` and `/actions/*/*` match the action
package layout used by `make test`;
Renovate owns Lima, Goss, the documentation image and the root
[Node.js version](https://github.com/hoverkraft-tech/ci-github-iac/blob/2.0.2/.node-version).
It also maintains the Ansible fixture's `.python-version` and sanity image tag/digest
within the selected Ansible Core series. Review the image series when upgrading Core.

## Validation

Use the [repository Node.js version](https://github.com/hoverkraft-tech/ci-github-iac/blob/2.0.2/.node-version) for local and hosted tests.
Run `make test` with Node.js's built-in test runner for focused validation and
failure cases, `make lint` for the Hoverkraft containerized linter, and the hosted
action-test workflows for actual
VM behavior. PR CI verifies action outcomes across successful assertions, failed
assertions and failed startup, without a consumer Makefile. It repeats tests on
the same guest to verify independent reports, collects native Goss JUnit
after assertion failures, and verifies native byte preservation and the common
recording contract. The dedicated test workflows download result artifacts through
the shared action and check native content, checksums and private-data exclusion.
Verified negative fixture artifacts are deleted by the test harness before the
outer reporting job, so expected fixture failures do not become real CI findings.
Consumers always schedule infrastructure cleanup.
Hosted scenarios are the primary checks for public action behavior. Unit tests
call action modules directly where they add distinct coverage:
input boundaries, process ownership, failed rollback or deletion, corrupted
downloads, incomplete report transfers and report isolation after write failures.
Keep native-format preservation and private-data checks. Avoid repeating successful
or ordinary failed workflows with mocks, and assert outcomes instead of internal
calls unless ordering or deadlines are part of the contract. A unit suite is
justified by these additional cases, not by requiring one for every action.

Group JavaScript cases in named `describe()` blocks from `node:test`, with `it()`
for each case. Mark phases with `// Arrange`, `// Act` and `// Assert`. Prepare
fixtures and mocks before execution, then check results. For expected exceptions,
define the deferred call in Act and evaluate it with `assert.throws` or
`await assert.rejects` in Assert.
Repeat labeled phases when a case verifies a sequence such as failure and recovery.

Each action with unit tests owns a private `package.json`, lockfile and `tests/`
directory. Link its `.node-version` to the root file so the shared setup reads
the same version from every package. Development dependencies supply the same Toolkit helpers injected by
the pinned GitHub Script action; production scripts receive them from the caller.
For example, run `npm --prefix actions/vm/create ci` followed by
`npm --prefix actions/vm/create test` for creation tests. Use
`npm --prefix actions/vm/create run test:watch` while editing. Hosted unit jobs
detect the `node:test` preset from the package's `test` script. Keep the suite's
coverage patterns there. The preset supplies reporters and output paths.
Generated coverage files are gitignored. Run `make ci` locally to install locked
dependencies, audit each action lockfile, run the tests and lint the repository.
Use `make deps-audit` for the lockfile checks alone.

Keep reusable test helpers in `tests/helpers/` and synthetic inputs in
`tests/fixture/`. Keep single-use setup beside its tests; avoid adding test harnesses
that parse action YAML or emulate the GitHub Script runtime. The public actions require no npm installation
in consumer workflows.

`__checks.yml` runs the dedicated workflows and exposes all job results automatically:

`__test-action-retain-native-reports.yml` verifies the shared retention action
through its entrypoint and checks the actual retained native artifact.

| Workflow in `.github/workflows/`          | Action                  | Coverage                                                                            |
| ----------------------------------------- | ----------------------- | ----------------------------------------------------------------------------------- |
| `__test-action-ansible-test.yml`          | `ansible/test`          | Playbook and collection sanity success/failure, native reports                      |
| `__test-action-ansible-test-molecule.yml` | `ansible/test-molecule` | Local success/failure/timeout cleanup; VM deployment, idempotence and reboot        |
| `__test-action-vm-create.yml`             | `vm/create`             | Lima and QEMU startup, usable SSH outputs, startup rollback before fallback cleanup |
| `__test-action-vm-test.yml`               | `vm/test`               | Lima and QEMU Goss success, failure, empty suites, timeout and independent reports  |
| `__test-action-vm-destroy.yml`            | `vm/destroy`            | Lima and QEMU deletion, repeated deletion and unmanaged-data preservation           |

`__test-action-ansible-test.yml` exercises playbook tests and collection sanity success/failure
scenarios through maintained playbook execution and Ansible community testing actions.
The role-only sanity fixture uses a pinned upstream container and explicit Python
runtime; it contains no Python modules requiring a multi-version target matrix.
It verifies native report publication after failures. Adjacent JavaScript only
validates inputs and collects reports; upstream actions own test execution,
collection Python setup and containers. Playbook tests use a temporary virtual
environment and the built-in JUnit callback. Both Ansible playbook and Molecule
actions own controller setup through `actions/setup-python`; `python-version-file`
reuses the consumer's maintained pin. The hosted fixtures assert the interpreter
actually executing the native playbook. Collection sanity owns its own runtime. Consumers supply their Ansible Core pin,
Galaxy requirements and selected targets. Dependabot maintains upstream action
pins and the fixture's requirements file. Linting remains in the separate linter workflow.

The Terraform validation action checks tracked modules with backend initialization
disabled and never runs plan or apply. Its dedicated workflow covers successful
validation, formatting errors, invalid references and an empty module selection.
The documentation action's workflow checks generated inputs and outputs, preserved
prose and idempotence. Fixtures use no cloud providers or credentials.

## Releases and dependencies

Use Conventional Commits and a reviewed pull request. Publish semantic versions
only after CI and consumer validation pass: major for incompatible contracts,
minor for compatible features, patch for fixes. Consumers pin full commit SHAs;
do not move release tags.

`__prepare-release.yml` applies the shared Conventional Commit release labels on
pull requests.
`__release.yml` runs every Monday at 08:25 UTC and supports manual dispatch.
It runs the complete shared CI on the default branch, then plans and publishes a
release for that run's exact commit using `ci-github-publish`. Runs from other
branches or tags are skipped. No relevant changes means no publication; the manual
`force` input bypasses only that no-changes guard, not CI or existing-tag checks.

To release on demand, run `Internal - Release` from the Actions tab with `main`
selected, or use:

```sh
gh workflow run __release.yml --ref main
```

The release job authenticates with `CI_BOT_APP_CLIENT_ID` and
`CI_BOT_APP_PRIVATE_KEY`; `CHANGELOG_SUMMARY` supplies the JSON provider
configuration for release-summary generation.
These values can be provided through organization variables and secrets. The app needs repository
contents write and pull request read permissions for publication. Its token allows
the resulting tag push to trigger main CI.

Main CI runs on main and tag pushes and manual dispatch.
The release workflow owns the weekly checks.
After successful push or manual main CI, the shared `release-actions` workflow regenerates action
documentation and opens or updates its documentation PR, using squash merging.
Tag pushes and manual main CI runs refresh all action references. Internal `__`
workflows are excluded from generation. Documentation automation uses the same app,
with contents, pull request and workflow write permissions. After a successful
run on the default branch or a tag, the workflow sends the documentation
artifact to the public portal through `public-docs/sync-docs-dispatcher.yml`.

Renovate updates the Goss version and archive SHA-256 together using the
`github-release-attachments` datasource. Review the Ubuntu image URL and SHA-256
together against the official release index when refreshing the fixture; boot the new image before
merging. A dependency proposal is not evidence of compatibility.

Run `make docs` to refresh the marked sections of `README.md` and the action and
public workflow guides. CI Dokumentor reads the Overview from the repository's
About description. Renovate maintains the Docker image version in the Makefile.
Install Docker and authenticate the GitHub CLI with `gh auth login` first.
The container runs with your UID/GID and receives the token from `gh auth token`
through `GITHUB_TOKEN`. Quoted patterns discover `actions/**/action.{yml,yaml}`
and `.github/workflows/!(__*).{yml,yaml}` automatically, excluding internal workflows
whose filenames start with `__`. Change metadata and regenerate;
never hand-edit the generated reference. Keep usage guidance in the leading comments and input
descriptions of each `action.yml`, so the generated action readme is self-contained.

## Action runtime

Use the pinned `actions/github-script` runtime and pass its injected helpers into
adjacent modules: `core` for outputs and status, `exec` for subprocesses and `io` for
ordinary copies, directory creation and cleanup.
Await helper calls so failures reach the action before it publishes outputs.
Keep Node filesystem APIs for private temporary directories, permissions, ownership,
exclusive writes/copies and atomic report publication. `io.cp` with `force: false`
silently skips existing files; it cannot replace a copy that must fail on collision.
Ansible and Molecule use [Node directory entries](https://github.com/hoverkraft-tech/ci-github-iac/blob/2.0.2/docs/development/adr/0003-consolidated-native-ci-reports.md#ansible-and-molecule-report-discovery)
to select regular XML files directly inside the report directory.
VM report collection selects only the native `goss.xml` regular file.
VM commands use GNU `timeout` through `exec.exec`, with silent, bounded output
capture and literal stdin. The deadline also bounds child processes; output beyond
1 MiB is discarded and fails the command when it exits or times out.
Pass inputs through step environment variables. Keep short, straightforward scripts
inline in `action.yml`; retain adjacent modules for substantial code with complex
validation, execution or cleanup behavior. Avoid wrapper files and phase dispatchers
for simple step calls. This is a readability decision, not a fixed line-count rule.
Resolve external imports from `github.action_path`, never the consumer checkout.
Hosted workflows exercise inline action steps; unit tests call action modules
directly with Toolkit helpers. Each action owns its operation:

- `actions/vm/create/` validates configuration, allocates private runtime directories,
  starts guests and rolls back failed startup.
- `actions/vm/test/` owns guest commands and file transfer in `Guest.cjs`, executes
  Goss, collects native JUnit and publishes results.
- `actions/vm/_internal/VmReference.cjs` provides guest identity,
  ownership checks and presence detection. Testing uses that interface;
  `VirtualMachine.cjs` adds cleanup for creation rollback and explicit destruction.
  It contains no allocation or guest transport.
- `actions/vm/_internal/command.cjs` bounds subprocess execution; `Workspace.cjs`
  validates checkout paths.

Keep code shared only when multiple actions enforce the same safety contract:
runtime ownership and verified cleanup, bounded and redacted command execution,
or checkout-path containment. These rules stay consistent across their callers.
Action-specific behavior stays with its owner, and test transport must not inherit
cleanup. Startup rollback and explicit destruction use the same verified cleanup.
The internal modules are not a public API. Keep modules executable with Node.js 24;
no package installation or build is required.
Dependencies point from action code to shared helpers. Shared helpers do not import
action code; creation and destruction use the same teardown implementation.

Expose inputs and outputs for concrete consumer needs. Test actions publish reports
and communicate success through their step outcome; they expose no report outputs.
Only `vm/create` exports `vm`, `name` and `ssh-config` for subsequent operations.
Use `github.token` for comments and native Ansible configuration for inventory and
collection search paths. Integration tests must verify these effects without adding
public options solely for testing.

## Project artwork

The [project logo](/ci-github-iac/assets/github/logo.svg) and [social preview](https://github.com/hoverkraft-tech/ci-github-iac/blob/main/.github/social-preview.svg)
use [Hoverkraft's project template](https://github.com/hoverkraft-tech/branding/blob/c2090278bc389b170ac04dcc7685eabb87eca032/brand/identity/logos/logo-project.svg).
Preserve its square geometry, wave and colors. The white icon combines connected
infrastructure nodes with code brackets. The preview uses outlined Inter lettering
so rendering does not depend on installed fonts. Keep the
[1280 × 640 PNG export](https://github.com/hoverkraft-tech/ci-github-iac/blob/main/.github/social-preview.png) aligned with the SVG source.
The preview embeds the logo geometry to remain self-contained; it is excluded
from code duplication checks.

## Opinionated VM verification

`vm/test` owns Goss installation, checksum verification, rendering, guest execution
and native reporting. Renovate maintains the release and archive checksum together
in `actions/vm/test/goss.json`; review both against the upstream release.
Its hosted fixtures cover Lima success and QEMU success, failed assertions and
empty suites. Goss state checks should be read-only.

## Molecule scenario validation

`ansible/test-molecule` owns the pinned runtime, bounded execution and report
publication. Consumers own native inventory, playbook locations, resource lifecycle
and test sequence. The action supplies no base configuration or VM dependency.
`__test-action-ansible-test-molecule.yml` tests a local scenario with custom playbook names,
including native failure cleanup and bounded cleanup after timeout. The fixture
creates only synthetic temporary files on the runner.

Its QEMU job additionally exercises deployment, idempotence, reboot and native
failure reports against a VM created by the workflow. That scenario consumes SSH
outputs and owns its reboot policy; the workflow always destroys the VM.
Dependabot updates Molecule's requirements; validate both native and VM scenarios
before accepting an update.

## Native OpenTofu tests

`opentofu/test` composes the official setup Action with native `init -backend=false`
and `test`. Consumers own module/test files, variable environment and disposable
infrastructure. No formatting, provider setup, state bootstrap or arbitrary command
is part of this action. Its dedicated workflow tests success, failed assertions,
empty suites and initialization failure, including published artifacts.

OpenTofu currently has JSON test events but no JUnit output. The adjacent reporting
adapter validates complete results and emits only filenames, run names and fixed
outcome messages. It discards raw diagnostic/state content. Focused unit tests
protect incomplete reports, escaping and cleanup failure after passing assertions.
The upstream dflook test action was considered; its container does not expose the
native events or a host runtime for the consumer's following recovery scenario.
Reuse official setup and native execution, keeping only this reporting gap here.

Renovate maintains the fixture's `.opentofu-version` and the adapter's Node version;
Dependabot maintains the upstream setup Action. Generate its reference with `make docs`.

## CI reporting ownership

The VM, Ansible, Molecule and OpenTofu test actions register promised reports
before execution and finalize them through common `prepare-ci-reports`. Only
native outcomes are counted; execution and cleanup status stay on the producer.
No action posts its own CI comment or generic summary. Upstream Ansible sanity
keeps its own tool summary, while common owns the consolidated evidence view.

One outer `publish-ci-reports` job publishes all evidence. A separate required `CI complete`
job uses common `check-jobs`, requiring every producer and reporting to succeed.
Native test failures can be reported successfully while the gate remains red.
No report-plan output or coverage inventory is forwarded between callers.

The `actions/retain-native-reports` action owns `native-reports.cjs` and its
validation tests. It stages only regular
XML files into fresh recorder storage. It never retains environment directories,
VM state, secrets or raw command logs. Each action keeps resource cleanup in its
existing lifecycle, including after execution and reporting failures.

Shared VM command and workspace helpers are measured by `vm/create`; runtime
ownership and cleanup are measured by `vm/destroy`. The native report staging
helper is measured by its owning `retain-native-reports` action. Other suites still test shared behavior without
submitting overlapping primary coverage for those same files. Explicit exclusions
keep maintained code in action directories named `test` measurable on Node 24.
