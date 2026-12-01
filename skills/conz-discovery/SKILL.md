---
name: conz-discovery
description: Clarify software requirements, compare technical designs or visual mockups, or audit a requirements document before planning implementation.
---

# Conz Discovery

Establish what should be built, who needs it, and how they will know it works.

## Establish intent

- Read the request, the relevant repository instructions and behavior, and any supplied requirements or decisions. Start from what is already known.
- State the outcome, affected users or callers, current behavior, and constraints that could change the design. Attribute supplied requirements to their source and mark assumptions as assumptions.
- Ask a focused question when the answer would materially change scope, behavior, or a hard-to-reverse choice. When a reasonable default is reversible, state it and move forward within the requested scope.
- Turn the outcome into observable acceptance criteria. Cover the significant normal case and the failure, permission, compatibility, or boundary cases that matter for this change.

## Choose an approach

Compare viable approaches when they lead to meaningful trade-offs. Explain your recommendation in terms of the existing system and the user's success criteria. A contained change can use a short design in chat. For a coordinated change, capture interfaces, data and state transitions, failure behavior, and unresolved decisions in the agreed design artifact. If feasibility is uncertain, propose a small experiment with a question and a stopping condition.

For a discovery-only request, deliver the design or audit. For discovery as part of an implementation request, carry the agreed decisions forward and resolve issues that materially change the requested outcome before building on them.

## Show a visual decision

Offer the [visual companion](references/visual-companion.md) when a decision is easier to make by seeing a layout, interaction flow, diagram, or side-by-side comparison. Open the reference when the user asks to see options or agrees to the companion. Use static visual feedback in chat when the user's browser cannot reach the local session.

## Audit a requirements document

1. Map the actors, permissions, workflows, states, and contractual terms the document actually defines.
2. Look for conflicts, missing transitions, ambiguous defaults, permissions, boundary behavior, and undefined acceptance outcomes.
3. For each substantive finding, cite the source section or exact location, describe the consequence, and give a proposed resolution or one answerable question. Flag decisions that block implementation separately from assumptions the user can safely revise.

Deliver the intended outcome, acceptance criteria, and the decisions or open questions that affect the next stage.
