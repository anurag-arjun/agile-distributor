<!-- Visited by Cloud Jinn agent -->

# agile-distributor

A Claude Code plugin that decomposes plans into distributable task work packets for parallel agent execution.

## What It Does

Takes a plan (from `/deep-plan` or a requirements doc) and produces self-contained task files that can be executed by parallel Claude agents:

```
Plan → Epics → Stories → Tasks → Worker Files → Parallel Execution → Convergence Review
```

## Plugin Architecture

This plugin is the **glue layer** in a composed plugin setup:

```
~/.claude/
├── [claude-continuous-v3]          ← statefulness substrate (ledger, handoffs)
├── [deep-project]                  ← piercelamb, decomposes vague ideas
├── [deep-plan]                     ← piercelamb, research + interview
├── [deep-implement]                ← piercelamb, implementation guidance
└── [agile-distributor]             ← THIS PLUGIN — structuring + distribution
```

- **Deep Trilogy** handles thinking (discovery, research, planning)
- **agile-distributor** handles structuring and distributing
- **claude-continuous-v3** handles statefulness across all of it

## Skills

### From upstream ([levnikolaevich/claude-code-skills](https://github.com/levnikolaevich/claude-code-skills), MIT)

| Skill | Purpose | Upstream |
|-------|---------|----------|
| scope-decomposer | Top orchestrator: scope → epics → stories → tasks | ln-200 |
| epic-coordinator | Scope → 3-7 Epics (business domains) | ln-210 |
| story-coordinator | Epic → 5-10 User Stories (vertical slices) | ln-220 |
| story-creator | Generate Story markdown documents | ln-221 |
| story-decomposer | Story → 1-6 implementation tasks | ln-300 |
| task-creator | Generate Task markdown documents | ln-301 |
| quality-gate | 4-level quality verification (PASS/CONCERNS/FAIL/WAIVED) | ln-500 |
| regression-checker | Run test suite, report pass/fail | ln-502 |

All upstream skills have been adapted: Linear API integration removed, replaced with file-based output.

### Custom

| Skill | Purpose |
|-------|---------|
| task-scoper | Converts task docs into self-contained worker-ready files |
| results-reviewer | Convergence review after parallel execution |

## Usage

### End-to-End Flow

```bash
# Phase 1: Discovery (unclear requirements)
/deep-project @planning/requirements.md
/deep-plan @planning/01-auth/spec.md

# Phase 2: Structuring (requirements now clear)
/agile-distributor:distribute

# Phase 3: Distribution
bun scripts/orchestrate.ts tasks/

# Phase 4: Convergence
# (results-reviewer and quality-gate run as part of the flow)
```

### Standalone Commands

```bash
/agile-distributor:distribute          # Full pipeline
```

### Scripts

```bash
bun scripts/orchestrate.ts tasks/              # Fan out to parallel agents
bun scripts/orchestrate.ts tasks/ --dry-run    # Preview execution plan
bun scripts/orchestrate.ts tasks/ --max-parallel 4
bun scripts/collect-results.ts results/        # Summarize results
bash scripts/check-upstream.sh                  # Check for upstream updates
```

## Output Structure

```
docs/tasks/
├── initiative.md              ← decomposition summary
├── epics/                     ← 3-7 Epic documents
├── stories/                   ← 5-10 Stories per Epic
└── tasks/                     ← 1-6 Tasks per Story

tasks/
├── execution-order.md         ← parallel wave breakdown
└── T001-*.md ... T0NN-*.md   ← worker-ready task files

results/
├── T001-result.md ...         ← agent output
├── execution-summary.md       ← orchestration stats
├── convergence-report.md      ← integration review
├── regression-check.md        ← test suite results
└── quality-gate/              ← per-Story verdicts
```

## Installation

### Development (local)

```bash
claude --plugin-dir /path/to/agile-distributor
```

### Production

```bash
/plugin marketplace add anurag-arjun/agile-distributor
/plugin install agile-distributor
/plugin enable agile-distributor
```

## Keeping Updated

### Deep Trilogy (independent plugins)
```bash
/plugin update deep-project
/plugin update deep-plan
/plugin update deep-implement
```

### Upstream skills (manual sync)
```bash
bash scripts/check-upstream.sh
# Review changes, port relevant improvements
# Update commit hash in upstream/SOURCES.md
```

### This plugin
```bash
git pull  # or /plugin update agile-distributor
```

## License

Custom skills and orchestration: MIT
Adapted skills: MIT (from levnikolaevich/claude-code-skills)
See `upstream/SOURCES.md` for full attribution.
