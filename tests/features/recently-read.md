# Recently Read

Open the articles page in a fresh browser profile. See the [recorded baseline](../../docs/testing/characterisation-testing.md) for exact titles.

| Step | Action | Expected result |
| --- | --- | --- |
| 1 | Open the first story, then the second. | Recently Read changes from the empty message to each selected title in turn. |
| 2 | Close the first story and reload. | The second title remains after both actions. |
| 3 | Repeat with storage blocked before page load. | Titles update during the visit. Reloading restores the empty message. |
