# Research decisions

Use this guide when choosing between experiments, reviewing a plateau or reconciling research and release results. Use project-specific metrics, thresholds and budgets. In analysis, recommend an action. After a single round, record the proposal and stop. Only an authorized loop can begin another round.

## Choose the next experiment

1. Reject options that would violate authorization, data separation, a required check, a fixed parent or the remaining budget. Subtract final evaluation and shutdown first.
2. Compare the feasible options on the same primary outcome. Estimate a range of possible improvement, confidence from matched evidence, which decision the result would change, and total cost including data preparation and evaluation. Qualitative estimates are appropriate when evidence is sparse.
3. Prefer the highest credible benefit within budget. When the cause is uncertain, prefer the cheapest test that separates the explanations. A diagnostic or replication can have more value than another training round. Record why the strongest alternative lost and the observation that would reverse that choice.
4. Replace estimates with observed gain and cost. Discard a disproven idea until its reopening condition holds. A new seed alone is a replication, not a new hypothesis.

| Evidence | Candidate action | Check before spending more |
| --- | --- | --- |
| Development still improving at the last epoch | Extend from the checkpoint | Remaining budget, guardrails, compatible optimizer and scheduler state |
| Better training fit, worse development | Revert to the earlier peak and test generalization | Label quality, duplication, distribution shift and learning curves |
| Recovered primary performance with a regression | Isolate the cause and repair the leader if permitted | Whether the failure bars research, release or both |
| Apparent gain only in the downstream system | Replay the model and downstream steps separately | Same inputs, policy and preprocessing |
| Similar results within measured variation | Repeat a matched comparison or retire the line | Whether resolving the tie changes a decision |
| Stalled branch behind an older leader | Compare a new hypothesis, a permitted branch or stopping | Remaining gap, rejected ideas and the best alternative use of time |

## Check progress across rounds

Track a sequence of comparable completed rounds for one branch, including earlier sessions. A round contributes one development result selected under the agreed rule. Do not count epochs as independent rounds. Record interruptions and missing checks separately. A failed research check consumes a trial but cannot establish a new eligible best. A release-only failure need not bar research.

Set a meaningful gain in metric units using the user's objective and observed variation. Set patience in completed comparable rounds. If unprovided, state provisional values based on the available evidence and cost before the trials. For an unmeasured baseline, estimate variation or use a documented review point instead of inventing precision. Review repeated guardrail failures even if the primary score improves.

Start with the eligible incumbent as the anchor. Compare in the favorable direction. Keep the best eligible score, but reset the stall count only when cumulative improvement over the anchor reaches the meaningful gain. A tie never resets the count. At the patience limit, pause that experiment family and revisit the cause, parent or stopping decision. Preserve the count across sessions, renamed trials, minor recipe changes and new seeds. Document a material change before opening a new branch. A change in metric, data or scoring policy needs a new comparison or a matched replay.

## Optional calculation

For one numeric metric, run the bundled Node helper from the skill directory using approved aggregate data. It reads JSON on standard input and prints a summary. The same comparison can be made by hand. For multi-objective selection or custom tie-breaks, use the project's decision rule.

```sh
node scripts/progress.mjs <<'JSON'
{
  "direction": "max",
  "initial": 87,
  "reference": 92,
  "minGain": 0.5,
  "patience": 2,
  "rounds": [
    {"id": "a", "score": 89, "eligible": true},
    {"id": "b", "score": 94, "eligible": false},
    {"id": "c", "score": 89, "eligible": true}
  ]
}
JSON
```

Use `max` or `min`. Supply the branch's eligible starting score, the fixed strongest prior reference, a nonnegative gain threshold, positive integer patience and unique non-sensitive IDs in completion order. Eligibility means all required research checks were evaluated and passed. The caller verifies comparability and eligibility. The helper cannot inspect the underlying evidence.

Here the best eligible trial is a. It improved by two points from the start but trails the earlier reference by three. Two rounds have elapsed without meaningful progress, so review the branch. The rejected high score is diagnostic. Keep it in the study record with its failure reason. If the earlier reference may be used for research, compare a repair experiment from it with continuing from a. If the parent is fixed, keep it fixed and change the hypothesis instead.

Positive gains always mean improvement. A null `bestId` means the starting checkpoint remains best. A plateau triggers review only. The helper never launches a job, changes a checkpoint or authorizes release.
