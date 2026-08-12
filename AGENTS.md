# AGENTS.md

## Cursor Cloud specific instructions

This repository is a **GitHub special/profile repository** (`roman4ikrz/roman4ikrz`). Its only
tracked content is `README.md`, which GitHub renders on the owner's profile page.

Key facts for future agents:

- There is **no application, service, database, build system, or test suite**. There are no
  package manifests or lockfiles (no `package.json`, `requirements.txt`, `Dockerfile`, etc.).
- There is **nothing to install** — no update/setup script is required. The mentions of Python,
  Django, Java, and C++ in `README.md` are biographical text, not project dependencies.
- The only "product" is the rendered `README.md`. To preview it locally exactly as GitHub would
  display it, render the Markdown with [`grip`](https://github.com/joeyespo/grip), e.g.
  `python3 -m grip README.md` (serves a live preview) or
  `python3 -m grip README.md --export /tmp/profile_readme.html` (exports static HTML). `grip`
  uses GitHub's rendering API, so it needs network access.
