# Portfolio Articles and Recently Read

## Implementation

- Add an Articles page with the shared Bootstrap theme and responsive navigation. Link it from the homepage and provide a link back to the portfolio.
- Keep four fictional, two-sentence articles in `code/articles/articles.js`. Give each article a unique ID. Preserve IDs when editing articles and assign new IDs to replacements.
- Render the articles as native expandable cards that start collapsed. Opening or reopening a card updates Recently Read with its title. Closing a card leaves the latest title in place.
- Store the latest article ID in `localStorage` and resolve it against the current articles on load. Clear deleted or invalid IDs when storage is writable and display “No articles opened yet.” Continue tracking during the current page visit when storage is unavailable.
- Show “No articles available” when the collection is empty and clear any stale reading entry.

## Verification

- Check navigation both ways, four articles with two sentences each, phone and desktop layouts, and keyboard operation with visible focus.
- Open two articles, close the second, and reload. Verify that the second title persists. Reopen the first and verify that it becomes the latest.
- Rename the latest article and reload to see its new title. Delete it, verify that Recently Read resets, and open a remaining article to confirm that tracking resumes.
- Check fresh and invalid storage, an empty collection, and blocked storage. Use the local HTTP preview for persistence checks.
