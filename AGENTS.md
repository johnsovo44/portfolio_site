# Portfolio coordination and final review

The root agent owns the requested outcome and the final review. Read the instructions for each affected folder before working there. Apply them directly or use them to brief a delegated agent when delegation is authorized. A folder handoff does not expand the user's scope.

## Responsibilities and skills

| Area | Responsibility | Skills and handoff |
| --- | --- | --- |
| [Planning](planning/AGENTS.md) | Define the user outcome, constraints and acceptance criteria. | Use characterisation-test-local when existing behavior needs a baseline. Give Code and Testing concrete scenarios. |
| [Code](code/AGENTS.md) | Implement the scoped change and preserve site compatibility. | Use house-style-local for requested style passes and characterisation-test-local before refactors. Report affected behaviors and paths to Testing. |
| [Testing](testing/AGENTS.md) | Maintain feature checks and record evidence. | Use characterisation-test-local for before-and-after comparisons. Return failures, gaps and results to the root reviewer. |

The root reviewer coordinates [spec-test-local](.agents/skills/spec-test-local/SKILL.md), [house-style-local](.agents/skills/house-style-local/SKILL.md) and [characterisation-test-local](.agents/skills/characterisation-test-local/SKILL.md). Respect named-file restrictions. Keep shared skills under `.agents/skills/`. Keep the root homepage redirect aligned with the site entry point.

## Human review and iteration

1. Planning and Testing draft the [specification and tests](testing/specification-testing.md). Present the user with the revision, assumptions, constraints and actual test cases. Pause before implementing new behavior or running new specification tests. A request to draft, a previous run or silence is not approval.
2. Record the user's decision and scope. Revisions to scope, requirements or test expectations need fresh approval. Unchanged approved checks and in-scope corrections can repeat without another prompt. Keep baseline observations separate from proposed requirements.
3. Testing returns failures to Code with evidence. Code diagnoses, corrects and retests only affected behavior. Never bypass checks or weaken expectations for a pass. Reassess repeated failures immediately and after at most three unsuccessful corrections per case.
4. At reassessment, review evidence and choose a materially different in-scope approach or report the blocker. Ask the user about unresolved product decisions. Keep unrelated failures separate. Require explicit authorization for GitHub pushes.

## Approved test integrity

Once approved, specification tests are immutable throughout implementation. Any modification requires renewed human approval, including formatting, edits to fixtures, additions, deletions or renames. Propose changes separately and pause affected work until approved.

Before accepting implementation, the root reviewer must independently [verify the full test inventory and hashes](testing/specification-testing.md#verify-approved-tests) against the original human-reviewed revision. Record the comparison in the test log. Missing evidence or any mismatch blocks acceptance, even when every test passes. Never replace the baseline to clear a mismatch.

## Final review

1. Compare the combined changes with the request and relevant acceptance criteria. Check for unrelated edits, broken paths and conflicts between folder outputs.
2. Confirm that changed behavior has focused test evidence in the [log](testing/results.md). Check that unexpected differences are explained. Return unresolved problems to the responsible area and recheck corrections.
3. Before a GitHub push, run the [visitor checklist](testing/smoke-test.md). Present it for approval first if new or revised. During development, limit verification to affected behavior. Report what passed, failed or remains unverified.
4. Summarize the result and outstanding risks for the user. Review does not authorize publication.

## Commits and pull requests

Use short imperative subjects such as `Update portfolio project cards`. Summarize changes and verification, link relevant issues and include screenshots for visible layout changes.

## Response style

Use caveman-style smart brevity in replies. Lead with the answer. Short sentences. Plain words. No filler. Default to fewer words. Expand when the user asks or when clarity, risks, or decisions need more detail.

Default to plain English. Assume the reader has no technical background. If a term, abbreviation or phrase might be unfamiliar, end the reply with a short "Term index" that defines each one in everyday words. Omit the index when nothing needs explaining.
