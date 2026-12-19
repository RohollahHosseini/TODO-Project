# AGENTS.md

Instructions for any AI coding agent working on this repo (Claude, Gemini, Codex, Copilot, Aider, Cursor, ...). Several accounts/agents may work here in parallel, so the workflow below is mandatory.

## Read first, every session
1. `TODO-spec.md` — the source of truth for what to build (written in Persian).
2. `TASKS.md` — the task board: what is done, claimed, and available.
3. `HANDOFF.md` — current status, decisions, and a short log.

## Project
A single-page Persian (RTL) TODO web app. No server, no build step, no dependencies.
Files (plain classic `<script>` tags, no ES modules, so it opens from `file://`):
- `index.html` — structure
- `styles.css` — look, RTL, responsive
- `storage.js` — data layer (`TodoStore`, no DOM code)
- `ui.js` — rendering
- `app.js` — wiring and event handling

## Workflow (one task = one branch = one PR)
1. **Sync:** `git pull --rebase origin main`.
2. **Pick:** the first task in `TASKS.md` with status `todo` whose dependencies are all `done`.
3. **Claim:** in `TASKS.md` set the status to `in-progress` and put your account/agent name in Owner. Commit only that change to `main` and push (`claim T03`).
   If the push is rejected, someone else changed the board first: `git pull --rebase`, re-read `TASKS.md`, and pick another task. Never work on a task you did not successfully claim.
4. **Branch:** `git switch -c task/T03-short-name`. Work only on that task.
5. **Stay in scope:** touch only the files listed for your task. No refactors, renames, or style changes outside it. If you find a bug or have an idea, add a new `todo` row in `TASKS.md` instead of fixing it silently.
6. **Own your section:** put your code in clearly named functions/blocks (e.g. `// --- T05: edit ---`) so parallel tasks that share `ui.js`/`app.js` merge cleanly.
7. **Verify:** check your task's acceptance criteria in `TASKS.md` plus any criteria in `HANDOFF.md` that apply.
8. **Rebase and PR:** `git fetch origin && git rebase origin/main`, push the branch, open a PR titled `T03: <title>`. In the description: what changed, how you verified it, any decision worth recording. Set the task to `review` in `TASKS.md` (on the branch).
9. **Review:** a *different* account/agent reviews the PR against the acceptance criteria. Do not merge your own PR unless the owner (the human) says so.
10. **Merge:** after approval, merge to `main`, set the task to `done`, and add one line to the Log in `HANDOFF.md`.

Only these may be committed directly to `main`: task claims/status changes in `TASKS.md`, and the Log line in `HANDOFF.md` at merge time.

## Rules
- `TODO-spec.md` changes only via an explicit task approved by the human owner. Never "improve" the spec on your own.
- UI text is Persian and the layout is RTL; keep it responsive (mobile and desktop).
- Plain HTML/CSS/JS only: no frameworks, no external CDNs.
- Titles are required, trimmed, and at most 200 characters.
- Never commit secrets, tokens, or API keys.
- Commit small and often, with clear messages. Do not rewrite history on `main`.
- Never leave a claimed task abandoned: if you cannot finish, push your branch, set the task back to `todo` (or leave a note in `HANDOFF.md`), and say what remains.

## Out of scope for v1
Dataverse sync, due dates, priorities (see the "next steps" section of the spec).
