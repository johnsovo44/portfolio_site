# Portfolio coordination and final review

The root agent owns the requested outcome and the final review. Read the instructions for each affected folder before working there. Apply them directly or use them to brief a delegated agent when delegation is authorized. A folder handoff does not expand the user's scope.

## Responsibilities and skills

| Area | Responsibility | Skills and handoff |
| --- | --- | --- |
| [Planning](planning/AGENTS.md) | Define the user outcome, constraints and acceptance criteria. | Use characterisation-test-local when existing behavior needs a baseline. Give Code and Testing concrete scenarios. |
| [Code](code/AGENTS.md) | Implement the scoped change and preserve site compatibility. | Use house-style-local for requested style passes and characterisation-test-local before refactors. Report affected behaviors and paths to Testing. |
| [Testing](testing/AGENTS.md) | Maintain feature checks and record evidence. | Use characterisation-test-local for before-and-after comparisons. Return failures, gaps and results to the root reviewer. |

The root reviewer can use both [house-style-local](.agents/skills/house-style-local/SKILL.md) and [characterisation-test-local](.agents/skills/characterisation-test-local/SKILL.md). Respect named-file restrictions. Keep shared skills under `.agents/skills/`. Keep the root homepage redirect aligned with the site entry point.

## Final review

1. Compare the combined changes with the request and relevant acceptance criteria. Check for unrelated edits, broken paths and conflicts between folder outputs.
2. Confirm that changed behavior has focused test evidence in the [log](testing/results.md). Check that unexpected differences are explained. Return unresolved problems to the responsible area and recheck corrections.
3. Before a GitHub push, run the [visitor checklist](testing/smoke-test.md). During development, limit verification to affected behavior. Report what passed, failed or remains unverified.
4. Summarize the result and outstanding risks for the user. Review does not authorize publication.

## Commits and pull requests

Use short imperative subjects such as `Update portfolio project cards`. Summarize changes and verification, link relevant issues and include screenshots for visible layout changes.
