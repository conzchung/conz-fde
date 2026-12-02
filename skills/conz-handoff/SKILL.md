---
name: conz-handoff
description: Save or resume a development handoff with decisions, verified state, open work, and a Git drift check.
---

# Conz Handoff

Write enough for another session, machine, or agent to continue with the evidence available to the current one.

## Write a handoff

- Save a Markdown handoff when transferring work to another session, agent, or person. Follow the user's requested output format and location, then any project convention. Otherwise save it at `docs/conz-fde/handoffs/YYYY-MM-DD-<topic>.md`. Update the existing handoff when refreshing the same transfer.
- Adapt the [handoff template](assets/handoff-template.md). Start with a one- or two-sentence summary of what it covers and where to resume.
- Aim for around 2,000 tokens. At around 3,000, check whether a distinct workstream or evidence section should become a linked file. Keep the checkout state and next action in the main handoff, with a short description beside each link.
- Record the goal and scope, accepted decisions, important constraints, and the next action that advances the task. Cite files and artifacts the next session can open. Include open questions and running work that can affect the next step.
- Record the repository or project identifier, checkout location for the current machine, branch, commit, and relevant working-tree state. In Git, use `git rev-parse HEAD` when a commit exists and `git status --short --untracked-files=all` for staged, unstaged, and untracked paths.
- For an uncommitted regular file that prior verification or the next step depends on, record its repository-relative path and a content fingerprint, for example `git hash-object --no-filters -- path/to/file`. Record deleted files as absent. If the handoff depends on staged content, also capture its index entry using `git ls-files --stage -- path/to/file`. Keep credentials, sensitive content, and large diffs out of the handoff.
- Summarize checks actually run with enough information to identify the tested revision or working state. Mark incomplete or unavailable checks. Include short commands where they help the recipient resume or replay verification. Link to maintained scripts and tests. Link the saved path when delivering a file.

## Resume a handoff

1. Read the handoff and repository instructions, then inspect the current checkout. Resolve repository-relative paths against the current root, since the machine or checkout location may differ.
2. Compare the branch or revision, relevant status, and recorded working-tree fingerprints and index entries. Either version can change while Git still shows the same status. If the baseline is missing, state the gap and inspect the current artifacts.
3. Preserve work you find. If the checkout has drifted, identify which claims or next steps are affected and recheck the relevant behavior before relying on prior results.
4. Continue with the first still-valid action within the user's requested scope. Report material differences that affect the handoff.
