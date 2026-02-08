---
name: quality-gate
description: Story-level quality check with 4-level gate (PASS/CONCERNS/FAIL/WAIVED). Code quality, linting, regression, test verification. File-based verdicts.
---

# Quality Gate

Two-pass quality review for completed Stories. Produces file-based verdict with Quality Score and NFR validation.

## 4-Level Gate Model

| Level | Meaning | Action |
|-------|---------|--------|
| **PASS** | All checks pass | Story marked Done |
| **CONCERNS** | Minor issues, acceptable risk | Done with notes |
| **FAIL** | Blocking issues | Fix tasks created |
| **WAIVED** | Issues acknowledged by user | Done with waiver documented |

## Quality Score

`Quality Score = 100 - (20 × FAIL_count) - (10 × CONCERN_count)`

| Score | Status | Action |
|-------|--------|--------|
| 90-100 | ✅ Excellent | PASS |
| 70-89 | ⚠️ Acceptable | CONCERNS |
| 50-69 | ❌ Below threshold | FAIL |
| <50 | 🚨 Critical | FAIL (urgent) |

## NFR Dimensions

| NFR | Checks |
|-----|--------|
| **Security** | Auth, input validation, secrets exposure |
| **Performance** | N+1 queries, caching, response times |
| **Reliability** | Error handling, retries, timeouts |
| **Maintainability** | DRY, SOLID, cyclomatic complexity |

## When to Use

- After results-reviewer reports "Ready for Quality Gate"
- After implementation tasks are complete for a Story
- Pass 1: implementation done, before test planning
- Pass 2: after tests pass

---

## Workflow

### Pass 1: Code Quality (fail-fast)

Run sequentially, stop on first failure:

1. **Code quality check** — scan for DRY/KISS/YAGNI violations, dead code, complexity
   - If issues → create fix task file, STOP
2. **Criteria validation:**
   - Story dependencies (no forward deps within Epic)
   - AC-Task coverage quality (each AC addressed by at least one task)
   - Database schema scope matches Story
   - If FAIL → create fix task file, STOP
3. **Lint check** — run all linters from tech stack
   - If fail → create lint-fix task file, STOP
4. **Regression check** — delegate to regression-checker
   - If fail → create regression-fix task file, STOP
5. **Test readiness** — verify test strategy exists, plan tests
   - If manual tests fail → create bug-fix task file, STOP

### Pass 2: Test & Score (after tests pass)

1. **Verify test coverage:**
   - Priority ≤15 scenarios
   - E2E 2-5, Integration 0-8, Unit 0-15, Total 10-28
   - Tests focus on business logic (no framework/DB/library tests)
2. **Calculate Quality Score** per formula above
3. **Run NFR validation** per dimensions table
4. **Determine gate verdict**

### Output

Write verdict to `results/quality-gate/{StoryNumber}-verdict.md`:

```markdown
# Quality Gate Verdict: {StoryNumber}

**Gate:** PASS | CONCERNS | FAIL | WAIVED
**Quality Score:** {0-100}

## NFR Validation

| Dimension | Verdict | Notes |
|-----------|---------|-------|
| Security | PASS | No issues |
| Performance | CONCERNS | Consider caching for /api/products |
| Reliability | PASS | Error handling complete |
| Maintainability | PASS | Clean separation of concerns |

## Issues

| ID | Severity | Finding | Action |
|----|----------|---------|--------|
| PERF-001 | medium | No caching on product listing | Add Redis cache (optional) |

## Summary

{1-2 sentence summary of quality assessment}
```

---

## Critical Rules

- **Fail-fast** — any Pass 1 failure creates fix task and stops
- **No shortcuts** — run ALL checks, don't skip steps
- **File-based output** — verdicts written to `results/quality-gate/`
- **Fix tasks as files** — when creating fix tasks, write to `docs/tasks/tasks/USXXX/`

## Definition of Done

- [ ] Pass 1 complete (code quality, criteria, lint, regression, test readiness)
- [ ] Pass 2 complete (test coverage, Quality Score, NFR validation)
- [ ] Verdict file written with gate level, score, issues
- [ ] Fix task files created if FAIL

---

*Adapted from levnikolaevich/claude-code-skills ln-500-story-quality-gate v6.0.0 (MIT). Linear status updates removed, file-based verdicts.*
