# Specification testing

A specification describes what a visitor should experience. A [characterisation test](characterisation-testing.md) records what happens today. If they differ, report the difference and check the approved intent.

## Prepare a review

1. Copy the [planning template](../planning/specifications/template.md) and give the feature a revision. Identify assumptions and exclusions.
2. Create or update its file in [features/](features/). Give each case an ID, a requirement ID, starting conditions (Given), an action (When) and a measurable outcome (Then). Link both files and list the cases in the [index](README.md).
3. Show the complete proposal to the user. Ask which cases they approve and whether approval covers testing alone or implementation too. Save their decision in the specification. Keep changed cases in draft until reviewed again.

See [Record time requirements](../planning/specifications/record-time.md) and [their five test cases](features/record-time.md). These drafts describe an existing feature. Earlier observations remain historical evidence.

## Verify approved tests

Before requesting approval, list every file defining the proposed cases, including fixtures, executable checks and expected outputs. From the repository root, run this PowerShell command for each path. Include the paths and hashes in the review message and the specification's revision history. Keep approval notes and results outside the frozen files.

```powershell
Get-FileHash -Algorithm SHA256 -LiteralPath 'testing/features/record-time.md'
```

Once approved, tests are immutable during implementation. Any change, even formatting, requires renewed human approval. Propose revisions separately and retain the original evidence.

Before each run, compare the complete set of files actually used with the approved list. Check for additions, removals, substitutions and renames. For each approved path, use the hash from the original human review. For example, in PowerShell:

```powershell
$expected = Read-Host 'SHA-256 from the approved review'
$actual = Get-FileHash -Algorithm SHA256 -LiteralPath 'testing/features/record-time.md' -ErrorAction Stop
if ($expected -notmatch '^[0-9a-fA-F]{64}$' -or $actual.Hash -ne $expected) {
    throw 'Test integrity check failed. Pause affected work.'
}
```

The root reviewer independently repeats both checks before accepting implementation. Log the revision, paths, expected and actual hashes, and verdict in [results.md](results.md). Missing approval evidence or any mismatch blocks acceptance. Investigate the discrepancy and obtain renewed approval for any modification. Never substitute a new hash to make the comparison pass.

## Run an approved case

| Stage | Action |
| --- | --- |
| Red | Run the case before changing code when feasible. Confirm it fails for the expected reason. If it passes, verify the assertion and avoid unnecessary edits. |
| Green | If implementation is authorized, correct the cause and repeat the affected checks with the same setup. |
| Refactor | Simplify only where useful. Repeat the passing checks and investigate any regression. |

Record each attempt in the [log](results.md). A missing prerequisite is a blocker. An unclear expectation goes back to the human reviewer. For a repeated failure or three unsuccessful corrections to one case, pause for root review before spending more attempts. Keep unrelated problems separate.

Report the status of every requirement. A skipped case is unverified. Reserve the [visitor checklist](smoke-test.md) for release preparation.
