---
name: story-coordinator
description: Decomposes an Epic into 5-10 User Stories. Decompose-First Pattern. Vertical slicing. File-based output.
---

# Story Coordinator

Decomposes a single Epic into 5-10 User Stories. Builds IDEAL plan first, then delegates to story-creator for document generation.

## When to Use

- Decompose an Epic into User Stories (5-10 covering Epic scope)
- Called by scope-decomposer (Phase 3 loop) or manually per Epic

**Output:** 5-10 Story markdown files in `docs/tasks/stories/epic-N/`

## Core Pattern: Decompose-First

Build IDEAL Story plan FIRST based on Epic requirements, then generate documents.

---

## Workflow

### Phase 1: Context Assembly

**Step 1: Load Epic**

Read the Epic document from `docs/tasks/epics/epic-N-*.md`. Extract:
- Goal, Scope In/Out, Success Criteria, Dependencies
- Technical notes if present

**Step 2: Extract Planning Information**

From the Epic document, extract answers to planning questions:

| Question | Source |
|----------|--------|
| Q1 — User/Persona | Epic Goal ("Enable [persona]..."), Scope In (user roles) |
| Q2 — What they want | Epic Scope In (capabilities), functional requirements |
| Q3 — Why it matters | Epic Success Criteria, Goal (business value) |
| Q4 — Which Epic | Already known |
| Q5 — Main AC | Derive from Scope In features → testable scenarios |
| Q6 — Application type | Technical notes → Default: API |

**Step 3: Fallback Search**

For any missing questions, search:
- `docs/requirements.md` for personas, objectives
- `docs/tech_stack.md` or `planning/` docs for app type
- HTML files for forms/validation → AC scenarios

**Output:** Complete context for Story planning

### Phase 2: Planning

Build the IDEAL Story plan.

**Story Grouping — Vertical Slicing:**

Each Story = ONE vertical slice of user capability (end-to-end: UI → API → Service → DB).

✅ GOOD: "User registration" (form → validation → API → DB → email)
❌ BAD: "Create user table" (database only, no user value)

**Database Creation Principle:** Each Story creates ONLY the tables it needs incrementally. No "setup all database" stories.

**Build IDEAL Plan:**

1. Analyze Epic Scope In features → identify user capabilities
2. Determine count:
   - Simple Epic (1-3 features): 3-5 Stories
   - Medium Epic (4-7 features): 6-8 Stories
   - Complex Epic (8+ features): 8-10 Stories (max 10)
3. Each Story gets:
   - Persona + capability + business value
   - 3-5 testable AC (Given-When-Then format)
   - Dependency ordering
4. Validate Story sizes:

| Criterion | Min | Max |
|-----------|-----|-----|
| AC | 3 | 5 |
| Duration | 6h | 20h |
| Tests | 10 | 28 |

**AC Quality:**
- ✅ Happy path (1-2 AC) + Error handling (1-2 AC) + Edge cases (1 AC)
- ✅ Specific: HTTP status codes, measurable performance, exact messages
- ❌ Vague: "should be fast", "login works"

**INVEST Validation:**
- **Independent** — no circular dependencies, no forward dependencies
- **Negotiable** — AC focus on WHAT, not HOW
- **Valuable** — clear business value ("So that...")
- **Estimable** — 6-20 hours
- **Small** — 3-5 AC
- **Testable** — measurable AC (GWT format)

**Output:** IDEAL Story plan (5-10 Stories)

### Phase 3: Delegate to story-creator

Pass the plan to story-creator which will:
- Generate full Story documents (8 sections each)
- Validate INVEST criteria
- Show preview for user confirmation
- Write files to `docs/tasks/stories/epic-N/`

**Output:** Story files created

---

## Definition of Done

- [ ] Epic document loaded and context extracted (Phase 1)
- [ ] IDEAL plan built with 5-10 Stories (Phase 2)
- [ ] Vertical slicing validated (each Story = user capability)
- [ ] INVEST criteria validated
- [ ] AC quality validated (happy path + errors + edge cases)
- [ ] Delegated to story-creator (Phase 3)
- [ ] Story files written to `docs/tasks/stories/epic-N/`

## Best Practices

- **Research-first** — extract all context from Epic before asking user
- **Business-oriented** — each Story = USER JOURNEY, not technical task
- **Vertical slicing** — end-to-end: UI → API → Service → DB
- **One capability per Story** — focused persona + capability + value
- **Testable AC** — Given-When-Then, 3-5 AC, specific criteria
- **No over-decomposition** — <3 AC, <6 hours → merge Stories
- **Only ask user for genuinely missing info** after all extraction attempts

---

*Adapted from levnikolaevich/claude-code-skills ln-220-story-coordinator v5.0.0 (MIT). Linear integration removed, ln-001 standards research delegation removed (handled inline), file-based output.*
