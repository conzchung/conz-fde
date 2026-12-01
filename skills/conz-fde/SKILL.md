---
name: conz-fde
description: Guide multi-stage software changes from intent and planning through implementation and verification. Use for a feature or coordinated change that needs several stages.
---

# Conz FDE

Guide software changes from the requested outcome through evidence of the result. Choose the amount of process from the task and its consequences.

## Choose the path

- **Clear and contained.** Inspect the relevant code and working state, use the existing conventions, make the smallest complete change, and run the check that demonstrates it. For a bug, observe the expected failure first when practical. A short report with the verification result is enough.
- **Ambiguous or coordinated.** Establish the intended behavior, constraints, and acceptance criteria using [Conz Discovery](../conz-discovery/SKILL.md). Use [Conz Plan](../conz-plan/SKILL.md) when dependencies or multiple changes need sequencing. Implement through ordinary entry points using [Conz Implement](../conz-implement/SKILL.md), then gather current evidence with [Conz Verify](../conz-verify/SKILL.md).
- **Consequential.** Add scrutiny to the applicable path. Identify the behavior or transition at risk during discovery. Use [Conz Verify](../conz-verify/SKILL.md) to derive and record acceptance cases in a fresh, requirements-only context before that context sees the design or implementation. Use [Conz Review](../conz-review/SKILL.md) for a consequential decision or diff. If independent context is unavailable, exercise the important cases in the current session, label the result a self-check, and state its limits.
- **Release or transfer.** Use [Conz Release](../conz-release/SKILL.md) when preparing or verifying a release and [Conz Handoff](../conz-handoff/SKILL.md) when a task needs to move between contexts.

## Use a specialist when the task calls for it

- Use [Conz Debug](../conz-debug/SKILL.md) when an unexpected failure needs diagnosis. Use [Conz Worktree](../conz-worktree/SKILL.md) when isolation is requested or needed to protect another checkout.
- Use [Conz Execute](../conz-execute/SKILL.md) when the user asks to carry out an approved plan. Use [Conz Review Feedback](../conz-review-feedback/SKILL.md) when review findings already exist and need evaluation or fixes.
- Use [Conz Finish](../conz-finish/SKILL.md) for a requested branch, merge, or pull-request closeout. Follow the requested target and action.

## Load details as needed

The links point to siblings in the installed set. When a link is unavailable, use the matching skill location surfaced by the agent if present. If the skill is absent, use the guidance above and proceed with the evidence and tools available. If a missing capability limits verification or review, say what was possible.

Follow the repository instructions, the user's scope, and actual tool permissions. Continue through authorized work, making reversible choices as needed and recording material departures from an agreed plan. Raise unresolved choices that materially change the outcome or require authorization. Before reporting completion, check each requested deliverable and state what the current evidence proves.
