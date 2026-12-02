---
name: conz-plan
description: Turn an agreed software design into an ordered implementation plan with dependencies, file paths, and verification steps. Save a Markdown plan for coordinated work.
---

# Conz Plan

Turn established requirements into an executable path. Follow the user's requested output format. By default, save a Markdown plan for a new project or subsystem, work that coordinates multiple contracts, components, owners, or rollout steps, or work someone will resume from the plan. A short plan in chat is enough for contained work. Use the requested destination, then the project documentation convention if one exists. Otherwise save the file at `docs/conz-fde/plans/YYYY-MM-DD-<topic>-implementation.md` relative to the project root. Reuse the spec's date and topic when it follows the Conz FDE naming convention.

1. Read the agreed design, applicable repository instructions, normal entry points, existing tests, and relevant callers. Identify the actual files or interfaces that need to change. Mark any paths you propose creating.
2. Carry material constraints into the plan, including public contracts, compatibility, data and rollout requirements, and required environments. Resolve a missing decision if it would change what gets built.
3. Adapt the [implementation plan template](assets/plan-template.md) for a saved plan. Start with a short summary of the work it covers. Link the spec and applicable decision records when they exist. Record the agreed requirements if there is no spec file. Order tasks by their dependencies and use a checkbox for each task. Identify the behavior or interface each task needs and the result later tasks can rely on. For a large plan, split it into linked, independently verifiable phases and keep the order and dependencies in the parent.
4. For each task, name the repository paths to change, the behavior to implement, and the acceptance criteria it covers. Give a verification command or manual check with the expected result. Include a failing-before check where it would establish that a regression check detects the defect.
5. Before handing off the plan, trace each acceptance criterion to a task and check that the paths, commands, and dependencies are usable. Cover caller compatibility, previously created data, retries, partial failure, environment differences, and rollout order where they apply. Resolve gaps in the owning task and record unresolved decisions with what they block.

Link the saved plan when delivering it. For planning-only work, deliver the plan. For a plan within authorized implementation, finish the plan before editing product code and pass it to [Conz Execute](../conz-execute/SKILL.md). Honor any requested review gate and resolve decisions that materially change the outcome before starting affected tasks.
