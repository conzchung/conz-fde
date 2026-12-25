# {Experiment} · Training session

Link the session to the private study record. Use only the sections relevant to the mode. For a read-only analysis, report directly without writing this record. Carry forward verified experiment history. Keep raw inputs and artifacts in approved project storage.

Study link, session ID, protocol version and previous session — {References and last verified state}

## Scope and decision

| Question | Decision and evidence |
| --- | --- |
| Which mode is authorized? | {Analysis, single round or autonomous loop. Record the stopping point.} |
| What outcome matters most? | {Metric, layer, direction, denominator, minimum gain and tie-breaks} |
| Which checks must pass? | {Training, selection and release requirements separately, plus diagnostics} |
| What is the comparison? | {Data versions, splits, overlap checks, scoring policy and evaluation command} |
| What can the worker use? | {Host, device, allowed inputs, compute and cost limits} |
| What time did the user authorize? | {Duration, deadline or window with timezone if timed. Required for a loop.} |
| When may work run? | {For timed sessions, absolute start and end with dates and offsets and any explicit revisions} |
| When does training stop? | {Evaluation and shutdown reserve, enforced worker cutoff, plateau and retry limits} |

| Role | Checkpoint, revision and digest | Matched development score | Constraint or reason |
| --- | --- | --- | --- |
| Production baseline | | | |
| Strongest prior result | | | |
| Best eligible research parent | | | |
| Best candidate for release assessment | | | |
| Next parent | | | |

## Diagnosis and proposed experiment

- Study hypothesis ID, earlier related trials and any reason to revisit them
- Prediction, competing explanation, falsifying result and review point

| Option and parent | Expected gain | Confidence and basis | Decision it would change | Time and cost | Fits the budget? |
| --- | --- | --- | --- | --- | --- |
| | | | | | |
| | | | | | |

Selected experiment — {Why this beats the alternative and why the parent is eligible}

## Round {ID} if training

- Branch, gain threshold, patience and rounds since meaningful improvement
- Parent actually loaded, optimizer state, code revision and recipe changes
- Fitting, replay and control counts, split hashes, length limits and alignment checks
- Command, device, seed, optimizer, rates, epochs and checkpoint directory

| Model or epoch | Primary score | Gain / loss vs parent | Change vs best prior | Control errors | Research checks | Release checks | Time / cost |
| --- | --- | --- | --- | --- | --- | --- | --- |
| | | | | | | | |

Outcome — {Hypothesis ID, supported / contradicted / inconclusive, measured gain and cost, remaining gap, new stall count and link to evidence}

Decision — {Continue, replicate, branch, revert or stop. Name the next parent and the evidence that would change the decision. Record the next action as a proposal unless repetition is authorized.}

## Live state and handoff

{Study link, open hypothesis and branch, original deadline, remaining time at last check, run ID, worker owner and handle, latest verified activity and time, completed checkpoint, failure and retry history, next safe action, reporting access and local fallback.}

## Final assessment when authorized

{Purpose, lock time, selected digest or no eligible result, held-out split digest and independent sample count.}

| System and scoring layer | Primary score | Newly fixed / newly broken | False alarms | Safety and retention | Evidence |
| --- | --- | --- | --- | --- | --- |
| | | | | | |

{Decision, limitations, worker exit and time, remaining processes, local report, delivery status, next experiment and reason.}
