# TASKS.md — task board

Single source of truth for who is doing what. Protocol: `AGENTS.md` §3–§5. Finished tasks live in `docs/TASKS-ARCHIVE.md` (T01–T09).

Status: `todo` → `in-progress` → `review` → `done`.
Claimed: UTC time of the claim (`date -u +%Y-%m-%dT%H:%MZ`). A claim older than 24 h with no new commits on its branch is stale and may be taken over (`AGENTS.md` §4).
Difficulty: `easy` (any model) · `medium` · `hard` (architecture, tricky logic, reviews: use your strongest model).

## Board

| ID  | Title | Status | Owner | Claimed | Difficulty | Depends on | Files you may touch |
|-----|-------|--------|-------|---------|------------|------------|---------------------|
| T10 | Tests, `check.sh`, file map, AI-usage rules, full workflow docs | review | claude | 2026-12-20T17:35Z | medium | T09 | `tests/`, `scripts/`, `docs/`, `check.sh`, `AGENTS.md`, `TASKS.md`, `HANDOFF.md`, `README.md`, `CLAUDE.md`, `GEMINI.md`, `.github/`, `.editorconfig`, `.gitignore` |

## Notes
- (per-task notes: progress, takeover info, questions. Delete a note when its task is `done`.)

## Task details
Only open tasks are described here. Each needs: goal, files, acceptance criteria, difficulty.

### T10 — Tests, tooling, AI-usage rules
- Add `tests/` (unit + browser), `check.sh`, `scripts/filemap.js` + `docs/FILEMAP.md`.
- Rewrite `AGENTS.md`; add `CLAUDE.md`, `GEMINI.md`, `.editorconfig`, `.gitignore`, PR template.
- Add `docs/WORKFLOW.md` (full method, Persian), `docs/ARCHITECTURE.md`, `docs/decisions.md`, `docs/prompts.md`.
- Done when: `./check.sh` prints `CHECK PASSED`, and another agent/owner has reviewed the PR.

## Adding a task
Append a row with the next free ID, status `todo`, a difficulty, and a details section. Agents may only *propose* tasks (put `proposed` in Notes); the owner approves them.
