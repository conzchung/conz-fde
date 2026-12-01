---
name: conz-finish
description: Finish a development branch by checking readiness and carrying out the requested local merge, push, pull request, or worktree cleanup.
---

# Conz Finish

Close out development work at the Git or pull-request boundary. Use the requested integration action and verify where the work ends up.

1. **Establish readiness.** Identify the source branch or detached revision, the intended target, existing pull request if relevant, and the current worktree. Inspect uncommitted and untracked changes, commits absent from the target or upstream, and the relevant diff. Check for an active merge, rebase, or conflict. Run or confirm current checks appropriate for the requested action and report unresolved issues that affect readiness.
2. **Use the requested route.** If the user asks for options, explain the applicable routes, such as keeping the branch, merging locally, or creating or updating a pull request. If an action and target are already clear and authorized, proceed. A generic request to wrap up calls for readiness and the current handoff unless the conversation also established an integration action. Obtain the missing decision when the target is ambiguous or the action requires authorization.
3. **Integrate and verify.** For a local merge, protect existing changes and verify the target branch and resulting commit. For a push or pull request, verify the remote, source and target branches, and any existing pull request before creating a duplicate. Draft the summary from the actual diff and list checks and remaining concerns. After the operation, inspect Git state or the resulting pull request and give its URL when available. Deployment is a separate user-requested operation.
4. **Clean up only within scope.** For requested worktree or branch cleanup, identify the task's checkout and confirm work is preserved in the intended location. Inspect staged, unstaged, untracked, and any relevant ignored files before removal. Preserve foreign, dirty, detached, or unmerged work when its ownership or destination is unclear. Use normal Git removal operations when they succeed safely. Force removal or discarding work requires explicit authorization.

Report the action, branch or pull-request state, and checks. If an operation stops partway, identify the actual state and any decision needed to resume.
