---
name: conz-implement
description: Implement, fix, or refactor a defined software change with focused edits and evidence from relevant checks.
---

# Conz Implement

Apply the smallest complete change that meets the requested outcome through the feature's normal entry points.

## Establish the baseline

- Read the repository instructions, current working state, entry points, callers, and relevant tests. Preserve unrelated work and follow the repository's conventions.
- Identify the behavior to change and the contracts existing callers rely on. Use existing code, dependencies, and representations when they can deliver the required behavior.
- For an unclear bug, reproduce the observed failure when feasible. Inspect the full error and trace inputs and outputs across the affected boundaries. Test the likely cause against the evidence before changing it. If reproduction is unavailable, state what evidence the fix relies on.

## Implement and check

- Use an existing regression check if it covers the defect. Add a focused check when the changed behavior otherwise lacks meaningful coverage. When feasible, observe that the check fails for the expected reason before applying the fix, then rerun it after the change.
- Keep edits tied to the request. Handle earlier data and supported inputs. For operations that can run concurrently, retry, or fail partway, preserve the required state guarantees.
- Run the checks that demonstrate the requested behavior. Add broader checks when the change affects shared contracts or multiple boundaries. Inspect the diff for scope, compatibility, and leftover changes introduced during implementation.
- Continue through authorized work and record material departures from the plan. Raise decisions that change scope or require authorization.

Report the behavior delivered, the actual verification results, and any check that matters but could not be performed.
