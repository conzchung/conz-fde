# Conz FDE CLI

Use the CLI to install Conz skills, update the copies it manages or review a third-party skill before adding it. It runs without an agent session. Installing the CLI or skills leaves runtime hooks disabled.

## Install the released command

Use Node.js 22.20 or later. Install the versioned package from npm to make `conz-fde` available in your terminal.

```sh
npm install --global --ignore-scripts conz-fde@0.7.0
conz-fde --version
```

The command should print `0.7.0`. The [GitHub release](https://github.com/conzchung/conz-fde/releases/tag/v0.7.0) includes the [same package](https://github.com/conzchung/conz-fde/releases/download/v0.7.0/conz-fde-0.7.0.tgz) and its [SHA-256 checksum](https://github.com/conzchung/conz-fde/releases/download/v0.7.0/conz-fde-0.7.0.tgz.sha256). You can also [preview a project install with npx](../README.md#conz-fde-cli) without a global installation.

## Run from a trusted checkout

Use Node.js 22.20 or later. Public GitHub operations also require Git. To try the command without installing anything, run `node bin/conz-fde.mjs --help` from the checkout. For a local build on macOS or Linux, run these commands there.

```sh
package=$(npm pack --offline --ignore-scripts --silent)
npm install --global --offline --ignore-scripts "./$package"
conz-fde --help
```

This installs the program. Change into your intended project before installing skills.

## Install, inspect and update

```sh
conz-fde install --dry-run
conz-fde install
conz-fde list
conz-fde update --dry-run
conz-fde update
```

`install` uses the bundled files offline. Choose a subset with `conz-fde install conz-review conz-skill-guard`. Start a fresh agent session after changes. Use one installation method per agent to avoid duplicates.

Use the same target flags with `install`, `list`, `update` and `guard add`. For example, `conz-fde install -g -a claude-code conz-review` installs one skill for Claude Code.

| `--agent` | Default project folder | With `--global` |
| --- | --- | --- |
| `codex` (default) | `.agents/skills` | `~/.agents/skills` |
| `claude-code` | `.claude/skills` | `~/.claude/skills` |
| `cursor` | `.agents/skills` | `~/.cursor/skills` |
| `gemini-cli` | `.agents/skills` | `~/.gemini/skills` |

The project is the current directory. Agents sharing a folder see the same installation. `list` shows the selected folder, including unmanaged entries. It does not enumerate separate plugin caches.

`update` selects the highest stable `vX.Y.Z` tag from `conzchung/conz-fde` and checks the checkout against the advertised commit. Use `update --bundled` to sync from the current CLI package offline. Pass skill names to narrow either update. Both update only previously managed Conz skills. Run `install` from a newer CLI to add newly bundled skills. To upgrade the command itself, reinstall its package.

Keep `conz-fde-lock.json` next to the skills directory. It records managed versions and file digests. The CLI refuses downgrades, changed files, unmanaged collisions and symlinked destinations. Preserve local work and restore the recorded version before retrying an update. If a process dies during a write, check that no other install is running and inspect `.conz-fde-stage` alongside the lockfile. Compare its `old.*` backups with the inventory and active directories before recovering and moving the stage aside.

## Review a third-party skill

```sh
conz-fde guard scan ./candidate
conz-fde guard scan ./skills ./skills-lock.json --json
conz-fde guard add ./candidate --dry-run
conz-fde guard add owner/repository --skill example
```

Use `./` or an absolute path for local sources. Bare `owner/repository` fetches the public GitHub default branch into a temporary directory. Select a single skill at the root or a child of the root or `skills/`. In a collection, `--skill` selects a folder whose name matches the declared skill. Only the selected folder is installed. Review any external references separately.

Read the files in the displayed review directory while the prompt is open, or use the commit link for GitHub sources. Check data access, network destinations and any actions the instructions delegate. A clean pattern scan can miss unsafe instructions. Review findings in context, as documentation examples can match too.

An eligible snapshot requires typing `install` at the prompt. Press Enter to cancel. For automation, first preview with `--dry-run`. After reviewing the candidate, repeat the same command with `--approve <SHA256>` in place of `--dry-run`. The digest covers relative file paths, executable bits and contents. A mismatch, finding or incomplete review stops installation. Approved third-party skills stay outside automatic updates. Existing destinations are never replaced by `guard add`.

A skill needs a top-level `SKILL.md` with a simple lowercase hyphenated name. The installer rejects nested skills, links, special files, files over 1,500,000 bytes and skills over 1,000 files or 20 MB. Git metadata is excluded. Private repositories and submodules require a separate local review.

Exit **0** means completion, **1** means Guard findings, and **2** means incomplete coverage, cancellation or an error. For CI, `guard scan --json` emits the [standalone scanner](../skills/conz-skill-guard/SKILL.md) reports. The CLI only checks the commands you run through it. Other terminal installers operate independently.
