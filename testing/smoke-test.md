# Pre-push visitor checklist

**Goal** — Can a visitor navigate, read and use the main controls? Run once before pushing. No source scan or full feature suite is needed.

Use a fresh browser profile with storage enabled. Start at the [homepage](../code/index.html). Record outcomes by check number in the [test log](results.md). Keep this checklist reusable.

## Phone · 375 px

- [ ] **1.** Open, close and reopen the menu. Choose Skills. The skills are readable and the page fits the screen.
- [ ] **2.** Tap View projects in the banner. Four cards appear in a single column. Tap the banner's Contact link and confirm the three contact options and placeholder notice are visible.

## Tablet · 768 px

- [ ] **3.** Check that About and Skills fit side by side and projects appear two per row. Press Record time and refresh. The same timestamp remains.

## Desktop · 1280 px

- [ ] **4.** Check that all four cards fit in one row. Tab through the homepage controls. Focus stays visible and Enter activates the selected section link.
- [ ] **5.** Open [Articles](../code/articles/index.html) directly. Open two stories, close the first and refresh. Recently Read still names the second. Use the portfolio name to return home.

At each width, check both pages for clipped text, unreachable controls or sideways scrolling. For script or asset changes, note loading or console errors during the same walkthrough.

**Decision** — Mark the run passed only when all checks pass. Record failed or blocked steps with the actual outcome and browser width. Resolve issues that prevent a visitor from completing a task and repeat affected steps before pushing.

**Known limits** — The homepage has no link to Articles. A direct visit tests reading but leaves discovery unverified. Contact details are placeholders, so this check cannot confirm delivery.
