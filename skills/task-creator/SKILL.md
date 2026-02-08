---
name: task-creator
description: Generates task documents from template, validates type rules, writes markdown files. Invoked by story-decomposer.
---

# Task Creator

Worker that generates task documents and writes them as markdown files. Invoked by story-decomposer.

## When Invoked

- story-decomposer Phase 4: receives IDEAL task plan (1-6 tasks) + Story context
- Generates complete task documents, validates, gets confirmation, writes files

## Workflow

### Phase 1: Generate Task Documents

For EACH task in the plan, generate a markdown file:

```markdown
# T{NNN}: {Title}

**Story:** {StoryNumber}: {Story Title}
**Epic:** Epic {N}: {Epic Title}
**Estimate:** {hours}h
**Order:** {N} of {total} (Foundation-First)
**Status:** Backlog

## Goal

{Clear, specific goal for this task}

## AC Coverage

This task addresses:
- AC{N}: {AC name} — {how this task contributes}

## Implementation Approach

{High-level approach, architecture decisions, patterns to follow}
{NO code snippets — approach and pseudocode only}

## DRY Warnings

{If DRY check found similar code, include warnings with 3 options}
{Otherwise: "No duplications detected."}

## Affected Components

- {file/module path} — {what changes}
- {file/module path} — {what changes}

## Dependencies

- Requires: T{NNN} ({title}) — {what it provides}
- Or: "None (first task in sequence)"

## Definition of Done

- [ ] {Specific deliverable 1}
- [ ] {Specific deliverable 2}
- [ ] {Specific deliverable 3}
- [ ] No regressions introduced
- [ ] Documentation updated if needed
```

### Phase 2: Validate Type Rules

For implementation tasks:
- ❌ No "write/create/add tests" language (tests come later)
- ✅ Updating existing tests to match changed interfaces is OK
- ❌ No refactoring tasks (come from quality-gate)

### Phase 3: Preview

Show task titles, goals, estimates, AC coverage, Foundation-First order, DRY warning count.

### Phase 4: Confirmation

Wait for "confirm" before writing.

### Phase 5: Write Files

Write to `docs/tasks/tasks/USXXX/`:

```
docs/tasks/tasks/US001/
├── T001-user-model.md
├── T002-registration-service.md
├── T003-registration-api.md
└── T004-registration-ui.md
```

**File naming:** `T{NNN}-{slug}.md`

**Return summary:**
```
✅ Created 4 tasks for US001: User Registration

Tasks (Foundation-First order):
  1. T001: User model and migrations (4h)
  2. T002: Registration service (5h)
  3. T003: Registration API endpoint (4h)
  4. T004: Registration UI form (3h)

Location: docs/tasks/tasks/US001/
Total: 4 tasks, 16h

Next Steps: Run task-scoper to produce worker-ready files
```

---

## Critical Rules

- **Implementation only** — no test or refactoring tasks
- **Foundation-First order** — preserved from story-decomposer, never reorder
- **No code snippets** — approach, APIs, pseudocode only
- **DRY warnings** — include if similar code detected
- **Documentation updates** — always include in affected components

## Definition of Done

- [ ] All tasks have complete sections (Goal, AC Coverage, Approach, Components, DoD)
- [ ] Type validation passed (no test creation in impl tasks)
- [ ] DRY warnings included where applicable
- [ ] Preview shown and user confirmed
- [ ] Files written to `docs/tasks/tasks/USXXX/`
- [ ] Summary with counts, hours, and next steps returned

---

*Adapted from levnikolaevich/claude-code-skills ln-301-task-creator v3.0.0 (MIT). Linear integration removed, file-based output.*
