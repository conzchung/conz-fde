---
name: conz-project-records
description: Onboard an existing repo into Conz FDE, maintain project principles and measurable goals, record checkpoints and decisions, or look up project records by index.
---

# Conz Project Records

Keep project priorities, history and decision rationale with the repository. Use concise entries and link to the artifacts that carry the detail.

## Find the relevant record

1. Read the repository's instructions for the project-records location. With the default layout, start at `docs/conz-fde/README.md`.
2. Read the purpose, principles and goals on the index page and follow relevant source links. Choose records by area, date, status, or the stated reason to read them. For a decision, read its full record and follow any replacement links before relying on it. Use the record's status as the source for the index status.
3. Use the linked spec, plan, commit, release, or verification artifact for detail. Check the current code or environment before treating dated evidence as current behavior. For a lookup, report the result and its evidence links.

## Maintain principles and goals

- For a lookup, use existing guidance without creating files. When setting up or maintaining records, put a short purpose, principles and measurable goals directly in the [project index](assets/project-index.md) by default. Use only the entries that matter. Omit empty sections, template prompts and unused links.
- If guidance already has an authoritative home, link directly to it with a reason to read it. Preserve its location and avoid copying rules or targets that could drift. Follow the user's preferred layout. Split a topic into its own file only when its detail makes the index hard to scan or it needs separate maintenance. Keep a short description and link in the index.
- Capture a principle when it resolves a recurring trade-off. Identify its source, scope and whether it is a requirement or a preference. Give an example where it changes the choice.
- Start with the outcome for users. Connect each subsystem goal to that outcome and specify how to measure it. Keep the observed baseline separate from the agreed target. Mark missing evidence unknown and unsettled targets undecided.
- Preserve the status of each source. Label inferred priorities and suggested targets as proposals until accepted. If sources conflict, check dates, scope and replacement decisions. Surface any unresolved conflict that changes the choice. When an agreed priority changes, update the owning record and link the dated decision so earlier results remain interpretable.

## Set up the records

Use `docs/conz-fde/` for new project records unless the user specifies a location. When maintaining an existing records system, follow its conventions. Keep the records versionable. If an ignore rule covers them, keep the requested paths and identify the rule. When changing the rule is in scope, limit the exception to the project records. Add a short pointer to the project table of contents in the repository's agent instructions. Start new tables of contents with links to existing records and add rows as records are created.

| Default path relative to `docs/conz-fde/` | Use |
| --- | --- |
| [`README.md`](assets/project-index.md) | Project purpose, principles and goals, followed by links to history. |
| [`principles.md`](assets/principles.md) | Optional rules for recurring trade-offs. |
| [`goals.md`](assets/goals.md) | Optional project and subsystem outcomes and measures. |
| [`memory/README.md`](assets/memory-index.md) | Table of contents for monthly memory files, with a summary of what's in each month. |
| [`memory/YYYY-MM.md`](assets/memory-period.md) | Dated checkpoints and evidence links for one month. |
| [`memory/YYYY-MM-DD.md`](assets/memory-day.md) | Optional detail for a day with substantial work, linked from its monthly file. |
| [`decisions/README.md`](assets/decision-index.md) | Table of contents for decision files, with area, status, and a short description. |
| [`decisions/YYYY-MM-DD-<topic>.md`](assets/decision-record.md) | One decision and its rationale. Use the file stem as the ID if the project has no ID convention. |

## Adopt an existing project

Use this workflow when asked to onboard an existing repository into Conz FDE or adopt Conz project records.

1. **Find the current sources.** Read the repository's agent instructions, README, and relevant documentation. Find current principles and project or subsystem goals. Locate the decision index or architecture records, changelog, runbooks, and active plans or trackers where they exist. Use the current revision, code, and recorded verification to establish what can be stated about the baseline.
2. **Add a table of contents.** Create or update the main records index, `docs/conz-fde/README.md` by default. Apply the inline guidance above and preserve existing entries. Link directly to each existing source or its index, with a short description of when to open it. Keep those files at their original paths as the sources for their facts and dates. If the project already has a decision index, point to it. Add a memory or decisions index where no equivalent exists. Add or update one pointer in the repo's agent instructions, creating a short `AGENTS.md` if the project has none.
3. **Write one dated baseline checkpoint.** Follow the checkpoint workflow below, using the existing memory location or `memory/YYYY-MM.md`. Summarize the current state or active work and link to the most relevant existing files, revision, or verification. Attribute historical claims to their sources, and distinguish recorded or unknown state from checks you actually performed. Reuse the original baseline checkpoint when refreshing the same adoption. Record later milestones as separate checkpoints.
4. **Check the adoption.** Resolve the new links and confirm each topic points to its established source. Report the index and baseline checkpoint paths. Preserve existing files in place during adoption. Handle any requested file moves or historical backfill as separately scoped work and check affected links after a move.

## Record a checkpoint or decision

1. **Write the checkpoint.** When asked to record a checkpoint, create any missing records structure and write the entry in the same turn. Add one concise entry to `memory/YYYY-MM.md` under the records root, using the event's month. Use the event date in `YYYY-MM-DD` form, newest first, and link the best available spec, plan, commit, release, or verification. Use the monthly file for milestones, verified outcomes, and meaningful changes in direction. If a day needs more than a few bullets of detail, write or extend the single `memory/YYYY-MM-DD.md` file for that date and link it from the relevant monthly entry. Keep the monthly entry brief and put supporting detail in the day file. Keep task-by-task progress in the plan and session state in the handoff.
2. **Write or update the decision when the checkpoint includes one.** Use a separate file in `decisions/` under the records root for a choice that affects future work. Link it from the checkpoint. Record context, rationale, consequences, evidence, and the current status. Use **Proposed**, **Accepted**, **Deferred**, or **Superseded** as applicable and date each status change. For a deferral, record what would reopen it. When an accepted choice replaces another, keep the original rationale, link both records to each other, and update both table entries. Follow these steps for a standalone decision request as well.
3. **Update the tables of contents.** Preserve the project index’s purpose, principles and goals. Keep memory and decision indexes to links, concise descriptions and statuses. Keep full checkpoint and decision content in their linked files. Update any affected rows in the same edit and verify that the links resolve. Use relative links inside the project and group expanding tables by period or area. Keep team records free of credentials and personal notes. Report the paths to the dated files created or updated.

## Keep Markdown scannable

Start each new Conz-managed Markdown document with a one- or two-sentence summary after its title. Explain what it covers and when to open it. Put a short reason to read next to each index link. Aim for under 1,000 tokens per index and around 2,000 tokens per working document. At around 3,000 tokens, check whether a coherent part deserves its own file. Split by decision area, memory period, spec boundary, or independently verifiable plan phase, and keep a summary and link from the parent. Use the size guidance flexibly.
