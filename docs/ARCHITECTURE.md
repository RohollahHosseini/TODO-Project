# ARCHITECTURE.md

Read this instead of the source when you only need to know "where does X live".

## Shape
Static, client-only app. No server, no build, no dependencies. Open `index.html` (works from `file://`).
Scripts are classic `<script>` tags loaded in this order: `storage.js` → `ui.js` → `app.js`. Each exposes one global.

## Modules
| File | Global | Responsibility | Must NOT |
|---|---|---|---|
| `storage.js` | `TodoStore` | Item model, validation, pure list operations (`add/toggle/remove/update/clearDone/countActive`), `load/save` via `localStorage` key `todo-items-v1` | touch the DOM |
| `ui.js` | `TodoUI` | Build DOM for the list, footer (counter, filter buttons), inline editor, hint text | read/write storage, hold app state |
| `app.js` | — | Holds `items` and `state.filter`, handles events (submit, change, click, dblclick), calls store then re-renders | build DOM nodes directly |
| `index.html` | — | Static structure and element ids used by `ui.js`/`app.js` | contain logic |
| `styles.css` | — | RTL layout, responsive rules, states (`is-done`, `is-active`) | — |

## Data flow
user event → `app.js` handler → `TodoStore.*` (returns a new array) → `commit()` saves → `refresh()` → `TodoUI.render` + `renderFooter`.
All state changes go through `commit(nextItems)` in `app.js`.

## Item shape
`{ id: UUID string, title: string (1..200, trimmed), done: boolean, createdAt: ISO string }`

## Where to change what
- New data operation or validation rule → `storage.js` (+ a test in `tests/storage.test.js`)
- New visual element or DOM structure → `ui.js` (+ markup in `index.html`, style in `styles.css`)
- New user action → handler in `app.js`
- Anything affecting user-visible behaviour → add/adjust a check in `tests/e2e.test.js`

## Conventions
- User text goes into the DOM only via `textContent`.
- Event delegation on `#todo-list`; items are found by `data-id`.
- Each task's code sits in a block marked `// --- Txx: name ---`.

See also: `docs/FILEMAP.md` (every file in one line), `docs/decisions.md` (why it is this way).
