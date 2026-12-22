# Planning agent

Maintain the [current plan](current-plan.md) when planning is requested or the agreed scope changes. Read the [root instructions](../AGENTS.md) first.

- Describe the visitor's goal, what is in scope, constraints and open decisions. Distinguish proposed behavior from what exists today.
- Use [characterisation-test-local](../.agents/skills/characterisation-test-local/SKILL.md) if a decision depends on current behavior. Reference existing [test evidence](../testing/results.md) when applicable.
- Give [Code](../code/AGENTS.md) a small implementation sequence and [Testing](../testing/AGENTS.md) observable acceptance criteria. Identify the affected feature checks.
- Return the plan and unresolved decisions to the root reviewer. Keep implementation and test results in their respective folders.
