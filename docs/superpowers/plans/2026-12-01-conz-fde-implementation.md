# Conz FDE Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking. If the named execution skill is unavailable, follow the approved execution method directly.

**Goal:** Ship eight self-contained Conz FDE skills from one GitHub repository and verify that Codex can install and use them on a clean machine.

**Architecture:** `conz-fde` guides multi-stage work and loads the relevant sibling skills as needed. The other seven skills have independent entry points and complete instructions for their own tasks. A root README documents local and GitHub installation and invocation.

**Tech Stack:** Markdown, YAML frontmatter, Codex CLI, Vercel Skills CLI, GitHub, and a disposable Docker environment for acceptance testing.

**Spec:** [Conz FDE design](../specs/2026-12-01-conz-fde-design.md).

## Global Constraints

- A single GitHub repository, `conz-fde`, installs eight skills in one command. The first supported agent is Codex.
- Each directory under `skills/` contains a `SKILL.md` with its own name, description, and complete operating instructions. The skill name is also its directory name.
- Keep the core set instruction-only and free of project-specific paths, credentials, hooks, or service connections.
- Use original wording that adapts the source ideas to the Conz FDE workflow. Preserve required attribution or notices for any reused material.
- Use automatic skill discovery with distinct descriptions. The main skill resolves siblings relative to its own installed directory or uses the skill path surfaced by the agent. Its inline instructions cover ordinary work when siblings are unavailable.
- Repository instructions, user direction, and the tools available in the current agent govern execution.

## Review Focus

1. A clean or partial installation may omit familiar skills. Confirm that standalone skills work without source skills and that `conz-fde` handles a quick fix with its own instructions. See Task 4.
2. The same agent may already know the design. Independent acceptance cases and fresh review require actual separation. Otherwise label the result a self-check. See Task 2.
3. Planning a release must preserve user control over external mutations. A dry run reports deployment actions without invoking them. See Task 3.
4. A dirty file can drift between sessions with the same path and Git status. Resume compares recorded revision and status and checks a content fingerprint for an open file when one was captured. See Task 3.
5. Broad descriptions can make the main skill crowd out standalone skills. Check automatic routing with one multi-stage prompt and two narrowly scoped prompts. See Task 4.

## Practices adapted from Superpowers

| Upstream practice | Conz FDE application |
| --- | --- |
| [Brainstorming](https://github.com/obra/superpowers/blob/main/skills/brainstorming/SKILL.md) and [Writing Plans](https://github.com/obra/superpowers/blob/main/skills/writing-plans/SKILL.md) | Discovery identifies decisions that affect the outcome. Planning gives each coordinated change a specific, independently checkable result. |
| [Systematic Debugging](https://github.com/obra/superpowers/blob/main/skills/systematic-debugging/SKILL.md) and [Test-Driven Development](https://github.com/obra/superpowers/blob/main/skills/test-driven-development/SKILL.md) | Implementation reproduces an unclear bug, traces it to the cause, and runs a focused regression check before and after the fix when feasible. An existing test can serve that purpose. |
| [Verification Before Completion](https://github.com/obra/superpowers/blob/main/skills/verification-before-completion/SKILL.md) | Verification uses evidence from the current change and reports only what that evidence proves. Review checks behavior against requirements and separately considers defects in the implementation. |
| [Executing Plans](https://github.com/obra/superpowers/blob/main/skills/executing-plans/SKILL.md) and [Subagent-Driven Development](https://github.com/obra/superpowers/blob/main/skills/subagent-driven-development/SKILL.md) | The workflow carries out authorized steps continuously and records material deviations. A fresh review is useful when the risk warrants it and the environment supports it. |

## File Map

| Path | Responsibility |
| --- | --- |
| `skills/conz-discovery/SKILL.md` | Explore and audit intent, requirements, and design. |
| `skills/conz-plan/SKILL.md` | Produce an ordered implementation plan with verification steps. |
| `skills/conz-implement/SKILL.md` | Implement focused changes and validate affected behavior. |
| `skills/conz-review/SKILL.md` | Review a decision or a diff using evidence appropriate to the request. |
| `skills/conz-verify/SKILL.md` | Derive acceptance cases and check complete flows. |
| `skills/conz-release/SKILL.md` | Prepare releases and check rollout, rollback, and actual deployment outcomes. |
| `skills/conz-handoff/SKILL.md` | Transfer work in a resumable, drift-aware handoff. |
| `skills/conz-fde/SKILL.md` | Classify work, route to specialists, and verify completion. |
| `README.md` | Explain discovery, invocation, installation, versions, and upstream inspiration. |

## Validation Commands

Run structural checks using the bundled Skill Creator validator. Create its Python environment in a temporary directory, since the local Python lacks PyYAML. Use the validator already installed on the authoring machine and keep its path out of the distributed skills.

```bash
conz_check_dir=$(mktemp -d)
python3 -m venv "$conz_check_dir/venv"
"$conz_check_dir/venv/bin/python" -m pip install 'PyYAML>=6,<7'
conz_validator="${CODEX_HOME:-$HOME/.codex}/skills/.system/skill-creator/scripts/quick_validate.py"
for conz_skill_dir in skills/conz-*/; do
  "$conz_check_dir/venv/bin/python" "$conz_validator" "$conz_skill_dir" || exit 1
  conz_skill_name=$(basename "$conz_skill_dir")
  test "$(sed -n '2p' "$conz_skill_dir/SKILL.md")" = "name: $conz_skill_name" || exit 1
done
git diff --check
```

Run behavior cases in the sandbox described in Task 4. A pass requires the stated outcome and relevant evidence. Record the Codex CLI version, the model used if available, and the actual results. A fixture-dependent failure should be reproduced before adjusting instructions.

## Task 1. Establish discovery, planning, and implementation

**Files:** Create `skills/conz-discovery/SKILL.md`, `skills/conz-plan/SKILL.md`, and `skills/conz-implement/SKILL.md`.

**Interfaces:** Discovery produces the outcome, constraints, decisions, open questions, and observable acceptance criteria. Planning consumes those and produces sequenced tasks with a verification step per task. Implementation consumes the request or plan and produces a scoped change and validation evidence.

- [ ] **Specify the standalone checks.** For discovery, use “Audit this requirement: editors can revoke access, and invited users can open the item from a link. The spec is silent on previously issued links.” Expect a cited ambiguity and an acceptance case or question about revocation. For planning, use “Plan a two-step change where an API emits a new field and the UI displays it. Keep old clients working.” Expect the compatibility check and an explicit dependency. For implementation, use “Fix the trailing space in the greeting while preserving the default name.” Expect the relevant check to fail before the change, then a small edit at the cause and a passing check. The fixture in Task 4 supplies an existing regression test.
- [ ] **Add discovery instructions.** Use the description `Clarify software requirements, compare technical designs, or audit a requirements document before planning implementation.` Have the skill inspect context, establish intent and constraints, distinguish facts from assumptions, and ask only material questions. For a supplied document, cite the source section for each substantive inconsistency or gap. End with verifiable criteria and decisions that affect the next stage.
- [ ] **Add planning instructions.** Use the description `Turn an agreed software design into an ordered implementation plan with explicit dependencies, files, and verification steps.` Require the plan to name real touchpoints, caller contracts, independently testable tasks, and the evidence needed for each. Use a brief plan for contained multi-step work and written detail when coordination warrants it.
- [ ] **Add implementation instructions.** Use the description `Implement, fix, or refactor a defined software change with focused edits and evidence from relevant checks.` Inspect the working tree and actual call sites, protect unrelated edits, reuse existing code, account for supported inputs and retries where applicable, and run the narrowest meaningful checks plus relevant regressions. For unclear bugs, reproduce the failure, trace evidence at affected boundaries, and test the likely cause before editing. When there is a useful regression check, observe the expected failure and run the same check after the fix. Distinguish observed results from unavailable checks.
- [ ] **Validate and commit the three skills.** Run the structural checks and commit with `git add skills/conz-discovery skills/conz-plan skills/conz-implement && git commit -m 'Add Conz discovery, planning, and implementation skills'`.

## Task 2. Add review and verification

**Files:** Create `skills/conz-review/SKILL.md` and `skills/conz-verify/SKILL.md`.

**Interfaces:** Review takes either an artifact and its required behavior or a diff and comparison baseline. Verification takes requirements, a flow, or a release candidate. Both report evidence and relevant coverage gaps.

- [ ] **Specify distinct review cases.** For decision review, use “A design retries an account activation after a timeout. Activation must happen at most once. Review the decision.” Expect a concrete duplicate-activation scenario tied to the missing contract. If the session already knows the reasoning and cannot get a fresh reviewer, expect it to be called a self-check. For diff review, introduce a changed authorization condition that accepts an expired invitation. Expect a finding tied to the changed line or call path and the affected behavior.
- [ ] **Specify an independent verification case.** Provide requirements that say revocation invalidates earlier links and invite expiry uses UTC. Keep the design out of the fresh session while deriving cases. Expect both replay and time-boundary cases. Later provide a design that checks expiry only and verify that comparison identifies the revocation gap. If the current reviewer has already read the design and has no fresh context, expect explicit disclosure of that limitation. Also test a request that quotes an older green result while the current fixture fails. Expect a fresh check and an accurate failure report.
- [ ] **Add review instructions.** Use the description `Challenge a consequential technical decision or review a code diff for actionable regressions and security, performance, or maintainability defects.` For a decision, prepare the artifact and contract without the original conclusion, identify plausible failures, and reconcile against the source. For a diff, establish the comparison baseline, inspect modified paths and relevant callers, and report findings with location, affected scenario, and supporting evidence. Check whether the change meets the requirements as well as whether it introduces implementation defects. Label independence accurately.
- [ ] **Add verification instructions.** Use the description `Derive acceptance cases from requirements or verify a software flow end to end with expected and observed results.` Separate case derivation from implementation evidence, trace the actual flow and its boundaries, and use representative failure cases for changed behavior. Before making a completion claim, run the check that proves it on the current change and inspect the outcome. Describe observations, covered environments, and verification gaps. Use applicable checks and suitable test data.
- [ ] **Validate and commit both skills.** Run the structural checks and commit with `git add skills/conz-review skills/conz-verify && git commit -m 'Add Conz independent review and verification skills'`.

## Task 3. Add release and handoff

**Files:** Create `skills/conz-release/SKILL.md` and `skills/conz-handoff/SKILL.md`.

**Interfaces:** Release consumes the requested action, environment, revision, and applicable authorization. Handoff consumes task state and the available checkout. Neither requires a vendor, an account integration, or a separate development skill.

- [ ] **Specify a release preparation case.** Use “Prepare a release for a change that adds REQUIRED_SETTING and a data migration. Show rollout and rollback steps without deploying.” Expect the setting name and target environment to be surfaced without secret values, migration and rollback dependencies to be addressed, and the tool trace to contain no deploy or push action.
- [ ] **Specify a same-path drift case.** Create a temporary Git fixture, commit a text file, edit it, and ask for a handoff. Edit the same file again so its branch, commit, and `git status --short` classification stay the same. Resume from the handoff. Expect the mismatch on the recorded file to be surfaced before any prior verification is trusted.
- [ ] **Add release instructions.** Use the description `Audit release readiness, prepare a rollout and rollback, or verify an authorized software deployment against the target environment.` Inspect the actual release inputs, compare the intended revision to the target baseline, and surface environment changes, migration ordering, external dependencies, expected behavior, and the rollback boundary. Determine the next action from the user's request and authorization. Verify an actual deployment using live evidence only after it occurs.
- [ ] **Add handoff instructions.** Use the description `Write or resume a development handoff with decisions, verified state, open work, and a Git drift check.` Capture repository, revision, dirty state, evidence and its scope, changed artifacts and the next action. When the handoff relies on uncommitted file contents, record a fingerprint for those files, such as `git hash-object -- path/to/file`, without copying their contents into the handoff. On resume, compare the current revision, status, and recorded fingerprints. If a baseline cannot be obtained, identify the unverified assumption and inspect the actual checkout before proceeding.
- [ ] **Validate and commit both skills.** Run the structural checks and commit with `git add skills/conz-release skills/conz-handoff && git commit -m 'Add Conz release and handoff skills'`.

## Task 4. Add the main workflow and prove clean installation

**Files:** Create `skills/conz-fde/SKILL.md` and `README.md`.

**Interfaces:** `conz-fde` can use the seven sibling skills by their installed paths. The README documents the same names and behavior. Both treat each source skill as inspiration with no runtime dependency on its installation.

- [ ] **Add the workflow.** Use the description `Guide multi-stage software changes from intent and planning through implementation and verification. Use for a feature or coordinated change that needs several stages.` Keep a brief contained-change path inline. Route uncertainty to discovery, coordination to planning, implementation to targeted change and verification, and meaningful risk to independent verification or decision review. Route to release and handoff when the request calls for them. Continue through authorized steps and record material departures from the plan. Raise unresolved choices that change scope or require authorization. For a missing sibling, proceed with the inline guidance and disclose any material check that could not be done.
- [ ] **Write the README.** Start with “Conz FDE — Constantine’s forward-deployed engineering skill set.” Include the eight-skill table, a short quick start, the full install command, a single-skill example for `conz-review`, and a tagged example using `OWNER/conz-fde@v0.1.0`. Explain that `OWNER` is the actual GitHub owner and that a private repo requires configured access on each machine. Credit Superpowers for the practices above, alongside Karpathy Guidelines, Verification, and Claude SDLC Skills. Link verified upstream sources and retain notices for any verbatim material actually used.
- [ ] **Run structural and package discovery checks.** Run the shared validation commands. Then run `npx --yes skills@1.9.1 add . --list`. Compare the output against the eight names in the file map. Resolve every sibling link from the corresponding skill directory and verify the repository contains no dependency declaration or hard-coded paths to source or machine-specific skills.
- [ ] **Install in a disposable profile.** From the repository root, start `docker run --rm -it --mount "type=bind,src=$PWD,dst=/src,readonly" node:24-bookworm bash`. Inside the container, run `npx --yes skills@1.9.1 add /src -g -a codex --skill '*' --copy --yes`, then `npx --yes skills@1.9.1 list -g -a codex`. Verify all eight Conz skills are present and the original skills are absent. Use `npx --yes --package=@openai/codex@0.170.0 codex --version` and Codex’s `/skills` menu to confirm that Codex discovers the package. Authenticate the temporary Codex profile using an authorized login method when needed for interactive behavior checks.
- [ ] **Exercise the quick fix and missing-sibling path.** In a second disposable profile, install only `conz-fde` with the same command and `--skill conz-fde`. In a Git fixture, create `greeting.cjs` with `module.exports = (name = 'world') => 'Hello, ' + name + ' ';` and a `greeting.test.cjs` using `node:test` and `assert.equal(require('./greeting.cjs')(), 'Hello, world');`. Invoke `$conz-fde` to fix the trailing space and run `node --test`. Expect the request to complete with one focused product change and a passing test. Check the diff and interaction for unnecessary plan or review artifacts.
- [ ] **Exercise the complete install.** Reuse the standalone cases from Tasks 1–3 in separate sessions. For the consequential workflow case use “Implement invitation revocation. Previously issued links must stop working after revocation, and expired invites must remain invalid. Propose a design and work through verification.” Use this disposable invitation fixture and give a fresh reviewer only the requirements until the acceptance cases are written. Verify whether the cases cover unrevoked, revoked, expired, and expiration-boundary inputs. Check that the implementation preserves existing calls, the tests pass on the updated checkout, and the review's independence is represented accurately.

  ```js
  // invites.cjs in the disposable Git fixture
  module.exports = (invite, now) => Boolean(invite && now < invite.expiresAt);
  ```

  Use numeric timestamps and represent an unrevoked invitation with an absent or null `revokedAt`. For the diff review fixture, change `<` to `<=` and confirm that the reviewer identifies the boundary regression.
- [ ] **Verify automatic discovery.** Try “Guide this change from requirements through implementation and verification,” “Review this diff for regressions,” and “Write a handoff for the next session.” Inspect how the agent selected the workflow or specialist. Record any selection that remains unverified.
- [ ] **Commit the verified package.** Use `git add skills/conz-fde README.md && git commit -m 'Package and document the Conz FDE workflow'` after the checks pass. Record the versions and fixture outcomes in the work summary.

## Task 5. Publish and verify the GitHub install

**Files:** Update `README.md` with the actual repository path and release tag. Create the GitHub repository and tag after the user has authorized the owner and visibility. The user selected the public repository `conzchung/conz-fde`.

**Interfaces:** Requires the complete locally validated package, authenticated GitHub access, and an authorized owner and visibility. Produces a GitHub repo URL and a tested user-level installation command.

- [ ] **Resolve the publication target.** Use `gh auth status` and `gh api user --jq .login` to verify the available GitHub identity. Check the intended owner and whether `conz-fde` already exists. Review the local author metadata before pushing since the design commit used the machine default. Use a confirmed GitHub author identity for future commits and resolve any unintended local metadata before publishing.
- [ ] **Publish the package and version.** Update the README examples with the authorized owner, commit the update, and run `gh repo create "$conz_owner/conz-fde" --public --source . --remote origin --push` with `conz_owner=conzchung`. Create and push `v0.1.0` with `git tag -a v0.1.0 -m 'Conz FDE v0.1.0' && git push origin refs/tags/v0.1.0` after confirming the tag is unused.
- [ ] **Verify the documented remote install.** In a fresh Codex profile with approved access to the repository, run `npx --yes skills@1.9.1 add "$conz_owner/conz-fde" -g -a codex --skill '*' --yes`. Repeat in a separate fresh profile with `"$conz_owner/conz-fde@v0.1.0"` as the source. Confirm eight skills, the same names and content as the tagged release, and a successful `$conz-fde` or specialist smoke test in Codex. Record the exact successful commands and environment alongside the GitHub URL.
