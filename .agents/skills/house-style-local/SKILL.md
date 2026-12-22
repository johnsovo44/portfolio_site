---
name: house-style-local
description: Add beginner-friendly comments and apply language-specific coding conventions from awesome-guidelines to explicitly selected files. Use for /house-style-local or requests for this combined editing pass.
---

# House style

Inspect and edit only files explicitly named or attached by the user. If the selection is missing or ambiguous, ask for exact paths before inspecting code. Do not scan the repository, follow imports, open adjacent configuration, or run project-wide tools.

Identify each language, including embedded scripts and styles. Consult the matching section of [awesome-guidelines](https://github.com/Kristories/awesome-guidelines) and follow the relevant guide links. When several guides apply, choose one compatible with the project instructions already supplied and the selected code. Honor explicit project rules where they conflict. If a guide is missing or inaccessible, preserve the existing style for unverified points and report the gap.

## Protect project requirements

Before editing, identify constraints from the user's request, already supplied project instructions, and selected files. These take priority over outside style advice. Selecting a file does not authorize changing protected content.

- Keep dependency pins, lockfiles, versioned URLs, and integrity hashes intact. Do not install, upgrade, or replace dependencies during a style pass.
- Respect supported browsers, runtimes, operating systems, and build or hosting limits. Keep compatibility workarounds and fallbacks. Avoid syntax or APIs that would raise the minimum supported version.
- Leave generated or vendored code, marked read-only regions, tool directives, and anything the user or project identifies as off-limits untouched. Preserve public names, data formats, and identifiers used by other files.

If a proposed edit might violate a constraint or needs evidence from another file, skip that edit, continue with safe changes, and report the uncertainty. Do not expand the inspection scope.

## Apply and check edits

Before an edit that could affect behavior, use [characterisation-test-local](../characterisation-test-local/SKILL.md) to capture a baseline and repeat the checks afterward. Keep the original file scope. If you cannot verify a risky edit within that scope, skip it and explain why.

Apply safe convention fixes such as indentation, spacing, and local naming. Preserve behavior. Compare the final changes against the identified constraints and undo any of your edits that conflict.

Write short comments in the language's native syntax for someone who has never programmed. Explain the purpose of each meaningful block, what changes, and why surprising steps matter. Use familiar words and concrete examples. For example, above a template copy, write "Make a fresh card for each project so changing one title leaves the others alone." Avoid restating every line or guessing intent. Keep useful existing explanations. If the format forbids comments, explain it in the response instead.

Review only the selected files for accidental behavior changes and invalid comment placement. Use file-scoped checks when available. Summarize the edits, link the guides used, and flag skipped fixes or verification limits.
