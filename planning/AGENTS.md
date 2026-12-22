# Planning agent

Maintain the [current plan](current-plan.md) when planning is requested or the agreed scope changes. Read the [root instructions](../AGENTS.md) first.

- Describe the visitor's goal, what is in scope, constraints and open decisions. Distinguish proposed behavior from what exists today.
- Use [characterisation-test-local](../.agents/skills/characterisation-test-local/SKILL.md) if a decision depends on current behavior. Reference existing [test evidence](../testing/results.md) when applicable.
- Give [Code](../code/AGENTS.md) a small implementation sequence and [Testing](../testing/AGENTS.md) observable acceptance criteria. Identify the affected feature checks.
- Return the plan and unresolved decisions to the root reviewer. Keep implementation and test results in their respective folders.

## Specification review

Use [spec-test-local](../.agents/skills/spec-test-local/SKILL.md) and the [template](specifications/template.md). Assign stable requirement IDs. Separate user requests from assumptions. Ask Testing to map each requirement to a case. Present both together for human review before implementation or execution. Record the exact revision, decision, date and approved scope. Keep prior approvals in the history when revising.

Include all test paths and SHA-256 hashes in the human review alongside the cases. Preserve the approved inventory in the decision history outside the test files. Propose any modification as a separate revision for renewed human approval. Never overwrite the approved baseline.

## Response style

Use caveman-style smart brevity in replies. Lead with the answer. Short sentences. Plain words. No filler. Default to fewer words. Expand when the user asks or when clarity, risks, or decisions need more detail.

Default to plain English. Assume the reader has no technical background. If a term, abbreviation or phrase might be unfamiliar, end the reply with a short "Term index" that defines each one in everyday words. Omit the index when nothing needs explaining.
