---
name: conz-debug
description: Diagnose an unexplained bug, failing test, or unexpected software behavior by reproducing it and tracing the cause. Use when asked to investigate why something fails.
---

# Conz Debug

Find the first point where the observed behavior departs from the expected behavior. Keep the investigation tied to the reported symptom and the environment in which it occurred.

1. **Establish the symptom.** Read the relevant repository instructions, complete error, recent changes, and normal entry point. Record the command or action, expected and observed outcomes, inputs, and environment. Reproduce with the smallest safe fixture when feasible. For an intermittent failure, record frequency and conditions. If you cannot reproduce it, look for existing logs or other evidence of the same failure and state what remains uncertain.
2. **Narrow the location.** Compare a failing case against a working case. Trace the bad value, state, or timing across the affected interfaces. Inspect what's passed in and returned at each boundary. Use focused observations and redact sensitive values from any additional diagnostics.
3. **Test the cause.** Explain how the suspected cause produces the symptom and name an observation that would disprove it. Change one relevant variable at a time in a safe environment. If the result contradicts the hypothesis, revise it using that result. Treat a plausible explanation as unconfirmed until evidence connects it to the failure.
4. **Confirm recovery when requested.** If the user also requests a fix, address the cause at the correct boundary. Use an existing regression check or add a focused one if needed. Reproduce before and rerun after the fix when feasible, then check the relevant callers or adjacent behavior. Remove temporary instrumentation you added when it is no longer needed.

For diagnosis-only work, report the reproduction, cause or remaining hypotheses, and evidence. Preserve product files unless changes are part of the request. For a fix, report the change and the observed verification results.
