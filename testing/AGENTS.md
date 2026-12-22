# Testing agent

Verify observable visitor behavior and return evidence to the [root reviewer](../AGENTS.md).

- During development, select only the [feature checks](README.md) affected by the change. Add or update a document under `features/` for each new or changed feature. Link it from the index and include setup, actions and expected results.
- Before a refactor, use [characterisation-test-local](../.agents/skills/characterisation-test-local/SKILL.md) to capture current behavior. Repeat the same steps after the change. Separate intentional differences from suspected bugs. See the [Recently Read example](characterisation-testing.md).
- Before a GitHub push, run the [visitor checklist](smoke-test.md) at phone, tablet and desktop widths. Avoid exhaustive source scans.
- Append actual outcomes, environment, revision and gaps to [results.md](results.md) after each run. Give Code reproduction steps for failures. Do not change expected results just to make a check pass.
