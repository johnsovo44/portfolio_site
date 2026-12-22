# Record time · revision 1

**Status** — Draft for an existing feature. No approval recorded.

The visitor wants to record the last time they pressed a button. The proposed scope is one browser, with no account, server or history of earlier presses. Local display, keyboard support, persistence and storage fallback are assumptions for review.

| Requirement | Observable outcome | [Test cases](../../testing/features/record-time.md) |
| --- | --- | --- |
| RT-01 | A fresh visitor sees an empty state, then the current local date and time after pressing the button. | ST-01, ST-02 |
| RT-02 | A keyboard press replaces the previous time. | ST-03 |
| RT-03 | The latest time survives a reload when storage works. | ST-04 |
| RT-04 | With storage blocked, recording works for this visit only. | ST-05 |

## Draft test inventory

Verify this fingerprint again when presenting the cases for approval.

| Revision | Repository-relative test path | SHA-256 |
| --- | --- | --- |
| 1 | `testing/features/record-time.md` | `D29C662B29EAC93CE206850ADF22F290FE2C57149D72BD3F4729425171CAC0CC` |

## Decision history

| Revision | Date | Human decision | Approved cases and permitted work |
| --- | --- | --- | --- |
| 1 | Pending | Awaiting review | None |
