# prompts.md

Copy-paste prompts for any AI. Replace `<AGENT>` with the name you use in TASKS.md Owner (e.g. `ChatGPT`, `Gemini`, `account-B`).

## 1. Start a session (new AI / new account)
```
You are <AGENT> working in this git repo. Read AGENTS.md first and follow it exactly.
Then read HANDOFF.md and TASKS.md. Do ONE task only:
pull, claim the first available task that fits your abilities (push the claim; if rejected pick another),
work on a task/Txx-name branch, push checkpoints about every 20 minutes, run ./check.sh,
open a PR with the template, and stop. Do not read the whole repo; use docs/FILEMAP.md and docs/ARCHITECTURE.md.
If anything is ambiguous, do not guess: write the question in HANDOFF.md "Open questions" and stop.
End each commit message with: Agent: <AGENT>
```

## 2. Take over a stale or cut-off task
```
You are <AGENT>. Read AGENTS.md, HANDOFF.md, TASKS.md. Task Txx is in-progress but stale
(or its owner ran out of tokens). Check the branch task/Txx-* on origin (git log, git diff main...),
claim the takeover per AGENTS.md section 4, continue from the existing branch, finish, run ./check.sh,
open the PR and mention the takeover. Do not redo work that is already on the branch.
```

## 3. Review a PR (use a DIFFERENT agent than the author, ideally your strongest model)
```
You are <AGENT>, reviewer. Read AGENTS.md and the task's section in TASKS.md. Review PR #N
(git diff main...task/Txx-name). Check: 1) acceptance criteria met, 2) only allowed files touched,
3) ./check.sh passes (run it yourself), 4) no secrets, no new dependencies, no innerHTML with user text,
5) no scope creep, 6) HANDOFF.md/TASKS.md updated correctly. Do NOT fix code yourself.
Reply with a PR comment: APPROVED, or a numbered list of required changes. Be specific (file and line).
```

## 4. End a session early (tokens almost gone)
```
Stop new work. Commit and push everything to your task branch now (message starts with WIP:).
Write in TASKS.md Notes: what is done, what remains, any trap you found. Set the task back to todo
if you will not return (or leave in-progress with a fresh Claimed time if you will). Report in 5 lines.
```

## 5. Propose follow-up work (never self-approve)
```
Read AGENTS.md section 5. Add your ideas as new rows in TASKS.md with status todo and "proposed" in Notes.
Do not start them. The owner approves.
```
