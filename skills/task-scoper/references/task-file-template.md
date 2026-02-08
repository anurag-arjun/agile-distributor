# Worker Task File Template

This template is used by task-scoper to generate self-contained worker files.

---

```markdown
# Worker Task: {TaskNumber} — {Title}

## Execution Context

**You are an autonomous coding agent.** Complete this task independently.
Report results to `results/{TaskNumber}-result.md` when done.

**Project:** {project_name}
**Epic:** {epic_title} — {epic_goal_summary}
**Story:** As a {persona}, I want {capability}, so that {value}
**Task:** {task_order} of {total_tasks} in Story execution order

## What To Do

{task_goal}

## Acceptance Criteria

{relevant_ac_in_gwt_format}

## Implementation Approach

{implementation_approach}

## Relevant Context

### Architecture
{relevant_architecture_notes}

### Standards & Patterns
{relevant_standards}

### Existing Code
{dry_warnings_or_key_references}

## Dependencies

### Completed (assume these exist):
{dependency_deliverables}

### Provides (for downstream tasks):
{what_this_task_creates}

## Files to Modify/Create

{affected_components}

## Definition of Done

{task_specific_dod}

## Output

When complete, create `results/{TaskNumber}-result.md` with:
- [ ] Summary of changes made
- [ ] Files created/modified (with paths)
- [ ] Tests affected (if any existing tests updated)
- [ ] Issues encountered (if any)
- [ ] Deviations from plan (if any, with justification)
```
