# HANDOFF.md

Short, current summary for whoever (agent or account) picks this up next. The task board lives in `TASKS.md`; this file holds decisions and a log. Update the Log only when merging a task, to avoid conflicts.

## Status
- Spec: done (`TODO-spec.md`)
- Workflow and task board: set up (`AGENTS.md`, `TASKS.md`)
- Code: v1 complete (T01–T08 done). Documentation: README added (T09 done). Tooling: tests, `check.sh`, file map and AI-usage rules (T10, in review). Open `index.html` in a browser; no build needed.

## Decisions
- No build step, no dependencies. Plain `index.html` + `styles.css` + `storage.js` + `ui.js` + `app.js`, loaded with classic `<script>` tags (ES modules do not work from `file://`).
- The spec originally said "everything in one `index.html`". The owner approved splitting into the files above so parallel tasks conflict less.
- Storage: `localStorage` only for v1, key `todo-items-v1`.
- One task = one branch = one PR; a different account/agent reviews; tasks are claimed via `TASKS.md` (with a timestamp; claims stale after 24 h).
- `./check.sh` is the only definition of "done". Full method (Persian): `docs/WORKFLOW.md`. Why-decisions: `docs/decisions.md`.

## Next step
Merge T10 after review. Then v1 is finished; further work (Dataverse sync, due dates, priorities) needs owner-approved tasks in `TASKS.md`.

## Acceptance checklist (from the spec; verified in T08 with automated Chromium checks, mobile 360px and desktop 1280px)
- [x] Reloading the page keeps the tasks.
- [x] Empty or whitespace-only titles are rejected.
- [x] Filters show the right list; the counter counts only active tasks.
- [x] Editing: Enter saves, Esc cancels.

## Open questions (agents: write here instead of guessing; owner: answer and delete)
- `file1` in the repo root is unexplained (created before the project setup). Owner: keep or delete?

## Log (append one line per merged task, newest last)
- 2026-12-19 — Repo structure, workflow and task board created.
- 2026-12-20 — T01 (skeleton) and T02 (data layer) merged.
- 2026-12-20 — T03 (render list and add task) merged.
- 2026-12-20 — T04 (toggle done and delete) merged.
- 2026-12-20 — T05 (edit title (double-click, Enter/Esc)) merged.
- 2026-12-20 — T06 (filters and remaining counter) merged.
- 2026-12-20 — T07 (clear completed) merged.
- 2026-12-20 — T08 (responsive polish and final acceptance check) merged.
- 2026-12-20 — T09 (project README documentation) merged.

## Handoff prompt
See `docs/prompts.md` (start, takeover, review, early-stop prompts).
