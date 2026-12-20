# TODO Project

A lightweight, Persian-language (RTL) single-page TODO application for managing everyday tasks. The current v1 runs entirely in the browser: it has no backend, build step, package manager, or third-party runtime dependencies.

## Features

- Add a task using the Enter key or the **افزودن** button.
- Mark tasks as completed or active.
- Edit a task title by double-clicking it; press Enter to save or Escape to cancel.
- Delete individual tasks.
- Filter the list by all, active, or completed tasks.
- Show the number of remaining (active) tasks.
- Remove all completed tasks.
- Persist tasks in the browser's `localStorage`.
- Persian UI, right-to-left layout, and responsive styling for mobile and desktop.

## Getting started

No installation or build is required.

1. Clone or download this repository.
2. Open `index.html` directly in a modern browser.

The app uses classic script tags and is intended to work from `file://` as well as when served by a static web server.

## Project structure

| File | Responsibility |
|---|---|
| `index.html` | Page structure, Persian document language, RTL direction, and script loading. |
| `styles.css` | Visual styling, layout, focus states, and responsive behavior. |
| `storage.js` | Data operations and persistence through the `TodoStore` global; contains no DOM code. |
| `ui.js` | DOM rendering and UI helpers exposed through the `TodoUI` global. |
| `app.js` | Application state, event handling, filtering, and coordination between the store and UI. |
| `TODO-spec.md` | Product requirements and acceptance criteria (Persian). |
| `AGENTS.md` | Required workflow and instructions for AI coding agents. |
| `TASKS.md` | Task board, ownership, dependencies, and acceptance criteria. |
| `HANDOFF.md` | Current project status, decisions, open questions, and task log. |
| `check.sh`, `tests/` | One verification command (`./check.sh`): syntax, structure, secret scan, unit tests, browser tests, file map. |
| `docs/` | `WORKFLOW.md` (full method, Persian), `ARCHITECTURE.md`, `FILEMAP.md`, `decisions.md`, `prompts.md`, `TASKS-ARCHIVE.md`. |
| `CLAUDE.md`, `GEMINI.md` | One-line pointers to `AGENTS.md` for tools that look for these names. |
| `README.md` | This file. |

### Runtime flow

The scripts are loaded in this order: `storage.js`, `ui.js`, then `app.js`.

- **TodoStore** validates titles and performs data operations. Functions such as add, toggle, update, remove, and clear return updated arrays.
- **TodoUI** creates and updates DOM elements. User-provided task titles are assigned with `textContent`, not interpreted as HTML.
- **app.js** owns the in-memory task list and current filter, handles user events, saves changes, and refreshes the UI.

This intentionally small separation is sufficient for the current client-only application; it does not introduce a framework or a build pipeline.

## Data model and persistence

Each task is stored with this shape:

| Field | Type | Description |
|---|---|---|
| `id` | string (UUID) | Unique task identifier. |
| `title` | string | Required, trimmed title with a maximum length of 200 characters. |
| `done` | boolean | Whether the task is completed. |
| `createdAt` | ISO date-time string | Task creation timestamp. |

Tasks are saved in browser `localStorage` under the key:

```text
todo-items-v1
```

Data is local to the browser profile and origin (or local-file context). It is not synchronized between devices or users. Clearing browser storage may remove saved tasks. The loader handles missing or malformed stored JSON by returning an empty list.

## Development and contribution

Run `./check.sh` before every pull request (browser tests need Playwright; without it they are skipped). The complete method is explained in [docs/WORKFLOW.md](docs/WORKFLOW.md).

Before making changes, read these files in order:

1. [TODO-spec.md](TODO-spec.md) — product requirements.
2. [TASKS.md](TASKS.md) — task status, dependencies, and allowed file scope.
3. [HANDOFF.md](HANDOFF.md) — current status, decisions, open questions.
4. [AGENTS.md](AGENTS.md) — mandatory collaboration workflow.

The repository workflow is one task per branch and pull request. Claim an available task in `TASKS.md` before implementation, stay within the task's allowed file scope, verify its acceptance criteria, and open a pull request. A different account or agent should review the pull request. Do not merge your own pull request unless the repository owner explicitly approves it.

Keep the application dependency-free and preserve the Persian RTL experience unless the owner approves a change to the specification.

## Scope and future work

The following are **not implemented in v1**:

- Dataverse synchronization or any remote API integration.
- Due dates.
- Task priorities.
- Backend, authentication, multi-user collaboration, or cross-device synchronization.

The product specification lists Dataverse synchronization, due dates, and priorities as possible next steps. These should be introduced through explicitly approved tasks rather than silently added to the current v1 scope.

## License

No license is currently specified in this repository. All rights remain with the respective copyright holder unless a license is added.
