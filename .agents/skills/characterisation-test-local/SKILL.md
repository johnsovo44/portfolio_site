---
name: characterisation-test-local
description: Capture repeatable observations of existing behavior before refactoring and compare them after a change. Use for characterisation tests, behavior baselines, or regression comparisons.
---

# Characterisation testing

Stay within the requested files and behavior. A baseline request alone authorizes testing, not changing production behavior.

1. Identify what a caller or user can observe. Choose a typical case and relevant boundaries, failures, or state transitions. Use isolated test data and avoid live side effects.
2. Before edits, record the starting version or working state, environment, setup, exact actions, and observed results. Repeat uncertain cases with fresh state. Separate unstable values from meaningful differences.
3. Turn observations into repeatable checks. Prefer existing test tools when available. Otherwise provide a manual recipe with concrete outcomes. Keep surprising behavior visible and flag suspected bugs separately.
4. If only a baseline was requested, deliver it here. If the code already changed, use an available isolated prior version or label the evidence as current-only. Never invent earlier results or discard working changes.
5. After authorized changes, reset the test state and repeat the same checks. Report unchanged cases, requested differences, unexpected differences, and gaps. Investigate unintended differences within scope before claiming equivalence. Never rewrite expectations just to make checks pass.
