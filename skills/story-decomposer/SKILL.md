---
name: story-decomposer
description: Decomposes a Story into 1-6 implementation tasks. Foundation-First order. Task Independence validation. File-based output.
---

# Story Decomposer

Analyzes a User Story and decomposes it into 1-6 implementation tasks in Foundation-First execution order.

## When to Use

- Story has clear AC and Technical Notes, ready for task decomposition
- Called by scope-decomposer (Phase 4) or manually per Story
- NOT for test tasks or refactoring tasks (those come later)

**Output:** 1-6 task markdown files in `docs/tasks/tasks/USXXX/`

## Core Concepts

### Foundation-First Order

Tasks are ordered bottom-up: DB → Repository → Service → API → Frontend.

Each task builds on the previous, so Task N can be completed using ONLY Tasks 1..N-1.

### Task Independence Validation

**CRITICAL:** No forward dependencies allowed.
- ❌ WRONG: "Task 2: Validate token (requires Task 3 to generate keys)"
- ✅ RIGHT: "Task 1: Generate keys" → "Task 2: Validate token (uses Task 1 keys)"

If forward dependency detected → reorder or refactor to resolve.

### Implementation Tasks Only

**HARD CONSTRAINT:** This skill creates ONLY implementation tasks:
- ❌ NEVER test tasks, manual testing tasks, or refactoring tasks
- ✅ ONLY functional implementation tasks (1-6 per Story)
- Test and quality tasks are created later by quality-gate

---

## Workflow

### Phase 1: Load Story

Read the Story document from `docs/tasks/stories/epic-N/USXXX-*.md`. Extract:
- Story Statement (persona, capability, value)
- Acceptance Criteria (GWT scenarios)
- Technical Notes (architecture, integrations, standards)
- Dependencies on other Stories

### Phase 2: Decompose & Plan

1. **Assess complexity** from AC count and Technical Notes
2. **Build IDEAL task plan** (1-6 implementation tasks):
   - Simple Story (3 AC, single layer): 1-2 tasks
   - Medium Story (4 AC, 2-3 layers): 3-4 tasks
   - Complex Story (5 AC, full stack): 5-6 tasks
3. **Apply Foundation-First order:** DB → Repository → Service → API → Frontend
4. **Validate Task Independence:** each Task N uses only Tasks 1..N-1
5. **Size each task:** 3-5 hours, clear goal, specific deliverables

**Task structure per task:**
- Title and goal
- AC coverage (which Story ACs this task addresses)
- Implementation approach (high-level, no code)
- Affected components/files
- Estimated hours

### Phase 3: DRY Check (if codebase exists)

For EACH task in plan:
- Extract keywords (function type, component name, domain)
- Search codebase for similar functionality
- If similar code found (≥70% match) → add DRY Warning to task doc:
  - Option 1: Reuse existing function
  - Option 2: Extend existing function
  - Option 3: Justify reimplementation

### Phase 4: Delegate to task-creator

Pass the plan to task-creator which will:
- Generate full task documents from template
- Show preview for user confirmation
- Write files to `docs/tasks/tasks/USXXX/`

---

## Definition of Done

- [ ] Story document loaded and parsed
- [ ] 1-6 implementation tasks planned (Foundation-First order)
- [ ] Task Independence validated (no forward dependencies)
- [ ] DRY check performed (if codebase exists)
- [ ] No test or refactoring tasks in plan
- [ ] Delegated to task-creator
- [ ] Task files written to `docs/tasks/tasks/USXXX/`

## Critical Rules

- **Foundation-First** — DB → Repository → Service → API → Frontend
- **Implementation only** — never include test/refactoring tasks
- **Task limits** — 1-6 tasks, 3-5h each
- **No forward dependencies** — Task N uses only Tasks 1..N-1
- **No code snippets** — approach and pseudocode only
- **DRY check** — scan codebase before generating tasks

---

*Adapted from levnikolaevich/claude-code-skills ln-300-task-coordinator v4.0.0 (MIT). Linear integration removed, file-based output.*
