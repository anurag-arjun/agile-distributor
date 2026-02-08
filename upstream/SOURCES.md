# Upstream Sources

## Skills from levnikolaevich/claude-code-skills (MIT)
Last synced: 2026-02-08
Commit: 5693ddaafefe1bf234efe9110cdea57d325fcda0

| Local skill | Upstream source | Modifications |
|---|---|---|
| scope-decomposer | ln-200-scope-decomposer | Removed Linear, file-based output, removed kanban_board.md dependency |
| epic-coordinator | ln-210-epic-coordinator | Removed Linear, directory-based epics in docs/tasks/epics/ |
| story-coordinator | ln-220-story-coordinator | Removed Linear, removed ln-221 Phase 2 call, file-based stories |
| story-creator | ln-222-story-creator (ln-221) | Removed Linear, markdown output to docs/tasks/stories/ |
| story-decomposer | ln-310-story-decomposer (ln-300-task-coordinator) | Removed Linear, file-based tasks |
| task-creator | ln-301-task-creator | Removed Linear, markdown output to docs/tasks/tasks/ |
| quality-gate | ln-500-story-quality-gate | Removed Linear status updates, file-based verdicts |
| regression-checker | ln-502-regression-checker | Minimal changes, removed Linear comment posting |

## Custom skills (no upstream)
| Skill | Purpose |
|---|---|
| task-scoper | Converts task docs to worker-ready self-contained files for parallel agent execution |
| results-reviewer | Convergence review after parallel execution, merges results |
