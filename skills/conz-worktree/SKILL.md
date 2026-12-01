---
name: conz-worktree
description: Create or reuse an isolated Git worktree for development while preserving the current checkout. Use when asked to set up a separate worktree or isolated branch workspace.
---

# Conz Worktree

Set up an isolated working directory at the intended Git revision and leave the user's current checkout available.

1. Inspect the repository root, branch or detached revision, and `git status --short --untracked-files=all`. Read `git worktree list --porcelain` to identify linked checkouts and which branches they own. A Git directory stored elsewhere can also mean you are inside a submodule. Use the worktree list and `git rev-parse --show-superproject-working-tree` to establish the actual workspace type.
2. Identify the intended branch, starting revision, and location from the request and repository instructions. For a new isolated branch with no specified base, use the current `HEAD` when it matches the requested task. Surface a different intended base or an unresolved collision before creating anything. Uncommitted changes in another checkout stay there unless the user asks to transfer them.
3. Reuse the current or existing isolated worktree when it belongs to this task and already meets the request. Check its status first. Use the host's native worktree feature if available; otherwise use Git. For a new branch, use `git worktree add -b <new-branch> <unused-path> <start-point>` with the resolved values. For an existing branch, attach it only if it is available, or reuse the worktree that already owns it when appropriate. Choose a path that follows the project's conventions. Avoid an unignored directory inside the source checkout. Preserve existing branches, files, and worktrees on collision.
4. Verify the returned path, branch or detached revision, and starting commit. Run the requested baseline setup or check from that path and report existing failures separately from changes made for the task. Run subsequent worktree commands with the correct working directory.

Report the worktree path, branch and starting revision, and any relevant baseline check. If setup fails after creating a branch or worktree, check Git's actual state and report what remains usable. This skill sets up isolation. Cleanup or retirement belongs to the branch closeout when requested.
