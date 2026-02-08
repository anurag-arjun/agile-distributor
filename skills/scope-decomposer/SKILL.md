---
name: scope-decomposer
description: Orchestrates full decomposition (scope → Epics → Stories → Tasks) by delegating epic-coordinator → story-coordinator. Sequential Story decomposition per Epic.
---

# Scope Decomposer (Top Orchestrator)

Top-level orchestrator for complete initiative decomposition from scope to distributable tasks through Epic and Story coordinators.

## Overview

### What This Skill Does

Coordinates the complete decomposition pipeline for new initiatives:
- **Phase 1:** Read plan input (from deep-plan output or requirements doc)
- **Phase 2:** Epic Decomposition (delegates to epic-coordinator)
- **Phase 3:** Story Decomposition Loop (delegates to story-coordinator per Epic, sequential)
- **Phase 4:** Task Decomposition (delegates to story-decomposer per Story)
- **Phase 5:** Summary (total counts + dependency graph + next steps)

All output is file-based in `docs/tasks/` directory hierarchy.

### When to Use This Skill

- Start new initiative requiring full decomposition (scope → Epics → Stories → Tasks)
- Automate the full pipeline in a single workflow
- Input: a completed `planning/` directory from `/deep-plan` or a requirements document

### When NOT to Use

- Initiative already has Epics → Use epic-coordinator directly
- Need to replan existing Stories → Use story-coordinator per Epic
- Only need task creation for a specific Story → Use story-decomposer directly

---

## Core Concepts

### Orchestrator Pattern

**scope-decomposer is a pure coordinator** — it does NOT execute work directly:
- ✅ Reads plan input and extracts context
- ✅ Makes routing decisions (which coordinator to invoke)
- ✅ Delegates all work to sub-skills
- ✅ Manages sequential workflow state
- ❌ Does NOT research project docs (epic-coordinator does this)
- ❌ Does NOT generate Epic/Story/Task documents (coordinators do this)

### File-Based Output

All output is written to the filesystem:

```
docs/tasks/
├── initiative.md              ← summary of full decomposition
├── epics/
│   ├── epic-0-infrastructure.md
│   ├── epic-1-user-management.md
│   └── epic-2-product-catalog.md
├── stories/
│   ├── epic-0/
│   │   ├── US001-logging-framework.md
│   │   └── US002-ci-cd-pipeline.md
│   ├── epic-1/
│   │   ├── US003-user-registration.md
│   │   └── US004-authentication.md
│   └── epic-2/
│       └── US005-product-search.md
└── tasks/
    ├── US001/
    │   ├── T001-setup-logging.md
    │   └── T002-error-handling.md
    └── US003/
        ├── T001-user-model.md
        └── T002-registration-api.md
```

### Sequential Processing

**CRITICAL CONSTRAINT:** Epic N Stories MUST complete before Epic N+1 starts.

This ensures dependency ordering is respected and each Epic's stories are approved before proceeding.

### Infrastructure Epic = Epic 0

**Reserved number:** Epic 0 is reserved for Infrastructure Epic (if applicable).
- IF Infrastructure Epic exists → Epic 0 (Infrastructure), Epic 1-N (business domains)
- ELSE → Epic 1-N (business domains only)

---

## Workflow

### Phase 1: Read Plan Input

Read the plan source:
- Primary: `planning/claude-plan.md` (from `/deep-plan` output)
- Alternative: A requirements document specified by user

Extract:
- Business objectives and scope
- Major functional domains
- Technical stack
- Infrastructure requirements
- Known constraints and dependencies

**Output:** Extracted context for epic-coordinator

### Phase 2: Epic Decomposition (Delegated)

Delegate to epic-coordinator:
```
🔄 [ORCHESTRATOR] Phase 2: Delegating Epic creation to epic-coordinator
```

epic-coordinator will:
- Research project docs (requirements, architecture, tech stack)
- Propose 3-7 domains + Infrastructure Epic (Epic 0) if applicable
- User confirms domain list
- Generate all Epic documents → Show preview → User confirms
- Write Epic markdown files to `docs/tasks/epics/`

**Output:** 3-7 Epic files created

### Phase 3: Story Decomposition Loop (Sequential, Delegated)

```
FOR EACH Epic (Epic 0, Epic 1, ..., Epic N):
    1. Invoke story-coordinator for current Epic
    2. Wait for completion (includes user approval)
    3. Verify Story files created in docs/tasks/stories/epic-N/
    4. Move to next Epic
```

story-coordinator will (per Epic):
- Extract context from Epic document
- Build IDEAL Story plan (5-10 Stories per Epic)
- Generate Story documents → Show preview → User confirms
- Write Story markdown files to `docs/tasks/stories/epic-N/`

**Output:** 30-60 Story files total

### Phase 4: Task Decomposition (Delegated)

```
FOR EACH Story:
    1. Invoke story-decomposer for current Story
    2. Generate 1-6 implementation tasks
    3. Write task files to docs/tasks/tasks/USXXX/
```

**Output:** Task files for every Story

### Phase 5: Summary and Next Steps

```
🔄 [ORCHESTRATOR] Phase 5: Full decomposition complete

Initiative Decomposition Summary:
- Epics: N (docs/tasks/epics/)
- Stories: M (docs/tasks/stories/)
- Tasks: K (docs/tasks/tasks/)
- Dependency graph: docs/tasks/initiative.md

Next Steps:
1. Run task-scoper to produce worker-ready files in tasks/
2. Run: bun scripts/orchestrate.ts tasks/
3. After execution, run results-reviewer
4. Run quality-gate and regression-checker
```

---

## Critical Rules

1. **Pure Orchestrator Pattern** — only coordinate, never generate documents directly
2. **Sequential Story Decomposition** — Epic N done before Epic N+1 starts
3. **No User Prompts at Orchestrator Level** — coordinators handle all user interaction
4. **File-Based Output** — everything goes to `docs/tasks/` hierarchy, no external APIs
5. **Epic 0 for Infrastructure** — reserved number, decision made by epic-coordinator

---

## Definition of Done

- [ ] Plan input read and context extracted (Phase 1)
- [ ] 3-7 Epic files created in `docs/tasks/epics/` (Phase 2)
- [ ] 5-10 Story files per Epic in `docs/tasks/stories/epic-N/` (Phase 3)
- [ ] 1-6 Task files per Story in `docs/tasks/tasks/USXXX/` (Phase 4)
- [ ] Summary written to `docs/tasks/initiative.md` (Phase 5)
- [ ] Dependency graph included in summary
- [ ] Next steps provided (task-scoper → orchestrate → review)

---

## Integration

### Called By
- User directly via `/agile-distributor:distribute`
- Or manual invocation after `/deep-plan` completes

### Calls (via Skill delegation)
- **epic-coordinator** (Phase 2) — Epic creation
- **story-coordinator** (Phase 3, sequential loop) — Story creation per Epic
- **story-decomposer** (Phase 4) — Task creation per Story

### Downstream
After scope-decomposer completes:
- **task-scoper** — produces worker-ready self-contained files
- **scripts/orchestrate.ts** — fans out tasks to parallel agents
- **results-reviewer** — convergence review after parallel execution
- **quality-gate** — verify implementation quality
- **regression-checker** — catch regressions

---

*Adapted from levnikolaevich/claude-code-skills ln-200-scope-decomposer v2.0.0 (MIT). Linear integration removed, file-based output added.*
