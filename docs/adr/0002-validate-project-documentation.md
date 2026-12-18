# ADR 0002 - Validate project documentation before merging

- **Status** Proposed
- **Date** 2026-12-18
- **Deciders** Repository maintainers

## Context

[PR #1596](https://github.com/hoverkraft-tech/public-docs/pull/1596) merged before
its [build failed](https://github.com/hoverkraft-tech/public-docs/actions/runs/50258213838/job/155010113859).
The synced Markdown contained a GitHub Actions expression and JSON. Docusaurus
treated the braces as JavaScript. The same content then blocked builds on `main`.

## Decision

Use [Docusaurus format detection](https://docusaurus.io/docs/markdown-features#mdx-vs-commonmark)
to parse `.md` as CommonMark and `.mdx` as MDX. Keep broken links fatal.

The [receiver](../../.github/workflows/sync-docs-receiver.yml) prepares the
project files, regenerates the project index and homepage, and builds the portal
with read-only permissions. It saves the generated changes as a binary Git patch
before the build so that code executed while rendering MDX cannot change the
files sent for publication.

Only a successful validation with changes starts a fresh job. It retrieves the
patch by artifact ID, checks the base revision and applies the patch before
requesting the bot's write token. It requests a normal merge without bypassing
branch protection.

The [dispatcher](../../.github/workflows/sync-docs-dispatcher.yml) uses
[`workflow_dispatch`](https://docs.github.com/en/rest/actions/workflows#create-a-workflow-dispatch-event)
to obtain the receiver run ID. It waits for that exact run and reports its
result to the source project. The receiver still accepts `repository_dispatch`
from projects pinned to earlier releases. Those requests return no run ID.

## Rationale

The [merge action](https://github.com/hoverkraft-tech/ci-github-common/blob/f165c0ca3e88604611481e1408ace1e0e3a5ee47/actions/create-and-merge-pull-request/action.yml)
attempts to merge immediately. Waiting for the regular pull request build would
require an enforced check on the branch. Building the entire portal in the
receiver also catches broken links between projects and rendering errors that
checking individual Markdown files would miss.

## Consequences

- Invalid updates leave the last published version available. The source job
  links to the receiver logs and fails if validation or merging fails.
- Waiting occupies a runner for up to 15 minutes. Timing out does not stop the
  receiver. Deployment on the subsequent push to `main` remains independent.
- Each sync costs an extra build. A failure elsewhere in the portal can block it.
- If the default branch changes before the publishing job checks it out, rerun
  all jobs to validate against the new revision. The check cannot prevent another
  merge after that checkout.
- Docusaurus marks CommonMark support as experimental. Check literal expressions,
  tables and the MDX project cards after parser upgrades.

## Rejected alternatives

Escaping specific brace patterns in a preprocessor requires guessing which text
is code. It already missed expressions in prose and tables. Disabling link
checks would let broken navigation reach readers.
