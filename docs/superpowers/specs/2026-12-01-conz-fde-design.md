# Conz FDE design

## Goal

Conz FDE is Constantine’s reusable development skill set. A single GitHub repository, `conz-fde`, installs eight skills in one command. The first supported agent is Codex. The set should work in an ordinary software repository on a clean machine without a separate installation of Brainstorming, Writing Plans, Karpathy Guidelines, Verification, or `claude-sdlc-skills`.

Routine fixes should stay quick. Ambiguous work should establish intent before committing to an approach. Changes with significant consequences should get verification and review that can expose flaws in the design itself.

## Included skills

Each directory under `skills/` contains a `SKILL.md` with its own name, description, and complete operating instructions. The skill name is also its directory name. In Codex, `$` is the invocation prefix.

| Skill | When to use it | Expected result |
| --- | --- | --- |
| `conz-fde` | Own a feature or change across several stages of development. | Choose the stages the work needs and bring it through implementation, verification, and any requested handoff or release. |
| `conz-discovery` | Explore a new feature, clarify uncertain behavior, compare design options, or audit a requirements document. | An agreed outcome, testable acceptance criteria, and decisions or open questions. Preserve source references during a formal requirements audit. |
| `conz-plan` | Coordinate several implementation steps after the design is understood. | Ordered, independently checkable tasks with concrete touchpoints, dependencies, and verification steps. |
| `conz-implement` | Implement, fix, or refactor a defined change. | A focused change that fits the codebase, preserves existing contracts outside the requested behavior, and carries evidence from relevant checks. |
| `conz-review` | Challenge a consequential decision or find actionable defects in a diff. | Evidence-backed findings. Decision review starts from the artifact and required behavior without the author's conclusion. Diff review looks for concrete regressions. |
| `conz-verify` | Derive acceptance cases, verify a user flow, or check a release candidate. | Expected and observed results, evidence for the relevant boundaries, and any uncovered checks. Support deriving cases from requirements alone before comparing them to the design. |
| `conz-release` | Assess readiness, prepare a release, or verify an authorized deployment. | The checks and configuration relevant to the target environment, a rollback path where applicable, and post-deploy evidence for an actual release. |
| `conz-handoff` | Pause, transfer, or resume work across sessions, machines, or agents. | A concise record of the goal, decisions, verified state, open work, and next action. On resume, compare the available working tree to the handoff before relying on it. |

## Workflow

- **Clear, contained change.** Inspect the relevant code, implement the smallest complete change, and run checks that demonstrate the requested behavior. Record material assumptions when they affect the result.
- **Ambiguous or coordinated change.** Use discovery to agree on the intended behavior. Add a written plan when several steps, contracts, or owners need coordination. Implement against explicit acceptance criteria and verify the affected flow.
- **Consequential change.** Add review that matches the risk. Use independent acceptance cases when the design could shape the expected outcomes. Use decision review when a specific assumption, contract, or hard-to-reverse choice benefits from a fresh perspective. If a fresh reviewer or independent context is unavailable, identify the review as a self-check.
- **Release or transfer.** Use the release or handoff skill when the request or the state of the work calls for it. Actual deployment and other external actions depend on the authorization for the task.

`conz-fde` owns the routing rules and uses the installed family skills for detailed procedures. It contains enough guidance to route and complete ordinary work if a family skill is unavailable. The other skills can be invoked independently and contain the guidance required to perform their named task. Descriptions should distinguish the main skill's multi-stage work from the narrower purpose of each specialist. Repository instructions, user direction, and the tools available in the current agent govern execution.

## Repository and distribution

- A root `README.md` explains what the skills do, how to discover and invoke them, and how to install the complete set or a single skill. It credits the upstream projects that informed the guidance.
- `skills/<skill-name>/SKILL.md` holds each skill. Add a supporting reference only when it provides needed detail for a particular workflow. Keep the core set instruction-only and free of project-specific paths, credentials, hooks, or service connections.
- Use original wording that adapts the source ideas to the Conz FDE workflow. Preserve required attribution or notices for any reused material.
- The distribution command is `npx skills add OWNER/conz-fde -g -a codex --skill '*'`, with `OWNER` replaced by the GitHub owner. For a private repository, each machine needs access to the remote. The first release should document installing a tagged version for machines that need matching versions.
- The source ideas include requirements discovery, testable plans, evidence-led debugging, and verification before completion from Superpowers, focused changes from Karpathy Guidelines, end-to-end evidence from Verification, and requirements audits, fresh review, independently derived acceptance cases, release audits, and handoff from the SDLC set.

## Acceptance checks

1. Validate all eight skill folders, frontmatter names, descriptions, and internal references.
2. Confirm the installer lists exactly the eight intended skills. Install the complete set into an isolated user profile and confirm Codex can discover it without the source skills. Repeat against the GitHub remote when published.
3. Run a contained fix through `conz-fde` and verify it gets a focused implementation and relevant check. Run an ambiguous, consequential feature through it and verify the workflow establishes acceptance criteria, plans the work, and brings in the appropriate independent review or labels the self-check.
4. Exercise each specialist on a representative standalone prompt. Check that a decision review and a diff review produce different evidence, that release preparation does not perform a deployment, and that handoff resume detects stale Git state.
5. Verify the README's install command using the eventual GitHub repository and record the validated agent and environment. Cross-agent compatibility can be added after testing the corresponding agent.

## References

- [Codex skill format and discovery](https://learn.chatgpt.com/docs/build-skills)
- [Skills CLI installation reference](https://github.com/vercel-labs/skills/blob/main/docs/commands.md#skills-add)
- [Superpowers](https://github.com/obra/superpowers)
- [Claude SDLC Skills](https://github.com/TsCarpe/claude-sdlc-skills)
