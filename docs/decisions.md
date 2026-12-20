# decisions.md

Short record of decisions (ADR style). Add a new entry when a decision is hard to guess from the code. Do not rewrite old entries; supersede them.

## D1 — Split into several files (2026-12-19)
The spec first said everything in one `index.html`. Split into `index.html`, `styles.css`, `storage.js`, `ui.js`, `app.js` so parallel tasks edit different files and merge cleanly. Approved by the owner.

## D2 — Classic scripts, no ES modules (2026-12-19)
ES modules do not load from `file://`. The app must open by double-clicking `index.html`.

## D3 — `localStorage` only for v1 (2026-12-19)
Key `todo-items-v1`. No backend. Dataverse sync is a later, owner-approved task.

## D4 — Git is the project memory (2026-12-19/20)
State lives in files (`HANDOFF.md`, `TASKS.md`, `docs/`), not in any AI's chat. Any agent/account can continue from a fresh clone. No database or plugin is needed.

## D5 — Task claims live on `main` (2026-12-19)
A rejected push of the claim commit is the lock. If `main` is ever branch-protected, move claims to a dedicated `claims` branch and update `AGENTS.md` §3.

## D6 — One verification command (2026-12-20)
`./check.sh` is the only definition of "done". The unit tests have no dependencies; the browser tests need Playwright and are skipped (not failed) when it is missing. Playwright is a dev-only tool, never a runtime dependency.

## D7 — Agents must not guess (2026-12-20)
Ambiguity, new dependencies or architecture changes stop the task and become an "Open question" in `HANDOFF.md` for the owner.
