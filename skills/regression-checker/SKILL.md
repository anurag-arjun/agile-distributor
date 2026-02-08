---
name: regression-checker
description: Runs existing test suite to catch regressions. Auto-detects framework, reports pass/fail. No status changes.
---

# Regression Checker

Runs the existing test suite to ensure no regressions after implementation changes.

## Purpose

Detect test framework, execute full suite, report pass/fail with counts. Pure reporter — never modifies code or status.

## When to Use

- Invoked by quality-gate (Pass 1, after code quality check)
- After any batch of implementation tasks complete
- Standalone regression check before merge

---

## Workflow

1. **Auto-discover framework** and test locations from repo config files:
   - `package.json` → jest/vitest/mocha
   - `pyproject.toml` / `setup.cfg` → pytest
   - `go.mod` → go test
   - `Cargo.toml` → cargo test
   - Etc.

2. **Read runbook** — check `docs/project/runbook.md` or `README.md` for exact test commands, Docker setup, environment variables. Use commands from runbook, NOT guessed commands.

3. **Execute full test suite** with timeout (~5 min). Capture stdout/stderr.

4. **Parse results:**
   - Total tests, passed, failed, skipped
   - Key failing test names and error summaries

5. **Write verdict** to `results/regression-check.md`:

```markdown
# Regression Check

**Verdict:** PASS | FAIL
**Framework:** {detected framework}
**Command:** {exact command run}

## Results

- Total: {N}
- Passed: {N}
- Failed: {N}
- Skipped: {N}

## Failures (if any)

### {test_name}
```
{error output excerpt}
```

### {test_name_2}
...
```

---

## Critical Rules

- **Full suite only** — no selective test runs
- **Don't fix tests** — only report, never modify
- **Use runbook commands** — don't guess test commands
- **Timeout protection** — 5 minute timeout, report timeout as FAIL

## Definition of Done

- [ ] Framework detected
- [ ] Test command executed (from runbook or detected)
- [ ] Results parsed (pass/fail counts)
- [ ] Verdict written to `results/regression-check.md`
- [ ] Failing tests listed with error excerpts (if any)

---

*Adapted from levnikolaevich/claude-code-skills ln-502-regression-checker v3.1.0 (MIT). Linear comment posting removed, file-based output.*
