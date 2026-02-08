---
name: distribute
description: Full pipeline from plan to distributed execution. Assumes deep-plan output exists in planning/ directory.
---

# Distribute Pipeline

Run the complete decomposition and distribution pipeline.

## Prerequisites
- A completed `/deep-plan` output in `planning/` with sections populated
- Or a clear requirements document ready for decomposition

## Flow

1. **Read input** — Load `planning/claude-plan.md` (from `/deep-plan` output)
2. **Decompose** — Run scope-decomposer to create epic/story/task hierarchy in `docs/tasks/`
3. **Scope tasks** — Run task-scoper to produce worker-ready files in `tasks/`
4. **Report ready** — Display task count, dependency graph, and parallel wave breakdown
5. **Execute** — User runs: `bun scripts/orchestrate.ts tasks/`
6. **Review** — After execution completes, run results-reviewer on `results/`
7. **Validate** — Run quality-gate and regression-checker

## Usage

```
/agile-distributor:distribute
```

## What Gets Created

```
docs/tasks/
├── initiative.md              ← full decomposition summary
├── epics/                     ← 3-7 Epic documents
├── stories/                   ← 5-10 Stories per Epic
└── tasks/                     ← 1-6 Tasks per Story

tasks/
├── execution-order.md         ← parallel wave breakdown
├── T001-*.md                  ← worker-ready task files
├── T002-*.md
└── ...

results/                       ← populated after orchestrate.ts runs
├── T001-result.md
├── convergence-report.md      ← from results-reviewer
├── regression-check.md        ← from regression-checker
└── quality-gate/              ← per-Story verdicts
```

## End-to-End Flow (with Deep Trilogy)

```bash
# Phase 1: Discovery (unclear requirements)
/deep-project @planning/requirements.md     # decompose vague idea
/deep-plan @planning/01-auth/spec.md        # research + interview per component

# Phase 2: Structuring (requirements now clear)
/agile-distributor:distribute               # decompose → scope → tasks

# Phase 3: Distribution
bun scripts/orchestrate.ts tasks/           # fan out to agents

# Phase 4: Convergence
/agile-distributor:results-reviewer         # review results
/agile-distributor:quality-gate             # verify quality
```
