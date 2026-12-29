# Conz FDE

Conz FDE is Constantine’s forward-deployed engineering skill set for coding agents. The 17 skills cover software development, iterative model training, release, handoff, and project records. Each skill is also available on its own.

## Installation

Install Conz FDE as a plugin for [Codex](docs/install.md#codex-app-and-cli), [Claude Code](#claude-code), [GitHub Copilot CLI](docs/install.md#github-copilot-cli), [Cursor](docs/install.md#cursor), or [Gemini CLI](docs/install.md#gemini-cli). The [installation guide](docs/install.md) also covers Antigravity, Devin, Factory Droid, Grok Build, Hermes Agent, Kimi Code, Muse, OpenCode, Pi, and Qwen Code.

Use one install method per agent to avoid duplicate skills. Every method uses the shared `skills/` directory.

### Conz FDE CLI

With Node.js 22.20 or later, preview a project install from npm. Remove `--dry-run` to install all 17 skills into `.agents/skills` in the current directory.

```sh
npx conz-fde@latest install --dry-run
```

The [CLI guide](docs/cli.md) covers installation, updates, target folders and approval of third-party skills. Installing skills leaves the optional Bash hook disabled.

### Share skills between Codex and Gemini desktop

With Conz FDE 0.8.0 or later, keep one copy of the skills for both apps. Check `conz-fde --version` or [build from a trusted checkout](docs/cli.md#run-from-a-trusted-checkout).

```sh
conz-fde install --shared --dry-run
conz-fde install --shared
conz-fde list --shared
```

This registers selected skills from `~/.codex/skills` in Gemini desktop. [Shared installation and updates](docs/cli.md#shared-installation-for-codex-and-gemini-desktop) explains what happens to existing copies and how to update both apps together.

### Skills CLI

With Git and Node.js 22.20 or later, run the installer and choose your agents. The same skills support Codex, Claude Code, Cursor, and other agents that read the Agent Skills format. [Supported agent targets](https://github.com/vercel-labs/skills/blob/main/docs/agents.md) · [Agent Skills specification](https://agentskills.io/specification)

```bash
npx skills add conzchung/conz-fde -g --skill '*'
```

Target one or more agents explicitly when setting up a machine. Append a [release tag](https://github.com/conzchung/conz-fde/releases) to the repository name, such as `@v0.7.0`, to use the same version across machines.

```bash
npx skills add conzchung/conz-fde -g -a codex claude-code cursor --skill '*'
npx skills add conzchung/conz-fde -g -a cursor --skill conz-review
```

From a local checkout, use `npx skills add . -g --skill '*'` at the repository root. Omit `-g` for a project install.

### Claude Code

Run these commands in a Claude Code session. [Claude Code marketplace instructions](https://code.claude.com/docs/en/plugins/create-marketplace)

```text
/plugin marketplace add conzchung/conz-fde
/plugin install conz-fde@conz-fde
```

Use `/conz-fde:conz-fde` for the main skill and `/conz-fde:conz-review` for the review skill. If the commands are missing after installation, run `/reload-plugins` or start a new session.

## Use

Ask the agent to use `conz-fde` for a task spanning multiple stages, or name a specialist directly. In Codex, use `/skills` to find the installed skill. In Claude Code, use the slash menu. In Cursor, name the skill in your prompt. Agents can also select a skill from its description. [Codex skill discovery](https://learn.chatgpt.com/docs/build-skills#how-chatgpt-and-codex-use-skills) · [Claude Code skills](https://code.claude.com/docs/en/skills)

| Skill | Use it to |
| --- | --- |
| [`conz-fde`](skills/conz-fde/SKILL.md) | Take a change from intent through verified behavior. |
| [`conz-discovery`](skills/conz-discovery/SKILL.md) | Clarify requirements, compare designs and interactive mockups, or audit a spec. |
| [`conz-challenge`](skills/conz-challenge/SKILL.md) | Stress-test your reasoning or the agent’s recommendation about a design or framework choice. |
| [`conz-training`](skills/conz-training/SKILL.md) | Analyze model results, run one training round or supervise a time-bounded research loop. |
| [`conz-plan`](skills/conz-plan/SKILL.md) | Turn an agreed design into ordered, checkable work. |
| [`conz-execute`](skills/conz-execute/SKILL.md) | Execute or resume an approved plan and check each result. |
| [`conz-worktree`](skills/conz-worktree/SKILL.md) | Isolate changes in a separate Git worktree. |
| [`conz-implement`](skills/conz-implement/SKILL.md) | Implement a focused change and check the affected behavior. |
| [`conz-debug`](skills/conz-debug/SKILL.md) | Reproduce an unexplained failure and isolate its cause. |
| [`conz-review`](skills/conz-review/SKILL.md) | Challenge a technical decision or review a diff for defects. |
| [`conz-skill-guard`](skills/conz-skill-guard/SKILL.md) | Audit agent skills, scripts, and sources before installing or updating them. |
| [`conz-review-feedback`](skills/conz-review-feedback/SKILL.md) | Evaluate and address existing review feedback. |
| [`conz-verify`](skills/conz-verify/SKILL.md) | Derive acceptance cases or verify a complete user flow. |
| [`conz-finish`](skills/conz-finish/SKILL.md) | Wrap up a branch, merge locally, or prepare its pull request. |
| [`conz-release`](skills/conz-release/SKILL.md) | Prepare a release, plan rollback, or verify a deployment. |
| [`conz-handoff`](skills/conz-handoff/SKILL.md) | Pass work to another session and check for drift on resume. |
| [`conz-project-records`](skills/conz-project-records/SKILL.md) | Maintain project principles, measurable goals, dated checkpoints and decisions. |

Try “Use conz-fde to add invitation revocation while keeping expired invitations invalid. Verify the behavior.” For a read-only review, ask “Use conz-review to review my working-tree diff for regressions.”

In Codex, try “Use $conz-challenge to challenge my plan to add a workflow engine for file-processing retries.” The agent checks the repo, asks for your reasoning, and gives a recommendation after hearing your answer. To switch roles, ask “Challenge your own recommendation. What’s the strongest reason it could be wrong?”

### Model training

Use `$conz-training` directly or ask `$conz-fde` to route the request. The three modes share the same research history.

| Mode | Example request |
| --- | --- |
| Analysis | “Use $conz-training to compare our checkpoints and explain why recall stalled.” |
| Single round | “Use $conz-training to fine-tune from the strongest eligible checkpoint for one round, evaluate it and stop.” |
| Autonomous loop | “Use $conz-training to iterate for 90 minutes. Improve recall, preserve our safety checks and report each round.” |

Analysis uses existing results by default. One round can span multiple epochs. A loop needs a duration, deadline or start and end time, with time reserved for evaluation and shutdown.

The skill uses the project’s trainer. A private [study record](skills/conz-training/assets/study.md) carries hypotheses, failed experiments and checkpoint history across sessions. The [session record](skills/conz-training/assets/session.md) captures the budget, alternatives, actual results and next parent. The [decision guide](skills/conz-training/references/decisions.md) includes an optional local progress check.

To install just the training specialist in a project, run `npx conz-fde@latest install conz-training` there. If you already manage a subset of skills with the CLI, `update` preserves that selection. Use `install` to add the new specialist.

### Project records

For coordinated work, Conz FDE saves a Markdown spec and a linked implementation plan before product code changes. The defaults are `docs/conz-fde/specs/YYYY-MM-DD-<topic>-design.md` and `docs/conz-fde/plans/YYYY-MM-DD-<topic>-implementation.md` in the project. A destination you specify or the project's documentation convention takes precedence. Conz Execute records verification results against plan tasks so another session can resume from the same file. Contained changes can use a short design or plan in chat.

Conz Handoff, Verify, and Release can save dated Markdown records under `docs/conz-fde/handoffs/`, `docs/conz-fde/verification/`, and `docs/conz-fde/releases/`. These carry resume instructions, reusable checks, and rollout and rollback steps, with links to the maintained tests and scripts.

Use `conz-project-records` to start or maintain versioned project memory and decision records. The default entry index is `docs/conz-fde/README.md` in the project. It links to dated milestones and decisions by area and status. Short summaries in each document and the indexes let agents choose which files to open.

For an existing repository, try “Use conz-project-records to onboard this repo. Reuse our existing docs and write the first checkpoint.” The agent links to existing sources from the table of contents and records one dated baseline.

### Principles and goals

Try “Use conz-project-records to capture our purpose, principles and measurable goals. Link existing sources and flag targets we haven't agreed on.”

By default, keep the essentials on one page in [the project index](skills/conz-project-records/assets/project-index.md) at `docs/conz-fde/README.md`. A checkout team might write the following.

- **Purpose** — Help customers complete an order even when a payment request times out.
- **Principle** — A retry must never charge the customer twice, even if a faster retry would improve completion.
- **Goal** — Raise the share of timed-out orders completed within five minutes from 80% to 90% this quarter. Track retry latency separately.

Link to existing policies and scorecards where they already live. When a topic needs more detail or separate maintenance, use the optional [principles](skills/conz-project-records/assets/principles.md) or [goals](skills/conz-project-records/assets/goals.md) template and link it from the index. Existing projects can keep their layout.

Ask “Use conz-discovery to compare the retry options against our goals. What evidence would change the choice?” Or ask “Use conz-challenge to self-check that recommendation against our principles.” Both skills can use existing project guidance directly.

For a visual decision, ask `conz-discovery` to show an interactive mockup. The optional [visual companion](skills/conz-discovery/references/visual-companion.md) uses local Node.js and a browser. It can also share a static preview for feedback in chat.

### Audit a skill

Try “Use conz-skill-guard to review this skill folder before I install it. Explain what data it can access and where it might send it.”

From a trusted checkout, scan the bundled skills locally with Node.js 22.20 or later. Replace `skills` with a candidate directory to review a different collection.

```sh
node skills/conz-skill-guard/scripts/scan.mjs skills
```

Check the JSON counts for each path. Exit 0 means no patterns matched, 1 flags findings, and 2 signals incomplete coverage. Review the instructions and scripts even after a clean scan. The [optional Bash hook](skills/conz-skill-guard/references/hook.md) requires separate setup.

## Repository layout

- `bin/conz-fde.mjs` starts the CLI. `cli/` contains installation, update and review logic.
- `skills/<name>/SKILL.md` is the shared source for each skill.
- `plugin.json` is the portable Agent Plugins manifest. `.agents/plugins/` is the Codex marketplace, and `.claude-plugin/` holds the Claude Code plugin and marketplace.
- The other package manifests expose the same skill set to clients with their own formats. See the [installation guide](docs/install.md).

## Credits

The instructions are original adaptations of practices from [Superpowers](https://github.com/obra/superpowers), [Karpathy Guidelines](https://github.com/multica-ai/andrej-karpathy-skills), [Vercel’s Verification skill](https://github.com/openai/plugins/blob/main/plugins/vercel/skills/verification/SKILL.md), and [Claude SDLC Skills](https://github.com/TsCarpe/claude-sdlc-skills). Conz FDE includes its own instructions for each workflow and can run by itself.

Conz Challenge draws on [Google Antigravity’s `/grill-me`](https://antigravity.google/docs/commands/grill-me), [Matt Pocock’s grilling skill](https://github.com/mattpocock/skills/blob/main/skills/productivity/grilling/SKILL.md), and [Buçinca et al.’s study of when to show AI recommendations](https://arxiv.org/abs/2102.09692).

Conz Skill Guard adapts detection rules from [Tom Tang’s Skill Guard](https://github.com/tombelieber/tomstack/tree/826ee2be3927be98a9e95695a1bd41be5d5ee78f/tools/skill-guard) under the [MIT license](skills/conz-skill-guard/LICENSE.tomstack).
