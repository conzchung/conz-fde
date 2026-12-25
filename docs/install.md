# Install Conz FDE by agent

Use this guide to install the Conz FDE skills in your agent. The available skills depend on the installed version. For a subset of skills or a project-local install, use the [Skills CLI](../README.md#skills-cli).

Start a fresh agent session after installation and look for `conz-fde` in its skill list. You can also ask it to use `conz-fde` for a multi-stage software task or `conz-review` for a review.

Installing the skills leaves the [optional Skill Guard hook](../skills/conz-skill-guard/references/hook.md) disabled. You can [audit a skill](../README.md#audit-a-skill) without it.

For direct installation into a skills folder, the [Conz FDE CLI](cli.md) manages the copies it installs. Choose the CLI or the native plugin for each agent.

## Codex App and CLI

Run these commands in a terminal. In the Codex app, you can also register `conzchung/conz-fde` using **Add plugin marketplace** in the Plugins Directory, then install Conz FDE from that marketplace. [Codex plugin packaging](https://developers.openai.com/plugins/build/plugins)

```bash
codex plugin marketplace add conzchung/conz-fde
codex plugin add conz-fde@conz-fde
```

To try an unpublished checkout, pass its absolute path to `codex plugin marketplace add` in place of `conzchung/conz-fde`.

## Claude Code

See the [Claude Code marketplace commands](../README.md#claude-code).

## GitHub Copilot CLI

Register the repository as a marketplace, then install the plugin. Run `copilot skill list` to confirm the skills loaded. [Copilot CLI plugin reference](https://docs.github.com/en/copilot/reference/copilot-cli-reference/cli-plugin-reference)

```bash
copilot plugin marketplace add conzchung/conz-fde
copilot plugin install conz-fde@conz-fde
```

## Cursor

In Cursor Agent chat, import the GitHub repository as a plugin. For a local checkout, copy `plugin.json` and `skills/` into `~/.cursor/plugins/local/conz-fde/` and reload the editor. [Cursor plugin template](https://github.com/cursor/plugin-template) · [Local plugin instructions](https://docs.grok.com/build/agents-window/plugins#test-plugins-locally)

```text
/add-plugin https://github.com/conzchung/conz-fde
```

## Gemini CLI

```bash
gemini extensions install https://github.com/conzchung/conz-fde --ref main
```

Run `gemini skills list` to check the extension's skill names. [Gemini CLI extensions](https://geminicli.com/docs/extensions/reference/)

## Antigravity CLI

```bash
agy plugin install https://github.com/conzchung/conz-fde
```

[Google's Antigravity plugin installation guide](https://codelabs.developers.google.com/sdd-agy-cli)

## Devin CLI

```bash
devin plugins install conzchung/conz-fde
```

[Devin CLI plugin compatibility](https://devin.ai/cli)

## Factory Droid

Droid reads the Claude-compatible marketplace from the repository. [Droid plugin reference](https://docs.factory.com/harness/plugins#marketplaces)

```bash
droid plugin marketplace add https://github.com/conzchung/conz-fde
droid plugin install conz-fde@conz-fde --scope user
```

## Grok Build

From your project, start Grok Build with the absolute path to your Conz FDE checkout. [Grok Build plugin discovery](https://docs.grok.com/build/features/skills-plugins-marketplaces#plugins)

```bash
grok --plugin-dir /path/to/conz-fde
```

## Kimi Code

Run these commands in a Kimi Code session. The `/tree/main` suffix selects the default branch. [Kimi Code plugin documentation](https://github.com/MoonshotAI/kimi-code/blob/main/docs/en/customization/plugins.md)

```text
/plugins install https://github.com/conzchung/conz-fde/tree/main
/reload
```

## Muse

From a Conz FDE checkout, install the portable plugin. [Muse plugin compatibility](https://meta-models.github.io/muse-code-sdk/next/guides/plugins/concepts/compatibility/)

```bash
muse plugins install ./
```

## Pi

```bash
pi install git:github.com/conzchung/conz-fde
```

Try `/skill:conz-fde` in a new Pi session. [Pi packages](https://docs.pi.dev/latest/packages)

## Qwen Code

Install the Conz FDE extension and check its skills with `qwen extensions list`. [Qwen Code extensions](https://qwenlm.github.io/qwen-code-docs/en/users/extension/introduction/)

```bash
qwen extensions install conzchung/conz-fde:conz-fde
```

## OpenCode and Hermes Agent

Install directly into the agent's skill directory using the Skills CLI. You can run either command on its own. [Skills CLI agent targets](https://github.com/vercel-labs/skills/blob/main/docs/agents.md)

```bash
npx skills add conzchung/conz-fde -g -a opencode --skill '*'
npx skills add conzchung/conz-fde -g -a hermes-agent --skill '*'
```

## Maintainers

Keep the version in `plugin.json`, `package.json`, `gemini-extension.json`, and the platform-specific plugin manifests in sync when cutting a release. Run `node --test tests/*.test.mjs` before publishing changes.
