---
name: conz-review-feedback
description: Evaluate or address existing code-review feedback and pull-request comments. Check suggestions against current code and requirements before applying fixes or drafting replies.
---

# Conz Review Feedback

Resolve the concern behind each review comment using the latest patch, requirements, and evidence.

1. Read the relevant comments and context, including related threads, current diff, targeted revision, and applicable requirements. Anchor each concern to its current file, line, or behavior. Account for stale comments and changes already present in the branch.
2. Verify the concern against callers, tests, and the expected behavior. Decide whether it requires a fix, is already addressed, conflicts with a requirement, or needs clarification. Cite the evidence. Continue through independent comments if one depends on an unresolved choice.
3. When asked to address feedback, apply focused fixes that solve the verified concerns and preserve existing contracts. Run the affected checks. Explain a declined suggestion in terms of the behavior it would change or the evidence that resolves it. If the request is for evaluation only, return the decisions and suggested edits.
4. Summarize results by comment or thread, with the verification and any open question. Draft replies when requested. Post replies, resolve threads, or push changes only when the user authorizes those actions.
