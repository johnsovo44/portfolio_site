---
name: house-style
description: Add beginner-friendly comments and apply language-specific coding conventions from awesome-guidelines to explicitly selected files. Use for /house-style or requests for this combined editing pass.
---

# House style

Inspect and edit only files explicitly named or attached by the user. If the selection is missing or ambiguous, ask for exact paths before inspecting code. Do not scan the repository, follow imports, open adjacent configuration, or run project-wide tools.

Identify each language, including embedded scripts and styles. Consult the matching section of [awesome-guidelines](https://github.com/Kristories/awesome-guidelines) and follow the relevant guide links. When several guides apply, choose one compatible with the project instructions already supplied and the selected code. Honor explicit project rules where they conflict. If a guide is missing or inaccessible, preserve the existing style for unverified points and report the gap.

Apply safe convention fixes such as indentation, spacing, and local naming. Preserve behavior, public names, cross-file references, and tool directives. Skip changes that require inspecting or modifying other files.

Write short comments in the language's native syntax for someone who has never programmed. Explain the purpose of each meaningful block, what changes, and why surprising steps matter. Use familiar words and concrete examples. For example, above a template copy, write "Make a fresh card for each project so changing one title leaves the others alone." Avoid restating every line or guessing intent. Keep useful existing explanations. If the format forbids comments, explain it in the response instead.

Review only the selected files for accidental behavior changes and invalid comment placement. Use file-scoped checks when available. Summarize the edits, link the guides used, and flag skipped fixes or verification limits.