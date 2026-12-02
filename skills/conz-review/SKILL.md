---
name: conz-review
description: Challenge a consequential technical decision or review a code diff for actionable regressions and security, performance, or maintainability defects.
---

# Conz Review

Review the requested target and return evidence-backed findings. A review request authorizes inspection. Make fixes only when the user also asks for changes.

## Decision review

1. Identify the decision, its consequences, and the guarantee it needs to satisfy. Prepare a small bundle containing the artifact or relevant excerpt, the contract, and the constraints. Omit the author's favored conclusion and reasoning from the reviewer's brief.
2. If a fresh reviewer is available and its use is authorized, give it only the bundle and ask for concrete counterexamples, missing evidence, and conditions under which the design fails. A separate context that has already seen the reasoning is a self-check for this purpose.
3. Reconcile the findings against the actual requirements and code. Describe verified issues, material uncertainties, and what evidence could resolve them. If you work from the original context, label the result a self-check.

## Diff review

1. Confirm the requested comparison. Include staged, unstaged, and relevant untracked changes for a working-tree review. For a branch review, use the merge base of the intended comparison branch unless the user specifies a different comparison. Inspect the right revision for a commit review.
2. Inspect the full relevant diff, its requirements, callers, and tests. Check both the promised behavior and regressions introduced by the implementation. Focus findings on concrete correctness, security, performance, or maintainability problems with an actionable fix.
3. For coordinated changes, read the agreed spec, implementation plan, and verification record when available. Trace each material acceptance criterion through the plan, the behavior at the reviewed revision, and the check that demonstrates it. Check whether material plan departures are recorded and agreed. Use the available requirements and evidence when an artifact is missing, and flag the gap if it affects the review.
4. Match passing checks to the cases they exercise and the revision they ran against. When a criterion may be missing, inspect the normal entry point and exercise a focused case when practical. Report confirmed missing behavior, material scope departures, and gaps in verification with evidence for each.
5. For each finding, give its severity, file and line, triggering scenario, and the observed or inferable effect. Mark an untested inference as such. If no actionable defect is found, say so and record any material verification gaps.
