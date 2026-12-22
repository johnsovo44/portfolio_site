# Repository Guidelines

## Project Structure

- `index.html` contains the single-page portfolio, including the navigation, About, Skills, Projects, and Contact sections. Its inline JavaScript populates the project grid from an HTML template.
- `css/style.css` contains the site theme, Bootstrap overrides, and keyboard focus styles. Put local images in `images/` and reference them with relative paths.
- Bootstrap and Google Fonts load from external services. The project has no package manifest, build configuration, or automated test suite.

## Local Development

Open `index.html` directly in a browser. To preview over HTTP, run `python -m http.server 8000` from the repository root if Python is installed, then open `http://localhost:8000`. No dependency installation or build step is required. Use an internet connection to verify CDN-hosted styles, fonts, and the navbar script.

## Coding Style

Use four spaces for indentation in HTML, CSS, and JavaScript. Keep markup semantic and preserve the heading hierarchy. Use kebab-case for custom classes and element IDs, such as `skill-list` and `project-grid`, and camelCase for JavaScript variables, such as `projectTitles`. Reuse Bootstrap grid and utility classes for layout. Keep custom styles in `css/style.css` and update the project template and title list when changing the project grid. No formatter or linter is configured.

For conventions not covered here, consult the relevant language guide in [Awesome Guidelines](https://github.com/Kristories/awesome-guidelines). Write short comments that explain what a block accomplishes and why in terms a beginner can understand. Avoid repeating obvious steps.

When asked for a [house-style-local](.agents/skills/house-style-local/SKILL.md) pass, inspect and edit only the named files. Ask for paths if none are given. Preserve behavior, Bootstrap CDN versions and integrity hashes, direct browser loading without a build step, and IDs used by navigation or scripts. Leave protected sections untouched. Skip and report changes that require checking other files.

## Testing

During development, run only the [feature checks](tests/README.md) for the change and directly affected behavior. Add or update a test document in `tests/features/` for each new or changed feature and link it from the test index. Record actual outcomes and gaps in the [test log](tests/results.md) after each run.

Before pushing to GitHub, run the [visitor checklist](tests/smoke-test.md) across phone, tablet and desktop widths. Focus on observable behavior. A full code scan or exhaustive feature suite is unnecessary.

## Characterisation Testing

Before refactoring existing functionality, use [characterisation-test-local](.agents/skills/characterisation-test-local/SKILL.md) to record observable behavior and repeatable steps. Repeat the checks from the same starting state after edits. Preserve behavior unless a change was requested. Report suspected bugs separately and explain intentional differences. See the [Recently Read example](docs/testing/characterisation-testing.md).

## Commits and Pull Requests

This checkout has no Git history to establish a commit convention. Use short, imperative subjects such as `Update portfolio project cards`. In pull requests, summarize what changed and how you verified it, link the relevant issue when applicable, and include screenshots for visible layout changes.
