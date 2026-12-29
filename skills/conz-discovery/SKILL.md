---
name: conz-discovery
description: Clarify software requirements, compare designs or visual mockups, and write a design spec for coordinated work. Also use to audit an existing requirements document.
---

# Conz Discovery

Establish what should be built, who needs it, and how they will know it works.

## Establish intent

- Read the request, the relevant repository instructions and behavior, and any supplied requirements or decisions. Start from what is already known.
- For meaningful trade-offs, read the principles and goals in the project index (`docs/conz-fde/README.md` by default) and any linked sources that apply. Identify the project outcome the subsystem should advance. Distinguish accepted requirements from preferences and proposals. If there is no index, use existing guidance, the request and available evidence.
- State the outcome, affected users or callers, current behavior, and constraints that could change the design. Attribute supplied requirements to their source and mark assumptions as assumptions.
- Ask a focused question when the answer would materially change scope, behavior, or a hard-to-reverse choice. When a reasonable default is reversible, state it and move forward within the requested scope.
- Turn the outcome into observable acceptance criteria. Cover the significant normal case and the failure, permission, compatibility, or boundary cases that matter for this change.

## Choose an approach

Check hard requirements first. Compare viable approaches against the same project outcome and relevant subsystem measures. Explain the deciding trade-off. Carry applicable rules and agreed targets into acceptance criteria with links to their sources. A contained change can use a short design in chat.

If the choice depends on an untested claim, design the smallest comparison that could change it. State the baseline, alternative, matched inputs, predicted effect, what would disprove it and when to stop. Run only authorized checks. Separate observations from predictions and record the result or remaining uncertainty with the recommendation.

## Save the design spec

1. Follow the user's requested output format. By default, save a Markdown spec for a new project or subsystem, coordinated changes across components or owners, or a design another session or engineer will need. Use the requested destination, then the project documentation convention if one exists. Otherwise save it at `docs/conz-fde/specs/YYYY-MM-DD-<topic>-design.md` relative to the project root. Reuse an existing spec for the same work when it already records the design.
2. Adapt the [design spec template](assets/spec-template.md). Start with a short summary of what the design covers and when to consult it. Describe the starting behavior and affected callers, scope, chosen approach, and any interfaces, state transitions, or failure behavior that matter for implementation. Link applicable decision records when they exist. Write acceptance criteria as observable outcomes with stable IDs so the plan can refer to them. For a large spec, keep the overall scope and a short summary of each linked sub-design in the main document.
3. Read the saved spec before handing it off. Check for contradictory behavior, undefined defaults, missing acceptance criteria, and decisions that would change what gets built. Mark unresolved choices and what they block. Update the spec when those decisions are resolved.
4. Link the saved spec when delivering it. For discovery-only work, deliver the design or audit. In a multi-stage change, give the spec to [Conz Plan](../conz-plan/SKILL.md) once the design is settled.

## Show a visual decision

Offer the [visual companion](references/visual-companion.md) when a decision is easier to make by seeing a layout, interaction flow, diagram, or side-by-side comparison. Open the reference when the user asks to see options or agrees to the companion. Use static visual feedback in chat when the user's browser cannot reach the local session.

## Audit a requirements document

1. Map the actors, permissions, workflows, states, and contractual terms the document actually defines.
2. Look for conflicts, missing transitions, ambiguous defaults, permissions, boundary behavior, and undefined acceptance outcomes.
3. For each substantive finding, cite the source section or exact location, describe the consequence, and give a proposed resolution or one answerable question. Flag decisions that block implementation separately from assumptions the user can safely revise.

Deliver the intended outcome, acceptance criteria, and the decisions or open questions that affect the next stage.
