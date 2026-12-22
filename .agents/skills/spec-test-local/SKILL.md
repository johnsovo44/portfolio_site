---
name: spec-test-local
description: Draft requirements-based acceptance tests for human review, trace cases to requirements and guide focused correction cycles after approval. Use for specification testing or test-driven feature work.
---

# Specification testing

## Draft and pause

Identify the user outcome, constraints, exclusions and assumptions. Give the proposal a revision. Assign stable IDs to requirements and cases. Map each requirement to at least one observable Given–When–Then case. Include relevant failure paths and boundaries. Use existing project templates when available. Keep observed behavior separate from intended behavior.

Show the user the proposed requirements, assumptions, test steps and expected results. Ask for approval or revisions. Stop before implementing new behavior or executing proposed cases without explicit human approval. Record the decision, date, revision and scope. Reopen review for changed scope, criteria or scenarios. Never infer approval from existing code or earlier results.

## Freeze approved tests

Show the complete test file inventory and SHA-256 hashes alongside the proposed cases. Retain the human-reviewed revision and hashes separately from the tests. Include executable checks, fixtures and expected outputs that define the cases.

Approved specification tests are immutable throughout implementation. Any modification, including formatting, adding, moving or removing files, requires renewed human approval. Propose revisions separately. Pause affected work until approved. Never regenerate the approved baseline from changed files.

Compare paths and file hashes with the original approval before each run. Before accepting implementation, the root reviewer must independently repeat and log that comparison. Missing evidence, a changed inventory or a hash mismatch blocks acceptance regardless of test results.

## Verify approved work

Respect the authorization given. Test-only approval permits no production edits. Use isolated data and run only the approved affected cases. When possible, run each before implementation and verify the expected failure. If it already passes, check coverage and avoid needless changes. Report missing setup or unavailable tools as blocked.

For authorized implementation, make the smallest change that satisfies the requirement. Rerun affected cases under the same conditions. Refactor after passing and rerun. No new review is needed for unchanged approved reruns or in-scope corrections.

Log the revision, case ID, environment, expected and actual outcomes, diagnosis, correction and rerun result. Never bypass checks, hardcode test answers or weaken criteria. Reassess repeated identical failures immediately. After three unsuccessful corrections per case, pause the loop for reviewer reassessment. Continue only with a distinct justified approach within scope. Surface blockers, unrelated issues and decisions requiring human input.

Report coverage by requirement, including failed, blocked and unrun cases. Reserve broad visitor checks for release preparation. Approval of tests does not authorize publishing.
