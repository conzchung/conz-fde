---
name: conz-release
description: Audit release readiness, prepare a rollout and rollback, or verify an authorized software deployment against the target environment.
---

# Conz Release

Identify the target, requested operation, candidate revision, and deployed baseline. Use the repository's real workflows, deployment configuration, and runbooks to determine what the release changes.

## Prepare or audit

- Save a Markdown record for a coordinated release with dependencies, staged rollout, a rollback plan, or work another person or session will carry out. Also save it when the user requests a file. Follow the user's requested format and location, then any project convention. Otherwise save it at `docs/conz-fde/releases/YYYY-MM-DD-<topic>.md`. Adapt the [release template](assets/release-template.md) and reuse an existing record for the same release.
- Open with a one- or two-sentence summary of the target and when to use the record. Aim for around 2,000 tokens. At around 3,000, check whether a distinct rollout phase or environment should have its own linked file. Keep rollout order, stop conditions, and the observed outcome in the main record, with a short description beside each link.
- Check the relevant diff and environment for configuration names, version compatibility, feature flags, external dependencies, migrations, jobs that run outside the deploy, and observability needed to confirm success. Refer to secret identifiers without copying secret values.
- Order preparation, release, and verification steps. Identify actions that must happen before or after the code rollout and the effects of mixed versions during deployment.
- Define how to identify the live revision, the smoke checks that demonstrate the key user flows, and the signals that should stop or reverse the rollout. Describe rollback separately for code, configuration, and data when their recovery paths differ. Include runnable commands with expected results when useful and link to the existing deployment workflows or scripts. Call out steps that are expensive or irreversible.
- Report what is ready, what remains to be checked, and the release prerequisites. A preparation, readiness, or dry-run request calls for a plan and read-only evidence. Carry out releases and other external mutations only within the user's authorization.

## Execute or verify a release

Find the existing record for the target release. If this release meets the save criteria above, create the record when one does not exist. Save the planned steps before an authorized rollout.

When deployment is requested and authorized, verify the candidate and target, then use the repository's documented mechanism. Monitor to the requested completion condition. Check the live revision, relevant health signals, and representative behavior in the target environment. If a step fails, report the state reached, what has already changed, and the applicable recovery action. Apply recovery only within the authorized scope.

When using a release record, add the observed state, revision, environment, smoke-check results, evidence links, and any recovery action to that file. Distinguish what was verified live from what the plan predicts. A successful build or accepted deploy command is evidence about that step only. Link the saved record when delivering it.
