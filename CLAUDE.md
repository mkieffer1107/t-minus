# T-Minus

An adaptive, interactive rocket-engineering course (Bun + Vite + React + TypeScript). The learner's progress is an event log; the course content is Markdown + YAML under `content/`.

- **Work on the course itself was paused part way on 16 November 2026. Before continuing any of it, read `HANDOFF.md`.**
- To inspect the learner's progress or adapt the course to them: @AGENTS.md
- To write or edit lessons, problems, glossary entries or interactive figures: read `AUTHORING.md` first.

Quick reference:

```bash
bun run dev        # app on :5173, progress API on :8787
bun run report     # learner progress report (Markdown; --json, --file export.json)
bun run check      # validate content (--lesson <id> / --part <id> to scope)
bun test           # all tests
bun scripts/content.ts sample <lesson-id> --n 2   # print concrete problem variants
```

Conventions: lesson and problem `id`s are stable keys (progress is stored against them) — never rename them. Never edit or delete the learner's events. Every content change must pass `bun run check`.
