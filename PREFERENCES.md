# Owner preferences

Every standing preference the owner has given, in one place. They apply to the main conversation and to every agent it briefs. When the owner changes one, the line that says it is rewritten here; nothing is added beside it. Last updated 2026-11-30.

## Replies

- Replies are one-liners only (set 2026-11-30): one short sentence, the result first and then what is next, with no bullets, cards or sections. The detail goes in the journal and the todo checklist.
- Every reply says what is next, so the owner never has to ask: at the end of the one line, naming the next task for each agent and anything waiting on the owner.
- The tasks for the two lanes are named in a few words each, wherever they are named to the owner (when a round starts, in the report, in "Next"), never as whole lines, so that they can be read quickly (set 2026-11-29). The detail is in the todo checklist.
- "Next" is information only. It is not a promise and not an offer: nothing in it is started until the owner says so, and it does not count when the owner asks whether any promises are left.
- No offers of future actions.
- A real promise (something already committed to that is still undone) is named as a promise at the very end of the reply, apart from what is next.
- A setup turn edits no source code and its reply is one line too.

## Scope

- Only the video is worked on (set 2026-11-30): the launch film in `saas-video/`, its brief, its stills and its checklist, with the journal and the root documents kept current for it. The application itself (`core/`, `ui/`, `features/`, `context/`, `design/`, `main.py`, `tests/`) is not worked on: nothing in it is changed, and no task on it is given to an agent or taken from the root checklist, until the owner says otherwise. Its test suite is still run, as a check that nothing of it changed.

## Task splitting

- Whenever a task is even a little too big, it is broken into smaller tasks, and those are added to the project's todo checklist. It is never completed in a single run.
- Only one of those smaller tasks is done at a time; the rest wait for later turns.
- A task that turns out a little too big while it is being worked on is split the same way: the first part is done, the rest becomes new items in the todo, and they are taken one at a time.
- Creative or multi-phase work gets a full written plan first (every phase and the whole lifecycle, in a Markdown file) and a maintained todo list, before building.

## Agents

- Exactly two agents, never more than two, ever. "Two agents" is a cap on agents that exist, not on how many run at once.
- The same two are reused for every later round; a new pair is never started.
- Each agent has a role of its own (the roles are divided) and is assigned two tasks per round, to move things faster (set 2026-11-29). It does them one after the other: the second is sent only after the first has been checked.
- A task that is a little too big for an agent is broken into smaller ones, and those are added to the todo to be done later. A round's two tasks are two small todo items.
- The agents get no more work until the owner says to continue.
- Every rule in this file is passed on to the agents.

## History

- Never change history or contaminate it.
- Git: no amend, rebase, reset, force-push or squash of existing commits. No commits, stashes or branch changes unless the owner asks. Commits are the owner's.
- Journals, logs and earlier records are append-only: entries are added, old ones are not rewritten or deleted.
- No scratch files, stray commits or unrelated changes mixed in.

## Online lookups

- Never look up AI model details or benchmarks of any kind online, ever. This covers web search, web pages, docs sites and MCP lookups.
- Use what the repository's own reports already say. Model choices are the owner's.

## Background work

- Nothing is left running in the background after a turn: no background tasks, monitors, routines or agents. A routine the owner asks for is made easy to remove and is deleted as soon as the owner says so.

## Workspace

- Work strictly inside the repository root. Nothing outside it is read or created; temporary files (`TMPDIR`) and caches stay inside it too.
- Stay in this folder only, at any cost, and never get out of it (set 2026-11-30). No other project, checkout, chat or folder of any kind is read, listed, searched, written to or run in, by the main conversation or by the agents, with no exceptions. The only things that come in from outside are the packages a setup the owner asked for installs into this folder.

## Tests

- Concise, offline automated tests written with pytest.
- External services, audio and OS-specific calls are mocked, so no real API keys, microphones or logins are needed.
- The full pytest suite is run after every code change.

## Project documents

- Three living documents are kept current at the repository root: the todo checklist, the journal, and the walkthrough and lessons.

## Decisions

- Design is delegated ("design is not my thing"): no design questions to the owner. Decide, write the reason down, get an independent review by one of the two agents, and add tests where they help.
- Rights, publishing, commits and scope stay with the owner.
- Pending decisions are presented together in one table: what each means in plain words, the options, and the recommended pick. Not one question at a time.
- Anything that needs the owner's credentials, real hardware or personal details is parked without asking again until the owner brings it up.
