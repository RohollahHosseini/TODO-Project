# TASKS.md — task board

Single source of truth for who is doing what. Read the protocol in `AGENTS.md` before touching this file.

Status values: `todo` → `in-progress` → `review` → `done`
Owner: the account/agent name that claimed the task (e.g. `account-A`, `account-B`). Empty while `todo`.

## Board

| ID  | Title | Status | Owner | Depends on | Files you may touch |
|-----|-------|--------|-------|------------|---------------------|
| T01 | HTML skeleton + base CSS (RTL, Persian) | done | claude | — | `index.html`, `styles.css` |
| T02 | Data layer: `TodoStore` (load/save/validate/add/toggle/remove/update/clearDone/countActive) | done | claude | — | `storage.js` |
| T03 | Wiring + render list + add task (Enter / «افزودن»), reject empty titles | done | claude | T01, T02 | `app.js`, `ui.js`, `index.html` (script tags only) |
| T04 | Toggle done + delete | done | claude | T03 | `ui.js`, `app.js`, `styles.css` |
| T05 | Edit title (double-click; Enter saves, Esc cancels) | done | claude | T03 | `ui.js`, `app.js`, `styles.css` |
| T06 | Filters (all / active / done) + remaining counter | done | claude | T04 | `ui.js`, `app.js`, `styles.css` |
| T07 | Clear all completed | done | claude | T04 | `ui.js`, `app.js`, `styles.css` |
| T08 | Responsive polish + final run of the acceptance checklist | done | claude | T05, T06, T07 | `styles.css` (+ small fixes anywhere, noted in the PR) |
| T09 | Add project README documentation | done | ChatGPT | T08 | `README.md` |
| T10 | Tests, check.sh, file map, AI-usage rules and full workflow docs | in-progress | claude | T09 | `tests/`, `scripts/`, `docs/`, `check.sh`, `AGENTS.md`, `TASKS.md`, `HANDOFF.md`, `README.md`, `CLAUDE.md`, `GEMINI.md`, `.github/`, `.editorconfig`, `.gitignore` |

T01 and T02 are independent: two accounts can take them at the same time.
T05, T06 and T07 can run in parallel after their dependencies are `done`.

## Task details and acceptance criteria

### T01 — Skeleton + base CSS
- `index.html`: `<html lang="fa" dir="rtl">`, input + add button at the top, an empty list container, a footer with filter buttons and a counter. Load scripts in this order with classic `<script>` tags (no ES modules, so it works from `file://`): `storage.js`, `ui.js`, `app.js`.
- `styles.css`: clean RTL layout, readable on mobile and desktop.
- Done when: opening `index.html` shows the empty layout correctly (missing script files may 404 until T02/T03 land; that is fine).

### T02 — Data layer (`storage.js`)
- Expose a global `TodoStore` with: `load()`, `save(items)`, `validateTitle(raw)` (trim; required; max 200 chars; returns `{ok, value|error}`), `add(items, title)`, `toggle(items, id)`, `remove(items, id)`, `update(items, id, title)`, `clearDone(items)`, `countActive(items)`.
- Item shape: `{ id, title, done, createdAt }` — `id` via `crypto.randomUUID()` with a fallback, `createdAt` as ISO string.
- Storage key: `todo-items-v1` in `localStorage`. `load()` must survive missing or corrupt data (return `[]`).
- Functions are pure where possible (return a new array), and contain no DOM code.
- Done when: the behaviors above are verified (e.g. a tiny `console.assert` snippet in the PR description or a scratch HTML page that is not committed).

### T03 — Wiring + add
- `ui.js`: a `render(items, state)` function that draws the list. `app.js`: loads items, handles add (Enter and button), saves, re-renders.
- Empty or whitespace-only titles are rejected (show a short Persian hint).
- Done when: adding works and survives a page reload.

### T04 — Toggle + delete
- Checkbox toggles `done`; a delete button removes the item; both persist.

### T05 — Edit
- Double-click a title to edit; Enter saves (validated), Esc cancels and restores the old title.

### T06 — Filters + counter
- Buttons: همه / فعال / انجام‌شده. The counter shows only the number of active tasks.

### T07 — Clear completed
- A button removes every done item; persists.

### T08 — Polish + final check
- Verify layout on a narrow (≈360px) and a wide viewport.
- Walk through every item in the acceptance checklist in `HANDOFF.md`, fix small issues, and tick the boxes.

### T09 — Add project README
- Add a root-level `README.md` describing the current v1 app, features, architecture, file structure, local run instructions, data model, and explicitly out-of-scope/future features.
- Keep all statements consistent with the current source and spec; do not claim Dataverse sync is implemented.
- Done when: the README is accurate, self-contained, and its links/commands match this repository.

## Adding a task
Append a new row (next free ID) with status `todo`. Do not renumber existing tasks.
