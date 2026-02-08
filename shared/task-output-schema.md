# Task Output Schema

Standard format for worker agent result files in `results/`.

## Result File Format

Every task result must follow this structure:

```markdown
# {TaskNumber} — Result

**Status:** Complete | Partial | Failed
**Duration:** {time}
**Date:** {ISO timestamp}

## Summary of Changes

{1-3 sentence summary of what was implemented}

## Files Created/Modified

| File | Action | Description |
|------|--------|-------------|
| src/models/user.ts | Created | User model with validation |
| src/services/auth.ts | Modified | Added registration method |
| migrations/001_users.sql | Created | Users table migration |

## Acceptance Criteria Coverage

| AC | Status | Notes |
|----|--------|-------|
| AC1: Happy path registration | ✅ Met | Tested with valid input |
| AC2: Duplicate email error | ✅ Met | Returns 409 Conflict |
| AC3: Weak password rejected | ✅ Met | Validates min 8 chars |

## Tests Affected

- Updated: src/tests/auth.test.ts (existing tests still pass)
- Note: New tests will be created by test planning phase

## Issues Encountered

{Any problems hit during implementation, or "None"}

## Deviations from Plan

{Any changes from the original task specification, with justification, or "None"}

## Definition of Done Checklist

- [x] User model created with all fields
- [x] Registration service with validation
- [x] API endpoint responding correctly
- [x] Existing tests still pass
- [ ] Documentation updated (deferred — depends on T004)
```

## Validation Rules

Results-reviewer checks:
1. **Status** must be one of: Complete, Partial, Failed
2. **Files** listed must actually exist in the project
3. **AC Coverage** must address all AC from the original task
4. **Deviations** must include justification if any
5. **DoD Checklist** unchecked items mark the result as "Partial"
