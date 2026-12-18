# Sync project documentation

## Set up the source project

The portal accepts artifacts from public repositories in `hoverkraft-tech`.

1. Install the GitHub App on `hoverkraft-tech/public-docs` with **Actions**
   read and write access. In the source repository, store its client ID as
   a variable and its private key as an Actions secret.
2. Upload the project's Markdown and referenced assets as a GitHub Actions
   artifact. Expose the upload step's `artifact-id` as a job output.
3. Call the [dispatcher](../../.github/workflows/sync-docs-dispatcher.md) as a
   job in the same workflow run. Pin it to a release commit, declare the upload
   job in `needs` and pass the artifact ID, client ID and private key.

The dispatcher waits for the portal to validate the update and merge any changes.
[Site deployment](https://github.com/hoverkraft-tech/public-docs/actions/workflows/main-ci.yml)
runs separately after the merge.

## Diagnose a failed sync

Open the receiver link in the source job summary. It points to the exact run
for this artifact, even when several projects sync at once.

- **No link** - Check the dispatcher logs for token creation or dispatch errors.
  Verify that the App installation has Actions write access on the portal.
- **Artifact unavailable** - Check that the ID belongs to the calling run and
  the artifact has not expired.
- **Build failure** - Find the failing page in the receiver log. Fix the source
  files and run the project's workflow again.
- **Portal changed during validation** - Rerun all receiver jobs to validate
  against the latest revision.
- **Timeout** - After 15 minutes the source job stops waiting. Check whether
  the receiver is still running or has already merged the update before retrying.
