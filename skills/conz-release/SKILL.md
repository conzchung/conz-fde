---
name: conz-release
description: Audit release readiness, prepare a rollout and rollback, or verify an authorized software deployment against the target environment.
---

# Conz Release

Identify the target, requested operation, candidate revision, and deployed baseline. Use the repository's real workflows, deployment configuration, and runbooks to determine what the release changes.

## Prepare or audit

- Check the relevant diff and environment for configuration names, version compatibility, feature flags, external dependencies, migrations, jobs that run outside the deploy, and observability needed to confirm success. Refer to secret identifiers without copying secret values.
- Order preparation, release, and verification steps. Identify actions that must happen before or after the code rollout and the effects of mixed versions during deployment.
- Define how to identify the live revision, the smoke checks that demonstrate the key user flows, and the signals that should stop or reverse the rollout. Describe rollback separately for code, configuration, and data when their recovery paths differ. Call out steps that are expensive or irreversible.
- Report what is ready, what remains to be checked, and the release prerequisites. A preparation, readiness, or dry-run request calls for a plan and read-only evidence. Carry out releases and other external mutations only within the user's authorization.

## Execute or verify a release

When deployment is requested and authorized, verify the candidate and target, then use the repository's documented mechanism. Monitor to the requested completion condition. Check the live revision, relevant health signals, and representative behavior in the target environment. If a step fails, report the state reached, what has already changed, and the applicable recovery action. Apply recovery only within the authorized scope.

Distinguish what was verified live from what the plan predicts. A successful build or accepted deploy command is evidence about that step only.
