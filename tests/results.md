# Browser test log

Append a row after each run. Include the date, revision or working state, browser and width, checks performed, outcome, and any unexpected behavior. Use Pass, Fail, Blocked or Not run. A partial run covers only the steps listed.

| Date | Version and environment | Checks | Result and observations |
| --- | --- | --- | --- |
| 2026-12-22 | Local working copy after adding Record time, Chrome 375 px | [Record time](features/record-time.md), initial state, click, Enter, reload with storage, blocked-storage message | Pass for listed checks. Reload after blocked storage was not asserted. |

The earlier [Recently Read observations](../docs/testing/characterisation-testing.md) are a separate baseline. For each [visitor checklist](smoke-test.md) run, include the check numbers and note any skipped widths.
