---
name: story-creator
description: Generates Story documents from IDEAL plan. 8-section markdown output. INVEST validation. File-based. Invoked by story-coordinator.
---

# Story Creator

Worker that generates Story documents and writes them as markdown files. Invoked by story-coordinator.

## When Invoked

- story-coordinator Phase 3: receives IDEAL plan (5-10 Stories) + Epic context
- Generates complete Story documents, validates, gets confirmation, writes files

## Workflow

### Phase 1: Generate Story Documents

For EACH Story in the IDEAL plan, generate a markdown file with 8 sections:

| Section | Content |
|---------|---------|
| **1. Story Statement** | As a [persona] / I want [capability] / So that [value] |
| **2. Context** | Current situation (from Epic Scope Out) / Desired outcome (from Epic Success Criteria) |
| **3. Acceptance Criteria** | 3-5 GWT scenarios (from plan) |
| **4. Tasks** | Placeholder: "Tasks will be created by story-decomposer" |
| **5. Test Strategy** | Test count estimates, risk-based testing note |
| **6. Technical Notes** | Architecture approach, integrations, relevant standards/patterns |
| **7. Definition of Done** | Standard checklist (AC met, tests pass, code reviewed, docs updated) |
| **8. Dependencies** | "Depends on: USXXX" if ordering implies dependency, else empty |

### Phase 2: Validate INVEST

For EACH Story, check all criteria pass:

| Criterion | Check | Action on Fail |
|-----------|-------|----------------|
| Independent | No circular dependencies | STOP, report |
| Negotiable | AC says WHAT not HOW | STOP, report |
| Valuable | Clear "So that" value | STOP, report |
| Estimable | 6-20 hours | STOP, report |
| Small | 3-5 AC, 10-28 tests | STOP, report |
| Testable | Measurable AC (GWT) | STOP, report |

### Phase 3: Show Preview

```
STORY CREATION PREVIEW for Epic 1: User Management

Will create 6 Stories:

1. US001: User registration
   Persona: New user | Capability: Register account with email
   Value: Can access platform features | AC: 4 | Estimate: 14h

2. US002: Email verification
   Persona: Registered user | Capability: Verify email address
   Value: Prove account ownership | AC: 3 | Estimate: 8h

... (more)

Total: 6 Stories, ~62h, ~90 tests
Story ordering: Dependency-aware (US001 → US002 → US003)
INVEST validation: ✓

Type "confirm" to create.
```

### Phase 4: User Confirmation

Wait for "confirm" before writing files.

### Phase 5: Write Files

Write Story files to `docs/tasks/stories/epic-N/`:

```
docs/tasks/stories/epic-1/
├── US001-user-registration.md
├── US002-email-verification.md
├── US003-authentication.md
├── US004-password-reset.md
├── US005-profile-management.md
└── US006-session-management.md
```

**File naming:** `{StoryNumber}-{slug}.md` where slug is kebab-case title.

**Return summary:**
```
✅ Created 6 Stories for Epic 1: User Management

Stories:
  1. US001: User registration (14h)
  2. US002: Email verification (8h)
  ...

Location: docs/tasks/stories/epic-1/

Next Steps:
1. Run story-decomposer for each Story to create Tasks
2. OR continue with scope-decomposer pipeline
```

---

## Story Document Template

```markdown
# {StoryNumber}: {Title}

**Epic:** Epic {N}: {Epic Title}
**Estimate:** {hours}h
**Status:** Backlog

## 1. Story Statement

**As a** {persona}
**I want** {capability}
**So that** {value}

## 2. Context

### Current Situation
{What exists today, gaps, pain points — from Epic Scope Out}

### Desired Outcome
{Target state after Story completion — from Epic Success Criteria}

## 3. Acceptance Criteria

### AC1: {Name}
**Given** {precondition}
**When** {action}
**Then** {expected result}

### AC2: {Name}
...

## 4. Tasks

> Tasks will be created by story-decomposer after Story validation.

## 5. Test Strategy

- E2E: {count}
- Integration: {count}
- Unit: {count}
- Total: {count}

Risk-based testing: focus on business logic, not framework/library internals.

## 6. Technical Notes

### Architecture
{High-level approach, components involved}

### Standards & Patterns
{Relevant RFCs, industry patterns, best practices}

### Integrations
{External services, APIs, shared components}

## 7. Definition of Done

- [ ] All acceptance criteria met
- [ ] Tests written and passing
- [ ] Code reviewed
- [ ] Documentation updated
- [ ] No regressions introduced

## 8. Dependencies

{Dependencies on other stories, or "None"}
```

---

## Critical Rules

- INVEST Validation — ALL Stories must pass before writing files
- No code snippets — descriptions contain approach ONLY
- Sequential numbering — USxxx across ALL Epics (read last number from existing files)
- Vertical slicing — each Story = end-to-end user capability

## Definition of Done

- [ ] All Stories have 8 sections
- [ ] All Stories pass INVEST validation
- [ ] Preview shown to user
- [ ] User confirmed
- [ ] Files written to `docs/tasks/stories/epic-N/`
- [ ] Summary with counts and next steps returned

---

*Adapted from levnikolaevich/claude-code-skills ln-221-story-creator v3.0.0 (MIT). Linear integration removed, file-based output.*
