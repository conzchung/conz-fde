---
name: conz-verify
description: Derive acceptance cases from requirements or verify a software flow end to end with expected and observed results.
---

# Conz Verify

Match each claim about behavior to evidence from the version and environment being checked.

## Derive acceptance cases

- Identify the actor or caller, input or action, expected result, and relevant side effects. Include the main flow and meaningful permission, state, failure, retry, compatibility, or boundary cases.
- For independent derivation, use only the requirements and constraints needed to understand the expected behavior. Have a fresh context derive and record the cases before seeing the design or implementation. Use it only when available and authorized. If the authoring context already knows the design, label its derivation a self-check.
- Compare the finished cases with the design and implementation. Surface disagreements about requirements explicitly, and distinguish missing implementation from gaps in the spec.

## Verify actual behavior

1. Identify the working copy, build or deployment, and test environment that the claim concerns. Trace the normal entry point and relevant boundaries, such as a browser action, API call, state update, and response.
2. Choose the smallest set of checks that can demonstrate the behavior across those boundaries. Use suitable data and record both expected and observed outcomes. For an end-to-end claim, exercise the complete path. A narrower check supports a narrower claim.
3. Run or obtain current evidence and inspect its actual results before reporting success. Older results are useful context. If a change or environment difference can affect them, rerun the relevant check. Record blocked, skipped, and failed checks with the reason and consequence.

Return concise evidence for each material claim and identify the paths or environments that still need verification.
