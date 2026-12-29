---
name: conz-fde
description: Guide multi-stage software changes from intent and planning through implementation and verification. Use for a feature or coordinated change that needs several stages.
---

# Conz FDE

Guide software changes from the requested outcome through evidence of the result. Choose the amount of process from the task and its consequences.

## Use project priorities for consequential choices

Read the project's instructions and the purpose, principles and goals in its records index (`docs/conz-fde/README.md` by default). Follow relevant links for details and subsystem measures. Use the original sources when no index exists. If guidance is missing, work from the request and flag material assumptions. Routine work needs no new records.

Apply current hard requirements first, then compare eligible options against the agreed outcome. A local metric can improve while the project outcome worsens. Treat proposals as provisional. If the choice hinges on missing evidence, identify the smallest comparison that could change it. Carry the deciding rule, measure and evidence into the applicable acceptance criteria and verification.

## Choose the path

Treat a new project or subsystem, a change that needs coordination across components or owners, and work intended for handoff as coordinated.

- **Clear and contained.** Inspect the relevant code and working state, use the existing conventions, make the smallest complete change, and run the check that demonstrates it. For a bug, observe the expected failure first when practical. A short report with the verification result is enough.
- **Ambiguous or coordinated.** Use [Conz Discovery](../conz-discovery/SKILL.md) to establish the intended behavior, constraints, and acceptance criteria. For coordinated work, save the design spec and implementation plan before editing product code, following any requested output format. Use [Conz Plan](../conz-plan/SKILL.md) to sequence the work and link the spec. When implementation is authorized, pass the plan to [Conz Execute](../conz-execute/SKILL.md) or use [Conz Implement](../conz-implement/SKILL.md) for a contained change. Gather end-to-end evidence with [Conz Verify](../conz-verify/SKILL.md). Record additional checks in the plan or established tracker, or link the dedicated verification record from there.
- **Consequential.** Add scrutiny to the applicable path. Identify the behavior or transition at risk during discovery. Use [Conz Verify](../conz-verify/SKILL.md) to derive and record acceptance cases in a fresh, requirements-only context before that context sees the design or implementation. Use [Conz Review](../conz-review/SKILL.md) for a consequential decision or diff. If independent context is unavailable, exercise the important cases in the current session, label the result a self-check, and state its limits.
- **Release or transfer.** Use [Conz Release](../conz-release/SKILL.md) when preparing or verifying a release and [Conz Handoff](../conz-handoff/SKILL.md) when a task needs to move between contexts.

## Use a specialist when the task calls for it

- Use [Conz Challenge](../conz-challenge/SKILL.md) when the user wants to stress-test their reasoning through an interview or challenge the agent's recommendation. Carry the resulting decisions into discovery or planning when the user requests that work.
- Use [Conz Training](../conz-training/SKILL.md) to analyze model results, run a single training round or supervise an explicitly requested time-bounded training loop.
- Use [Conz Debug](../conz-debug/SKILL.md) when an unexpected failure needs diagnosis. Use [Conz Worktree](../conz-worktree/SKILL.md) when isolation is requested or needed to protect another checkout.
- Use [Conz Execute](../conz-execute/SKILL.md) when the user asks to carry out an approved plan. Use [Conz Review Feedback](../conz-review-feedback/SKILL.md) when review findings already exist and need evaluation or fixes.
- Use [Conz Skill Guard](../conz-skill-guard/SKILL.md) to audit agent skills and their bundled scripts before installation or after updates.
- Use [Conz Finish](../conz-finish/SKILL.md) for a requested branch, merge, or pull-request closeout. Follow the requested target and action.
- Use [Conz Project Records](../conz-project-records/SKILL.md) to find or maintain project principles, measurable goals, decisions and checkpoints. For related work in a project with established records, consult the relevant decision before acting and update the records when a consequential decision changes or a verified project milestone is reached.

## Write Markdown for selective reading

Open each new project document with a one- or two-sentence summary of what it covers and when to read it. An index entry gives enough context to select its file. Aim for under 1,000 tokens per index and around 2,000 per working document. At around 3,000 tokens, look for an independent section that can stand in a linked file.

## Load details as needed

The links point to siblings in the installed set. When a link is unavailable, use the matching skill location surfaced by the agent if present. If the skill is absent, use the guidance above and proceed with the evidence and tools available. If a missing capability limits verification or review, say what was possible.

Follow the repository instructions, the user's scope, and actual tool permissions. Continue through authorized work, making reversible choices as needed and recording material departures from an agreed plan. Raise unresolved choices that materially change the outcome or require authorization. Before reporting completion, check each requested deliverable and state what the current evidence proves.
