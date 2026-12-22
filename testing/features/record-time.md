# Record time

**Draft** — [Record time specification, revision 1](../../planning/specifications/record-time.md). Run ST-01 through ST-04 in order in a fresh browser profile with storage enabled. Use the same URL throughout.

| Case | Requirement | Given | When | Then |
| --- | --- | --- | --- | --- |
| ST-01 | RT-01 | No saved time | Open the homepage. | Last button press shows no recorded time. |
| ST-02 | RT-01 | The empty state | Press Record time. | The displayed local date and time match the device clock at the press, within two seconds. |
| ST-03 | RT-02 | A recorded time | Wait two seconds, focus the button and press Enter. | One newer time replaces the first. |
| ST-04 | RT-03 | The second time is visible | Reload the page. | The second time remains unchanged. |
| ST-05 | RT-04 | A separate fresh session with storage blocked before loading | Press Record time, observe the result, then reload. | The time appears with a visit-only notice. After reload the time is gone. |
