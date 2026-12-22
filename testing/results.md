# Browser test log

For specification runs, include the approved revision, requirement and case IDs, attempt number, expected versus actual result, diagnosis and correction. Append each rerun separately. Keep human decisions in the feature specification. Record the root reviewer's independent integrity verdict with the approved revision, file paths and expected and actual hashes.

Append a row after each run. Include the date, revision or working state, browser and width, checks performed, outcome, and any unexpected behavior. Use Pass, Fail, Blocked or Not run. A partial run covers only the steps listed.

| Date | Version and environment | Checks | Result and observations |
| --- | --- | --- | --- |
| 2026-12-22 | Local working copy after adding Record time, Chrome 375 px | [Record time](features/record-time.md), initial state, click, Enter, reload with storage, blocked-storage message | Pass for listed checks. Reload after blocked storage was not asserted. |
| 2026-12-22 | Working tree based on 5c1fb59, local files, Chrome 1280 × 720 | Folder migration, homepage redirect with query and fragment, cards, shared styles, article tracking and return navigation | Pass. Documentation links resolved and all five moved site files matched the original contents. Hosted URLs and smaller widths were outside this check. |

The earlier [Recently Read observations](characterisation-testing.md) are a separate baseline. For each [visitor checklist](smoke-test.md) run, include the check numbers and note any skipped widths.
