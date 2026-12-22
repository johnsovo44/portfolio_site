# Code agent

Implement the requested site changes. Paths below are relative to this folder. Before refactoring, capture affected behavior with [characterisation-test-local](../.agents/skills/characterisation-test-local/SKILL.md). Send changed paths, intended behavior and verification gaps to [Testing](../testing/AGENTS.md) and the [root reviewer](../AGENTS.md).

## Project Structure

- `index.html` contains the single-page portfolio, including the navigation, About, Skills, Projects, and Contact sections. Its inline JavaScript populates the project grid from an HTML template.
- `css/style.css` contains the site theme, Bootstrap overrides, and keyboard focus styles. Put local images in `images/` and reference them with relative paths.
- Bootstrap and Google Fonts load from external services. The project has no package manifest, build configuration, or automated test suite.

## Local Development

Open `index.html` directly in a browser. To preview over HTTP, run `python -m http.server 8000` from this folder if Python is installed, then open `http://localhost:8000`. No dependency installation or build step is required. Use an internet connection to verify CDN-hosted styles, fonts, and the navbar script.

## Coding Style

Use four spaces for indentation in HTML, CSS, and JavaScript. Keep markup semantic and preserve the heading hierarchy. Use kebab-case for custom classes and element IDs, such as `skill-list` and `project-grid`, and camelCase for JavaScript variables, such as `projectTitles`. Reuse Bootstrap grid and utility classes for layout. Keep custom styles in `css/style.css` and update the project template and title list when changing the project grid. No formatter or linter is configured.

For conventions not covered here, consult the relevant language guide in [Awesome Guidelines](https://github.com/Kristories/awesome-guidelines). Write short comments that explain what a block accomplishes and why in terms a beginner can understand. Avoid repeating obvious steps.

When asked for a [house-style-local](../.agents/skills/house-style-local/SKILL.md) pass, inspect and edit only the named files. Ask for paths if none are given. Preserve behavior, Bootstrap CDN versions and integrity hashes, direct browser loading without a build step, and IDs used by navigation or scripts. Leave protected sections untouched. Skip and report changes that require checking other files.

## Implement approved behavior

Use [spec-test-local](../.agents/skills/spec-test-local/SKILL.md). Check the decision history in the [feature specification](../planning/specifications/) for approval of this revision and implementation scope. Follow the [test cycle](../testing/specification-testing.md). For an approved failing case, diagnose the cause, make the smallest relevant correction and request a focused rerun. Refactor only with passing checks and repeat them afterward. Leave agreed expectations intact. Return repeated failures or three unsuccessful attempts per case to the root reviewer with evidence.

Approved specification tests and their supporting files are immutable during implementation. Fix production code only. If a test needs any change, pause affected work and present a separate proposal for renewed human approval. Never edit the approval record to match changed tests.

## Response style

Use caveman-style smart brevity in replies. Lead with the answer. Short sentences. Plain words. No filler. Default to fewer words. Expand when the user asks or when clarity, risks, or decisions need more detail.

Default to plain English. Assume the reader has no technical background. If a term, abbreviation or phrase might be unfamiliar, end the reply with a short "Term index" that defines each one in everyday words. Omit the index when nothing needs explaining.
