---
name: conz-training
description: Analyze model training results, diagnose failures, choose checkpoints, design experiments, run a single fine-tuning round or supervise a time-bounded autonomous training loop. Track hypotheses and progress across sessions.
---

# Conz Training

## Choose the mode

Infer the mode from the requested action. State it briefly. Use **Analysis** when permission to train is unclear. A time limit alone never authorizes training or repetition.

| Mode | When to use it | Stopping point |
| --- | --- | --- |
| Analysis | Review results, compare parents, investigate a plateau, plan an experiment or do a dry run | Explain the evidence, uncertainty and recommended test. Do not launch training or schedule work. |
| Single round | Train or fine-tune once, including an explicit training request with no instruction to repeat | Run one trial with the agreed recipe and epoch budget, evaluate it and report. Stop even if time remains. |
| Autonomous loop | The user explicitly asks to keep experimenting, retrain iteratively or run a research loop | Repeat the research cycle within the authorized time window. Reserve assessment and shutdown time. |

Analysis needs no deadline. Use existing evidence first and leave workers and records unchanged unless the user requests further action. Run new evaluations or probes only within scope.

A single round can contain multiple epochs. A new seed, parent or independent recipe starts another trial. Resume an interrupted trial only within its original scope and budget.

All three modes share the same study. Switching modes preserves evidence and never grants permission for extra trials, publication or deployment.

## Recover the study and define the objective

Read project instructions, experiment records, manifests and working state. Use the project's private tracker or keep a [study record](assets/study.md) per objective and a linked [session record](assets/session.md) for each authorized run. Reuse the same study across sessions. If the project has no convention, use a private, ignored run directory under the project. Keep research history out of the installed skill.

Recover the leading checkpoints, unresolved failures, rejected hypotheses, stall counts and next proposed test. Check relevant digests and protocols. Mark missing or stale evidence unverified. Apply the following checks as needed for the chosen mode.

- Define the primary metric, scoring layer, denominator, direction, meaningful improvement and tie-breaks. Separate hard requirements from diagnostic metrics. Record which checks govern training, research selection and release. Preserve the agreed checks throughout the session. If the user explicitly changes them, version the decision and rescore comparators on matched development data.
- Identify the production baseline, strongest earlier result on the primary task, best checkpoint eligible for research, best candidate for release assessment and proposed training parent. Record revisions, weight digests and applicable evaluation policies. These roles can belong to different checkpoints. Flag unmatched comparisons and reproduce them on common development inputs when authorized.
- Pin the fitting, replay, development and final evaluation splits. Check source, entity and document-family overlap as appropriate. Group related variants together. Use authorized inputs only. Keep private originals and evaluation examples out of training and generation prompts. Use aggregate error patterns to create independent variants.
- Verify capacity, cached inputs, storage and access to the execution host. Preserve the user's constraints on downloads, paid compute and publication.

## Set execution limits

Before launch, require a defined window for an autonomous loop. Ask for the missing duration or deadline if necessary. For a single round, honor any supplied limit and otherwise use the one-trial boundary. Skip scheduling for analysis.

| Request | Scheduling decision |
| --- | --- |
| For 90 minutes | Start now unless another start was specified. Add the duration once to the recorded start. |
| Until 5 pm today | Start now and stop at the stated local deadline. |
| From 1 pm to 4 pm on a given date | Use both boundaries. Verify the scheduling mechanism before promising a future start. |

Use the user's timezone for clock times. Record the absolute start and end with dates and offsets. If both a duration and a hard deadline apply, honor the earlier limit. Clarify ambiguous dates or expired deadlines instead of silently moving them to the next day.

For timed jobs, include setup, training, evaluation and shutdown unless the user specifies otherwise. Enforce a cutoff for the worker and its children. If a fixed recipe cannot fit, explain the conflict before launch and ask which constraint may change. Never silently trim requested epochs or extend a deadline.

On resume, keep the original end time. Estimate an active trial’s remaining work from live progress. If it cannot fit before the training cutoff, checkpoint and stop owned work safely, label the partial trial and protect the assessment reserve. If the window has closed, verify shutdown and report available results.

## Choose the parent deliberately

Honor an explicitly fixed parent, including for a controlled comparison. Otherwise carry forward a compatible, verified research checkpoint when it improves the agreed objective and passes the required research checks. Keep the incumbent when required evidence is missing. Apply the agreed tie-breaks. Revert to the best eligible ancestor after a failed continuation.

Keep a stronger result that failed a release-only check visible. If training from it is permitted, consider a separate repair branch. Compare the repair with the unchanged leader and the best eligible alternative. A failed research requirement excludes a candidate from inheritance. Never silently waive a gate or stack incompatible adapters.

For analysis, recommend a parent without changing the trainer. Before training, record the parent decision for that round. If the best task result and the safest candidate differ, state the gap and which one the next experiment is trying to improve. Verify the weights the trainer actually loaded. Distinguish resuming optimizer and scheduler state from starting a new optimizer on prior weights. Stop a mismatched launch before it consumes the budget. Correct the configuration within scope and reverify the parent.

## Research cycle

For analysis, use the diagnosis and planning steps relevant to the question, then report. For training, use the project’s trainer and evaluators. Use the [decision guide](references/decisions.md) to compare alternatives and check whether progress has stalled. It includes an optional offline progress calculation for a single numeric metric.

1. **Diagnose.** Identify missing baseline evidence. Compare the candidate with its parent, production and the strongest prior result on matched development inputs. Separate model predictions from downstream processing. Count paired gains and losses by context and severity. For span detection distinguish exposed content, whitespace gaps, exact labels, irreversible handling and unnecessary masks.
2. **Open or revisit a hypothesis.** Give it a stable ID. Record the suspected cause, competing explanation, controlled change, predicted result, falsifier and review point. Search prior trials by failure pattern, parent and intervention. Repeat a rejected idea only with new evidence or a specific replication question. Use Conz Challenge in self-check mode when available.
3. **Prioritize.** Compare feasible experiments on expected improvement, confidence, information gained and total time or cost. Include a diagnostic or replication when it could change the decision. Record why the chosen test beats the strongest alternative. For a loop, set a meaningful gain and patience for comparable rounds before spending the budget. Establish an explicit review point if there is too little evidence to quantify either.
4. **Run.** Generate targeted fitting examples, matched negative controls and retention replay. Verify label alignment, variation, duplicates and complete input coverage. Prefer one material change at a time. If several factors change together, identify what the comparison cannot isolate. Size data and epochs from learning curves and budget. Launch the project trainer, verify the loaded inputs and weights, then check progress. Save each trial separately with seed, settings, split hashes and lineage.
5. **Evaluate.** Preserve earlier peaks and score every epoch under the frozen rule. Only extend training when allowed by the mode and epoch budget and supported by the learning curves. Report paired regressions even when the overall score improves. Record the best eligible result and its gap to the strongest prior result. If no candidate qualifies, retain the incumbent and label any diagnostic result.
6. **Decide and persist.** Mark the hypothesis supported, contradicted or inconclusive and link the evidence. Update lineage, parent decision, measured cost and the round table. Count completed comparable rounds since the last meaningful cumulative gain. At the agreed patience limit or on recurring failures, reconsider the cause and parent before another trial. Switch strategy, branch where permitted, or stop that line. Intervene between trials if a preset worker cannot make that change.
7. **Stop or repeat.** Update the study record after each round and before handoff. Save the next action and why. End a single round here with its report. Only in autonomous mode, return to diagnosis while a useful experiment fits. Stop at the first applicable user-defined target, time or cost limit.

## Supervise execution

- Before starting or resuming a job, check the live process or scheduler handle, recent progress and checkpoint writes. Reattach to existing work. A stale log or a timed-out observer alone cannot establish that training stopped. Verify termination before retrying in a fresh run directory. Bound retries and stop on repeated identical failures.
- When the user requests a goal, use the available goal mechanism and verify its status. Verify what will actually make the next decision. Distinguish a running worker, active agent supervision and a scheduled report. Check that the reporting environment can read a harmless run marker before relying on it. Save a local summary even if notification fails. Do not promise unattended supervision without a working mechanism.
- Recheck applicable time and cost limits before each launch. Reserve time for evaluation and shutdown using measured durations where available. If another round cannot fit, assess the best completed checkpoint. If assessment cannot fit either, stop safely and report which checks remain. On pause or cancellation check which owned processes remain active, honor the requested scope, and preserve completed checkpoints. Leave unrelated jobs alone.

## Report the outcome

For analysis, separate observations from proposals and identify any missing evidence. For training, report each completed round with the chosen checkpoint, the comparison with the parent and prior best, and the next decision. A single-round result may be a development result only.

When a final assessment is in scope, select the finalist for the stated purpose. Record research and release eligibility separately. Lock the checkpoint digest and decision before scoring the final holdout. Compare the finalist with the fixed baseline and strongest prior research result on identical inputs and settings. Report model-only and end-to-end outcomes separately when applicable. Label reused tests and limitations. A holdout used to revise the model becomes development evidence for the next session.

For executed jobs, verify exit status, artifacts, stop time and report delivery independently. Distinguish an inaccessible report from a failed run. Link completed assessments in the study record. Include epoch counts, gains, losses, false alarms, failed or missing checks and the reason for the next proposal. Keep raw examples, credentials and weights out of shared reports. Promotion, publication and deployment require their own authorization.
