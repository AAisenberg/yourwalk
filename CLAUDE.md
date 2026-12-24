# YourWalk

Walking route and conditions tool for residents, plus insights for council. City of Casey pilot, delivered by CrowdLab with methodology input from Monash XYX Lab.

## Critical invariants

These repeat the global rules in `~/.agents/AGENTS.md` in case the session hook did not load them, plus the YourWalk methodology lock.

1. **Mapbox GL JS only (ADR-002).** No MapLibre or other renderer unless the user types `OVERRIDE: maplibre-adr002 - <reason>`.
2. **The scoring methodology is locked.** Read `docs/VULNERABILITY_INDEX.md` and `docs/SCORING_SPEC_v1.1.md` before any scoring or ingestion work. Do not reopen weights or stream placement without explicit stakeholder agreement.
3. **This repo is the source of truth, not Notion.** Notion is a status mirror, written only after an explicit go or a trigger phrase such as `reflect to Notion`. Use the `notion-sync` skill.
4. **Never push to `main` or deploy to production without explicit approval.** Work on a feature branch and open a PR into `main`. No secrets in code, prompts or commits; the Supabase service-role key stays server-side.
5. **Investigate, digest or review means read only** until the user says go.

## Source of truth

| Doc | Purpose |
|---|---|
| `docs/PRD.md` | Product requirements. Do not invent any; add an Open Question instead |
| `docs/VULNERABILITY_INDEX.md` | Methodology gate |
| `docs/SCORING_SPEC_v1.1.md` | Scoring rubric and its patch versions |
| `docs/DASHBOARD.md` | Council insights build spec. It replaces the mockups and `/lab` |
| `docs/BACKLOG.md`, `docs/DELIVERY_PLAN.md`, `docs/PHASES.md` | Tasks, sprints and scope |
| `docs/DECISIONS.md` | ADRs. Check each ADR's status there; they stay in this repo |
| `docs/DATA_SET_REGISTER.md`, `pipeline/README.md` | Datasets and how to run ingestion |

## Commands

```bash
./scripts/dev-up.sh             # web app plus the routing challenger; see the yourwalk-local-dev skill
cd web && npm run verify        # lint, types, tests, production build
cd web && npm run typecheck
```

`web/` is the Next.js app and has its own `AGENTS.md`. `pipeline/` is the Python data pipeline. `supabase/migrations/` holds every schema change.

Methodology, pipeline, privacy and language rules are in `.cursor/rules/yourwalk.mdc`. Read that file before changing code if it is not already loaded.

## Conventions

- Next.js App Router, TypeScript strict, Tailwind, Supabase with PostGIS, Vercel.
- Australian English, sentence case in the UI, no em dashes.
- `python3`, not `python`, outside an active virtual environment.
