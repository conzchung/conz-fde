---
name: conz-execute
description: Execute or resume an approved software implementation plan, track task evidence and deviations, and coordinate independent tasks when appropriate.
---

# Conz Execute

Carry an agreed plan through verified results. Use the plan and its referenced design to identify scope, dependencies, checks, and the next unfinished task.

1. **Establish state.** Read the plan and any linked spec, read the repository instructions, and inspect the current working tree. For a split plan, use the parent to locate the next applicable phase and open that phase's tasks. Match completed tasks to current code and recorded checks. Recheck any result affected by checkout or environment drift. Use the user's selected execution approach. If none was specified, proceed inline and preserve existing edits.
2. **Execute in dependency order.** Start at the first unfinished task with satisfied dependencies. Inspect the current entry points, make the scoped change, and run the task's meaningful checks. In the saved plan or established tracker, record the command or manual scenario and observed result, then mark the task complete when it meets its acceptance criteria. Leave blocked tasks open and record what they need. Record material departures and why they were needed. Continue through routine decisions within the approved scope.
3. **Coordinate parallel work when available and authorized.** Use it for tasks that can proceed without depending on each other's outputs or editing shared state. Give each worker the relevant requirements, scope, current base, and verification criteria. Isolate concurrent writers and define their integration order. Verify returned diffs and test results yourself before integrating. Work inline when dependencies, overlapping edits, or tool availability make that the simpler path.
4. **Reconcile and finish.** If a task fails, diagnose and retry when feasible. Proceed with useful independent tasks while identifying which ones depend on the failure. Escalate choices that materially change scope or require authorization. After integration, verify the result against the plan and requirements in the current checkout. Record any additional end-to-end checks with the environment and observed results in the plan or established tracker. Use fresh review when requested or warranted and authorized, and report its actual scope.

Report completed work, verification, material deviations, and any remaining task with its specific blocker.
