---
name: conz-plan
description: Turn an agreed software design into an ordered implementation plan with explicit dependencies, files, and verification steps.
---

# Conz Plan

Turn established requirements into an executable path. Use a short plan for contained work and a written plan when multiple contracts, components, owners, or rollout steps need coordination.

1. Read the agreed design, applicable repository instructions, normal entry points, existing tests, and relevant callers. Identify the actual files or interfaces that need to change. Mark any paths you propose creating.
2. Carry material constraints into the plan, including public contracts, compatibility, data and rollout requirements, and required environments. Resolve a missing decision if it would change what gets built.
3. Order tasks by their dependencies. Each task should deliver a coherent result with an observable check. Show which earlier interface or behavior it depends on, what it produces, and how a later task can use it.
4. For each task, give the edit locations, behavior to implement, relevant scenarios, and a concrete verification command or manual check with its expected result. Include a failing-before check where it would establish that a regression check detects the defect.
5. Check the plan against the acceptance criteria. Look for gaps in caller compatibility, previously created data, retries, partial failure, environment differences, and rollout order where they apply. Add the missing check to the task that owns the behavior.

For a planning-only request, return or save the plan at the requested destination. For a plan within authorized implementation, proceed through the agreed work, tracking material deviations and raising decisions that change scope or require separate authorization.
