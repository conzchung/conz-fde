# Conz FDE

Conz FDE is Constantine’s forward-deployed engineering skill set for Codex. It brings requirements discovery, planning, implementation, review, verification, release, and handoff into one install. Each skill can also be used on its own.

## Install

With Git and Node.js 22.20 or later available, install all 13 for your Codex user account. [Skills CLI requirements and installation options](https://github.com/vercel-labs/skills#install-a-skill)

```bash
npx skills add conzchung/conz-fde -g -a codex --skill '*'
```

Install one skill or pin the complete set to a release to match versions across machines.

```bash
npx skills add conzchung/conz-fde -g -a codex --skill conz-review
npx skills add conzchung/conz-fde@v0.2.0 -g -a codex --skill '*'
```

From a local checkout, use `npx skills add . -g -a codex --skill '*'` at the repository root.

## Use

In Codex CLI, type `/skills` to see the available skills. Use `$conz-fde` for a task that spans multiple stages, or invoke a specialist directly. Codex can also select skills from their descriptions. [Codex skill discovery](https://learn.chatgpt.com/docs/build-skills#how-chatgpt-and-codex-use-skills)

| Skill | Use it to |
| --- | --- |
| [`$conz-fde`](skills/conz-fde/SKILL.md) | Take a change from intent through verified behavior. |
| [`$conz-discovery`](skills/conz-discovery/SKILL.md) | Clarify requirements, compare designs, or audit a spec. |
| [`$conz-plan`](skills/conz-plan/SKILL.md) | Turn an agreed design into ordered, checkable work. |
| [`$conz-execute`](skills/conz-execute/SKILL.md) | Execute or resume an approved plan and check each result. |
| [`$conz-worktree`](skills/conz-worktree/SKILL.md) | Isolate changes in a separate Git worktree. |
| [`$conz-implement`](skills/conz-implement/SKILL.md) | Implement a focused change and check the affected behavior. |
| [`$conz-debug`](skills/conz-debug/SKILL.md) | Reproduce an unexplained failure and isolate its cause. |
| [`$conz-review`](skills/conz-review/SKILL.md) | Challenge a technical decision or review a diff for defects. |
| [`$conz-review-feedback`](skills/conz-review-feedback/SKILL.md) | Evaluate and address existing review feedback. |
| [`$conz-verify`](skills/conz-verify/SKILL.md) | Derive acceptance cases or verify a complete user flow. |
| [`$conz-finish`](skills/conz-finish/SKILL.md) | Wrap up a branch, merge locally, or prepare its pull request. |
| [`$conz-release`](skills/conz-release/SKILL.md) | Prepare a release, plan rollback, or verify a deployment. |
| [`$conz-handoff`](skills/conz-handoff/SKILL.md) | Pass work to another session and check for drift on resume. |

For example, ask `$conz-fde Add invitation revocation while keeping expired invitations invalid. Verify the behavior.` For a read-only review, ask `$conz-review Review my working-tree diff for regressions.`

## Credits

The instructions are original adaptations of practices from [Superpowers](https://github.com/obra/superpowers), [Karpathy Guidelines](https://github.com/multica-ai/andrej-karpathy-skills), [Vercel’s Verification skill](https://github.com/openai/plugins/blob/main/plugins/vercel/skills/verification/SKILL.md), and [Claude SDLC Skills](https://github.com/TsCarpe/claude-sdlc-skills). Conz FDE includes its own instructions for each workflow and can run by itself.
