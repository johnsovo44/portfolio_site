# Vonn's Data Analytics Portfolio

This static portfolio is meant to showcase my ability to use AI to develop a project. It also introduces my approach to data analysis, from cleaning and exploring datasets to presenting findings through charts and dashboards. The homepage lists current skills and tools Vonn is learning.

The site is a work in progress. The four project cards display “Coming Soon,” and the contact links still use placeholder destinations.

## Preview locally

Open [index.html](index.html) in a browser. No package installation or build step is required.

For an HTTP preview, run the following command from the repository root with Python 3 installed.

```sh
python -m http.server 8000
```

Visit the [portfolio](http://localhost:8000/) or the separate [articles page](http://localhost:8000/articles/). Press Ctrl+C in the terminal to stop the server.

An internet connection is needed to load Bootstrap 5.3.9 from jsDelivr and the Geist fonts from Google Fonts. Enable JavaScript for the project grid and collapsible navigation.

## Update the site

| Change | Where to edit |
| --- | --- |
| Bio, skills, or contact links | Edit the corresponding section in [index.html](index.html). |
| Project cards | Add titles to `projectTitles` in [index.html](index.html). The inline script clones the `#project-card` template once per title. Edit the template to change the layout of every card. |
| Colors, typography, or keyboard focus | Update [css/style.css](css/style.css). |
| Articles | See [articles/index.html](articles/index.html) and its scripts in [articles/](articles/). |

## Contributing

Follow the [repository guidelines](AGENTS.md) for formatting and naming. Write comments that help someone new to the language understand why the code works the way it does.

The repository includes a [house-style-local skill](.agents/skills/house-style-local/SKILL.md) for adding beginner-friendly comments and applying language conventions. In Codex, select `$house-style-local` and list the files to edit. In clients that support slash shortcuts, try the following request.

```text
/house-style-local index.html css/style.css
```

Only the listed files are in scope. The skill preserves pinned dependencies, platform compatibility, and protected code. You can name extra sections to leave untouched in your request.

## Check changes

The project uses manual browser checks. At phone, tablet, and desktop widths, verify that the project grid shows one, two, and four columns respectively without horizontal scrolling. Test the navigation links, both homepage buttons, and the mobile menu. Tab through the page to check that focus stays visible. After changing scripts or assets, check the browser console and Network panel for errors.
