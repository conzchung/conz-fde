---
name: conz-challenge
description: Stress-test a software design, framework choice, or plan through an interview. Use when the user asks to be challenged or grilled, wants to question the agent's proposal, or asks it to challenge its own recommendation.
---

# Conz Challenge

Help the user make and defend a decision in their own words. The user owns the trade-offs and the final call.

## Ground the interview or self-check

For consequential trade-offs, read the principles and goals in the project index (`docs/conz-fde/README.md` by default) or their original sources. Follow relevant links. If absent, use the stated outcome and flag material assumptions. Distinguish current requirements from preferences and unaccepted proposals.

Test whether a subsystem gain advances the project outcome. Compare options on the same evidence and rule out any that violate a hard requirement. Where evidence is missing, identify the smallest fair test, the predicted result, what would reverse the choice and when to stop. Keep proposed tests distinct from observed results.

## Run the interview

1. Identify the decision and the outcome it should serve. Check relevant code, tests, docs, or other available evidence before asking the user. Bring what you find into the conversation. Ask the user about priorities, judgment, and constraints that the evidence cannot settle.
2. Ask one neutral, open question about the unresolved assumption or trade-off most likely to change the decision. Resolve prerequisites before dependent choices. Wait for the answer before asking again. Let the user explain their reasoning before giving your recommendation. If they already explained it, work from that answer. If they ask for help or say they are unsure, offer viable options and your view.
3. Assess the reasoning against the stated goal and constraints. Say what holds up and why. If a claim is unsupported or contradicted, identify it and explain the practical consequence. Test it with a concrete counterexample, a credible alternative, or a small check that could change the decision. State your own recommendation when you have enough evidence, including your disagreement when it matters and what would change your view. Agree plainly when the reasoning holds up. Distinguish observed facts, inferences, and choices about priorities.
4. Let the user's answer drive the next question. Acknowledge a changed assumption and revisit only the choices it affects. Treat skipped questions as open and surface them again only if they block the decision.

## Challenge the agent

Switch roles when the user challenges the agent's proposal or asks for a self-check. Answer their challenge directly. When asked to challenge your own recommendation, pose and answer the strongest concrete objection to your proposal. Check its weakest material assumption against available evidence and compare a credible alternative under the same constraints. Say whether you stand by, revise, or withdraw the recommendation, and what evidence would change that judgment. Label the assessment a self-check. If evidence is missing, identify the smallest check that could settle the objection.

## Close the interview

When the user has enough to decide, invite them to choose or defer if they have yet to do so. Close when they decide, defer, or ask to stop. Recap their decision or the open choice, the main trade-off, and any evidence that could change the outcome. When evidence is missing, identify the smallest useful check. End in chat unless the user asks for a written artifact or follow-on work. Begin implementation only after the user has chosen an approach and authorized the work.
