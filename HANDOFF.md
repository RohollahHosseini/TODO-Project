# HANDOFF.md

Update this file at the end of every working session. Keep it short and current.

## Status
- Spec: done (`TODO-spec.md`)
- `index.html`: not started

## Done
- (nothing yet)

## Decisions
- Single file `index.html`, no build step, no dependencies.
- Storage: `localStorage` only for v1.

## Next step
1. Create `index.html` with the UI skeleton (RTL, Persian): input at top, list in the middle, filter bar + counter at the bottom.
2. Then implement, in order: add, toggle done, delete, edit (double-click; Enter saves, Esc cancels), filters, remaining counter, clear completed, localStorage persistence.

## Acceptance checklist (from the spec)
- [ ] Reloading the page keeps the tasks.
- [ ] Empty or whitespace-only titles are rejected.
- [ ] Filters show the right list; the counter counts only active tasks.
- [ ] Editing: Enter saves, Esc cancels.

## Handoff prompt (paste into a new AI / account)
> Read `AGENTS.md`, `TODO-spec.md` and `HANDOFF.md` in this repo. Continue from "Next step" in `HANDOFF.md`. When you finish, update `HANDOFF.md` and commit.
