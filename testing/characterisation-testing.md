# Characterisation testing

A characterisation test records what the software does today. Before changing the code, try a task and write down what happened. After the change, start from the same conditions and repeat it. A match gives evidence that the tested behavior survived the change. An existing bug can also match, so record suspected bugs separately.

## Example from Recently Read

Open [the articles page](../code/articles/index.html) directly in a fresh Chrome profile. Use the same browser and URL for both runs. Start with both stories closed. For the second column of results, use a separate fresh session where access to local storage is denied before the page loads. Keep JavaScript enabled.

The table records the text observed under **Recently Read** in Chrome. The blocked run simulated a browser throwing an error when the page accessed local storage.

| Action, in order | Storage available | Storage blocked |
| --- | --- | --- |
| Load the page | No articles opened yet. | No articles opened yet. |
| Open the first story | The Case of the Duplicate Orders | The Case of the Duplicate Orders |
| Open the second story | The Customers Missing From the Report | The Customers Missing From the Report |
| Close the first story | The Customers Missing From the Report | The Customers Missing From the Report |
| Reload | The Customers Missing From the Report | No articles opened yet. |

Closing the first story while the second is open catches a subtle mistake. If closing a story counted as reading it, the first title would reappear. Closing only the most recently opened story could hide that mistake.

## Compare a change

Record the revision, any uncommitted changes, browser, and starting state for each run. Repeat the sequence from a fresh session after the edit. For each difference, note the action, earlier result, new result, and whether the change was requested. Mark skipped cases as unverified. Keep the original observations until any unexpected differences are explained.
