---
name: epic-coordinator
description: Decomposes scope into 3-7 Epics. Batch preview + auto-extraction from project docs. Decompose-First Pattern. File-based output.
---

# Epic Coordinator

Decomposes initiative scope into 3-7 Epics (logical business domains). Writes Epic documents as markdown files.

## When to Use

- Start new scope/initiative requiring decomposition into domains
- Break down large architectural requirement into Epics
- First step in project planning (scope → Epics → Stories → Tasks)
- Define clear scope boundaries and success criteria for each domain

**Output:** 3-7 Epic markdown files in `docs/tasks/epics/`

## Core Concepts

### Decompose-First Pattern

ALWAYS analyze scope and build IDEAL Epic plan FIRST, then write files:
- Analyze requirements → Propose domains → User confirms → Generate documents

### Epic 0 Reserved for Infrastructure

Epic 0 is reserved for infrastructure concerns (logging, CI/CD, monitoring, security baseline). Business domains start at Epic 1.

**Propose Epic 0 if ANY of:**
1. New project (no existing infrastructure)
2. Multi-stack (frontend AND backend on different stacks)
3. Infrastructure requirements mentioned (logging, CI/CD, monitoring, security, caching)

---

## Workflow

### Phase 1: Discovery & Research

**Step 1: Project Research**

Scan project documentation to understand context BEFORE asking user:

1. **Document Scan:** Find and read `docs/requirements.md`, `docs/architecture.md`, `docs/tech_stack.md`, `planning/claude-plan.md`
2. **Frontend Code Scan (if applicable):** Find `**/*.html`, extract navigation menus, forms, page structures → infer functional domains
3. **Extract key information:**
   - Business objectives
   - User personas
   - Major functional domains
   - Technical stack
   - Infrastructure requirements

**Fallback:** If docs missing → ask user basic questions about scope

**Step 2: Infrastructure Epic Decision**

Determine if Epic 0 should be proposed based on criteria above.

**Output:** Project context + Infrastructure Epic decision

### Phase 2: Scope Analysis & Epic Planning

**Step 1: Auto-identify Domains**

From research context:
- Extract domains from requirements, architecture docs
- Extract from HTML navigation/forms if available
- Combine and deduplicate

**Step 2: Build Epic List**

- IF Infrastructure needed → Epic 0 + Epic 1-N (business)
- ELSE → Epic 1-N (business only)

**Step 3: Determine Count**

- Simple (1-3 domains): 3-4 Epics
- Medium (4-6 domains): 5-7 Epics
- Complex (7+ domains): 7-10 Epics (max 10)

**Step 4: Show Proposed Structure (USER CONTROL POINT 1)**

```
📋 Proposed Epic Structure:

Epic 0: Infrastructure & Operations
Epic 1: User Management
Epic 2: Product Catalog
Epic 3: Shopping Cart
Epic 4: Payment Processing
Epic 5: Order Management

Total: 6 Epics
Type "confirm" to proceed, or modify the list
```

**Step 5: User Confirmation** → confirm or modify → repeat

### Phase 3: Epic Document Generation

For EACH approved domain, extract answers to 5 key questions from project docs:

| Question | Source | Fallback |
|----------|--------|----------|
| Q1: Business goal | requirements.md (domain objectives) | architecture.md (module purpose) |
| Q2: Key features (3-5 bullets) | requirements.md (functional requirements) | architecture.md (responsibilities) |
| Q3: Out of scope | requirements.md (excluded features) | Infer from what's NOT mentioned |
| Q4: Success criteria | requirements.md (acceptance criteria, KPIs) | Generic for domain type |
| Q5: Known risks | architecture.md (constraints, dependencies) | "TBD during Story planning" |

If extraction incomplete → ask user for ALL missing info in one batch question.

Generate Epic markdown with sections:
- **Goal** — why this Epic matters
- **Scope In** — 3-5 key capabilities (user-facing, not technical)
- **Scope Out** — what's explicitly excluded
- **Success Criteria** — measurable outcomes ("<200ms" not "fast")
- **Dependencies** — on other Epics or external systems
- **Risks & Mitigations**
- **Architecture Impact**

### Phase 4: Preview & Create (USER CONTROL POINT 2)

**Show batch preview** of ALL Epic documents with key fields.

On confirmation, write files:

```
docs/tasks/epics/
├── epic-0-infrastructure.md
├── epic-1-user-management.md
├── epic-2-product-catalog.md
├── epic-3-shopping-cart.md
├── epic-4-payment-processing.md
└── epic-5-order-management.md
```

**File naming:** `epic-{N}-{slug}.md` where slug is kebab-case domain title.

**Display summary:**
```
✅ Created 6 Epics in docs/tasks/epics/

Next Steps:
1. Use story-coordinator to create Stories for each Epic
2. OR use scope-decomposer to automate the full pipeline
```

---

## Definition of Done

- [ ] Project docs scanned (requirements, architecture, tech stack)
- [ ] Infrastructure Epic decision made (YES/NO)
- [ ] 3-7 domains identified
- [ ] User confirmed Epic structure (CONTROL POINT 1)
- [ ] Q1-Q5 extracted for ALL domains (batch user question for missing)
- [ ] All Epic documents generated with full sections
- [ ] User confirmed preview (CONTROL POINT 2)
- [ ] Files written to `docs/tasks/epics/`
- [ ] Summary displayed with next steps

## Best Practices

- **Research first** — scan docs + HTML before asking user
- **Epic 0 for Infrastructure** — reserved; business domains start from Epic 1
- **Business-focused scope** — list USER CAPABILITIES, not technical tasks
- **Measurable criteria** — "<200ms" not "fast"; ">98% login rate" not "reliable"
- **No code snippets** — high-level features and goals only
- **1 Epic = 5-10 Stories = 1 business capability** (not technical components)

---

*Adapted from levnikolaevich/claude-code-skills ln-210-epic-coordinator v7.0.0 (MIT). Linear integration removed, file-based output.*
