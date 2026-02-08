---
name: execute-task
description: Execute a self-contained worker task file and produce a result report. Use when given a task file path to implement.
type: flow
---

```d2
BEGIN -> read-task -> execute -> self-check -> write-result -> END

read-task: |md
  Read the task file path from the user prompt.
  Parse frontmatter for: modify_files, read_files, acceptance_criteria, boundaries.
|

execute: |md
  Implement the task within the file scope specified by modify_files.
  Follow code patterns specified in the task.
  Do NOT touch files outside modify_files.
|

self-check: |md
  Run /skill:quality-gate against your changes.
  Run /skill:regression-checker if tests exist.
|

write-result: |md
  Write result markdown to the output_path specified in the task.
  Include: status (DONE|BLOCKED|PARTIAL), files_changed, decisions, test_output.
|
```
