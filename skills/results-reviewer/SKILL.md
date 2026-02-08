---
name: results-reviewer
description: Convergence review after parallel agent execution. Validates results, checks integration points, flags conflicts.
---

# Results Reviewer

Reviews results from parallel agent execution, validates completeness, checks for integration conflicts, and produces a convergence report.

## Purpose

After parallel agents complete their tasks and write results to `results/`, this skill reviews all results holistically to catch:
- Incomplete tasks
- Integration conflicts between parallel implementations
- Dependency mismatches
- Missing files or broken interfaces
- Inconsistent patterns or naming

## When to Use

- After `scripts/orchestrate.ts` completes and `results/` is populated
- Before running quality-gate and regression-checker
- When merging parallel agent output into a coherent whole

**Input:** `results/` directory with `TXXX-result.md` files
**Output:** `results/convergence-report.md`

---

## Workflow

### Phase 1: Inventory Results

1. Scan `results/` for all result files (`TXXX-result.md`)
2. Cross-reference with `tasks/execution-order.md` to find:
   - ✅ Completed tasks (result file exists)
   - ❌ Missing tasks (no result file)
   - ⚠️ Partial tasks (result file exists but DoD items unchecked)
3. Report inventory: "Found N/M results, K missing, J partial"

### Phase 2: Validate Individual Results

For EACH result file:

1. **Parse result sections:** summary, files created/modified, tests, issues, deviations
2. **Check completeness:**
   - All DoD items from original task checked?
   - Files listed actually exist in the project?
   - Any "issues encountered" that need resolution?
3. **Check deviations:**
   - If deviation from plan → assess impact on downstream tasks
   - Flag deviations that change interfaces other tasks depend on

### Phase 3: Integration Analysis

Cross-cutting checks across ALL results:

1. **Interface Compatibility:**
   - Tasks that depend on each other → do the interfaces match?
   - Function signatures, API contracts, database schemas consistent?
   - Import paths correct?

2. **Naming Consistency:**
   - Consistent naming conventions across parallel implementations?
   - No duplicate function/class/table names?

3. **Pattern Consistency:**
   - Error handling patterns consistent?
   - Logging approach consistent?
   - Authentication/authorization patterns consistent?

4. **Conflict Detection:**
   - Multiple tasks modifying same file → merge conflicts likely?
   - Contradictory database migrations?
   - Overlapping route definitions?

### Phase 4: Produce Convergence Report

Write `results/convergence-report.md`:

```markdown
# Convergence Report

**Generated:** {timestamp}
**Tasks reviewed:** {completed}/{total}

## Summary

| Status | Count | Details |
|--------|-------|---------|
| ✅ Complete | {N} | All DoD items met |
| ⚠️ Partial | {N} | Some DoD items unchecked |
| ❌ Missing | {N} | No result file |
| 🔀 Deviated | {N} | Changed from plan |

## Integration Issues

### Critical (blocks merge)
{issues that MUST be resolved before integration}

### Warning (review recommended)
{issues that should be reviewed but may be acceptable}

### Info (no action needed)
{observations, suggestions for improvement}

## File Conflict Map

| File | Modified by | Conflict risk |
|------|-------------|--------------|
| {path} | T001, T003 | HIGH — both modify same functions |
| {path} | T002, T005 | LOW — different sections |

## Interface Verification

| Provider Task | Consumer Task | Interface | Status |
|--------------|---------------|-----------|--------|
| T001 | T002 | UserModel.create() | ✅ Compatible |
| T003 | T004 | POST /api/register | ⚠️ Response shape differs |

## Recommended Actions

1. {action 1 — e.g., "Resolve T003/T004 API response shape mismatch"}
2. {action 2}
...

## Ready for Quality Gate?

{YES — all critical issues resolved / NO — N critical issues remain}
```

---

## Definition of Done

- [ ] All result files inventoried and cross-referenced with execution order
- [ ] Each result validated for completeness (DoD, files exist)
- [ ] Deviations assessed for downstream impact
- [ ] Interface compatibility checked across dependent tasks
- [ ] Naming and pattern consistency verified
- [ ] File conflict map produced
- [ ] Convergence report written to `results/convergence-report.md`
- [ ] Clear recommendation: ready for quality-gate or actions needed

## Critical Rules

- **Read results, don't re-execute** — trust agent output, verify artifacts
- **Cross-reference everything** — tasks don't exist in isolation after parallel execution
- **Flag, don't fix** — identify issues, don't silently resolve them
- **Prioritize interface mismatches** — these are the #1 parallel execution failure mode
- **Check actual files** — verify reported files exist, imports resolve

---

*Custom skill — no upstream source.*
