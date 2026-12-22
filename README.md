# Vonn's Data Analytics Portfolio

This static portfolio is meant to showcase my ability to use AI to develop a project. It also introduces my approach to data analysis, from cleaning and exploring datasets to presenting findings through charts and dashboards. The homepage lists current skills and tools Vonn is learning.

The site is a work in progress. The four project cards display “Coming Soon,” and the contact links still use placeholder destinations.

## Repository layout

| Folder | Contents |
| --- | --- |
| [code/](code/AGENTS.md) | Homepage, articles, styles and site assets |
| [testing/](testing/README.md) | Feature checks, pre-push checklist and test results |
| [planning/](planning/current-plan.md) | Current plan and acceptance criteria |

The root [AGENTS.md](AGENTS.md) coordinates the three folder roles and final review. The root `index.html` forwards visitors to the homepage when serving the entire repository. For static hosting, publish `code/` as the site root when possible.

## Preview locally

Open [code/index.html](code/index.html) in a browser. No package installation or build step is required.

For an HTTP preview, run the following command from the repository root with Python 3 installed.

```sh
python -m http.server 8000 --directory code
```

Visit the [portfolio](http://localhost:8000/) or the separate [articles page](http://localhost:8000/articles/). Press Ctrl+C in the terminal to stop the server.

An internet connection is needed to load Bootstrap 5.3.9 from jsDelivr and the Geist fonts from Google Fonts. Enable JavaScript for the project grid and collapsible navigation.

## Update the site

| Change | Where to edit |
| --- | --- |
| Bio, skills, or contact links | Edit the corresponding section in [code/index.html](code/index.html). |
| Project cards | Add titles to `projectTitles` in [code/index.html](code/index.html). The inline script clones the `#project-card` template once per title. Edit the template to change the layout of every card. |
| Colors, typography, or keyboard focus | Update [code/css/style.css](code/css/style.css). |
| Articles | See [code/articles/index.html](code/articles/index.html) and its scripts in [code/articles/](code/articles/). |

## Contributing

Follow the [repository guidelines](AGENTS.md) for formatting and naming. Write comments that help someone new to the language understand why the code works the way it does.

The repository includes a [house-style-local skill](.agents/skills/house-style-local/SKILL.md) for adding beginner-friendly comments and applying language conventions. In Codex, select `$house-style-local` and list the files to edit. In clients that support slash shortcuts, try the following request.

```text
/house-style-local code/index.html code/css/style.css
```

Only the listed files are in scope. The skill preserves pinned dependencies, platform compatibility, and protected code. You can name extra sections to leave untouched in your request.

## Check changes

Use [spec-test-local](.agents/skills/spec-test-local/SKILL.md) to draft [specification tests](testing/specification-testing.md) before implementing a feature. Review the proposed requirements and cases before approving work.

```text
$spec-test-local Draft tests for a Clear time button. Show the assumptions
and Given–When–Then cases for review. Stop before coding or running tests.
```

Before refactoring, use [characterisation-test-local](.agents/skills/characterisation-test-local/SKILL.md) to capture the current behavior. Try this request in Codex.

```text
$characterisation-test-local Record a baseline for Recently Read in code/articles/index.html,
code/articles/articles.js and code/articles/reading.js. Check opening, closing and reloading
with storage available and blocked. Leave the code unchanged.
```

The [characterisation testing guide](testing/characterisation-testing.md) includes the observed results and steps to repeat after a change.

During development, choose the relevant [feature tests](testing/README.md). Before pushing to GitHub, walk through the [five visitor checks](testing/smoke-test.md). Save outcomes in the [test log](testing/results.md).
