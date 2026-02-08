---
name: task-scoper
description: Converts task documents from docs/tasks/ into self-contained worker-ready files for parallel agent execution.
---

# Task Scoper

Converts task documents into self-contained, worker-ready files that can be executed by parallel agents without needing access to the full project context.

## Purpose

After the decomposition pipeline produces task files in `docs/tasks/tasks/USXXX/`, those files reference parent Stories, Epics, and project context. A parallel agent receiving just one task file would lack crucial context.

**task-scoper** resolves all references and produces flat, self-contained task files in `tasks/` that include everything an agent needs to execute.

## When to Use

- After scope-decomposer (or manual decomposition) has populated `docs/tasks/`
- Before running `scripts/orchestrate.ts` to fan out to parallel agents
- When you need to verify task files are complete and self-contained

**Input:** `docs/tasks/tasks/` (reference-heavy task files)
**Output:** `tasks/` (self-contained worker files)

---

## Workflow

### Phase 1: Inventory

1. Scan `docs/tasks/tasks/` for all task files
2. Build dependency graph from task Dependencies sections
3. Determine execution order (respecting dependencies)
4. Report: "Found N tasks across M stories, K dependency chains"

### Phase 2: Resolve References

For EACH task file:

1. **Load task document** from `docs/tasks/tasks/USXXX/TXXX-*.md`
2. **Load parent Story** from `docs/tasks/stories/epic-N/USXXX-*.md`
3. **Load parent Epic** from `docs/tasks/epics/epic-N-*.md`
4. **Extract relevant context:**
   - From Epic: Goal, relevant Scope In items, Tech Stack notes
   - From Story: Story Statement, relevant AC, Technical Notes
   - From Task: everything (Goal, Approach, Components, DoD)
5. **Resolve dependencies:**
   - For each "Requires: TXXX" → include that task's deliverables summary
   - If dependency not yet complete → mark as "assume completed" with expected output

### Phase 3: Generate Worker Files

For EACH task, produce a self-contained file using the template:

```markdown
# Worker Task: {TaskNumber} — {Title}

## Execution Context

**You are an autonomous coding agent.** Complete this task independently.
Report results to `results/{TaskNumber}-result.md` when done.

**Project:** {project name/path}
**Epic:** {Epic title} — {Epic goal summary, 1-2 sentences}
**Story:** {Story statement, full "As a / I want / So that"}
**Task:** {N} of {total} in Story execution order

## What To Do

{Task Goal — clear, specific}

## Acceptance Criteria (from Story)

{Only the AC this task addresses, in GWT format}

## Implementation Approach

{Full approach section from task doc}

## Relevant Context

### Architecture
{From Story/Epic Technical Notes — only what's relevant to this task}

### Standards & Patterns
{From Story Technical Notes — relevant standards/RFCs}

### Existing Code
{DRY warnings if any, or key files to reference}

## Dependencies

### Completed (assume these exist):
{For each dependency task: what it delivered, key files/interfaces created}

### Provides (for downstream tasks):
{What this task creates that other tasks depend on}

## Files to Modify/Create

{Affected components list from task doc}

## Definition of Done

{Task-specific DoD checklist}

## Output

When complete, create `results/{TaskNumber}-result.md` with:
- [ ] Summary of changes made
- [ ] Files created/modified (with paths)
- [ ] Tests affected (if any existing tests updated)
- [ ] Issues encountered (if any)
- [ ] Deviations from plan (if any, with justification)
```

### Phase 4: Write & Report

Write all worker files to `tasks/`:

```
tasks/
├── T001-user-model.md
├── T002-registration-service.md
├── T003-registration-api.md
├── T004-registration-ui.md
├── T005-product-model.md
└── ...
```

**File naming:** `{TaskNumber}-{slug}.md` (flat directory, all tasks)

Also write `tasks/execution-order.md`:

```markdown
# Execution Order

## Independent (can run in parallel)
- T001-user-model.md (US001)
- T005-product-model.md (US005)

## Wave 2 (requires Wave 1)
- T002-registration-service.md (requires T001)
- T006-product-service.md (requires T005)

## Wave 3 (requires Wave 2)
- T003-registration-api.md (requires T002)
- T004-registration-ui.md (requires T003)
```

**Report:**
```
✅ Scoped {N} tasks into worker-ready files

Location: tasks/
Execution order: tasks/execution-order.md

Parallel waves:
  Wave 1: {count} tasks (independent)
  Wave 2: {count} tasks
  Wave 3: {count} tasks
  Total waves: {count}

Ready to run: bun scripts/orchestrate.ts tasks/
```

---

## Definition of Done

- [ ] All task files from `docs/tasks/tasks/` processed
- [ ] All references resolved (Epic, Story, dependency tasks)
- [ ] Self-contained worker files written to `tasks/`
- [ ] Execution order computed and written to `tasks/execution-order.md`
- [ ] Each worker file includes: context, AC, approach, dependencies, DoD, output format
- [ ] Report with wave count and parallelism summary

## Critical Rules

- **Self-contained** — worker file must have EVERYTHING needed, no references to other files
- **Minimal context** — include only relevant Epic/Story context, not entire documents
- **Dependency resolution** — clearly state what prior tasks delivered
- **Output format** — every worker file specifies exactly how to report results
- **Flat output** — all worker files in `tasks/` directory (no nesting)

---

*Custom skill — no upstream source.*
