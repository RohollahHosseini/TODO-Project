# AGENTS.md

Instructions for any AI coding agent working on this repo (Claude, Gemini, Codex, Copilot, Aider, Cursor, ...).

## Read first, every session
1. `TODO-spec.md` — the source of truth for what to build (written in Persian).
2. `HANDOFF.md` — current status, decisions made, and the next step.

## Project
A single-page Persian (RTL) TODO web app. No server, no build step.
All code lives in one file: `index.html` (HTML + CSS + JavaScript). Data persists in `localStorage`.

## Rules
- Follow `TODO-spec.md`. If you must deviate, record why in `HANDOFF.md`.
- UI text is Persian and the layout is RTL; keep it responsive (mobile and desktop).
- Keep it dependency-free: plain HTML/CSS/JS, no frameworks, no external CDNs.
- Validate input: titles are required, trimmed, and at most 200 characters.
- Work in small steps. After each step, make sure the acceptance criteria that apply still hold, then commit.
- Never commit secrets, tokens, or API keys.

## End of every session
Update `HANDOFF.md` (done / decisions / next step) and commit it, so the next agent or account can continue without any chat history.

## Out of scope for v1
Dataverse sync, due dates, priorities (see the "next steps" section of the spec).
