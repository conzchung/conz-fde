---
name: conz-execute
description: Execute or resume an approved software implementation plan, track task evidence and deviations, and coordinate independent tasks when appropriate.
---

# Conz Execute

Carry an agreed plan through verified results. Use the plan and its referenced design to identify scope, dependencies, checks, and the next unfinished task.

1. **Establish state.** Read the plan, repository instructions, current working tree, and available evidence of earlier steps. Use the user's selected execution approach. If none was specified, proceed inline and preserve existing edits. Recheck earlier results where the checkout or environment has drifted.
2. **Execute in dependency order.** For each task, inspect the current entry points, make the scoped change, and run the task's meaningful checks. Record results in the existing plan or tracking location when requested or already used for that work. Mark a task complete only when its deliverable and its evidence match. Record material departures and why they were needed. Continue through routine decisions within the approved scope.
3. **Coordinate parallel work when available and authorized.** Use it for tasks that can proceed without depending on each other's outputs or editing shared state. Give each worker the relevant requirements, scope, current base, and verification criteria. Isolate concurrent writers and define their integration order. Verify returned diffs and test results yourself before integrating. Work inline when dependencies, overlapping edits, or tool availability make that the simpler path.
4. **Reconcile and finish.** If a task fails, diagnose and retry when feasible. Proceed with useful independent tasks while identifying which ones depend on the failure. Escalate choices that materially change scope or require authorization. After integration, verify the result against the plan and requirements in the current checkout. Use fresh review when requested or warranted and authorized, and report its actual scope.

Report completed work, verification, material deviations, and any remaining task with its specific blocker.
