#!/bin/bash
# Check levnikolaevich/claude-code-skills for upstream updates
echo "Checking levnikolaevich/claude-code-skills for updates..."

SOURCES_FILE="upstream/SOURCES.md"
if [ ! -f "$SOURCES_FILE" ]; then
  echo "❌ $SOURCES_FILE not found. Run from repo root."
  exit 1
fi

CURRENT=$(grep "Commit:" "$SOURCES_FILE" | head -1 | awk '{print $2}')
LATEST=$(git ls-remote https://github.com/levnikolaevich/claude-code-skills.git HEAD | cut -f1)

if [ -z "$CURRENT" ]; then
  echo "❌ Could not read current commit from $SOURCES_FILE"
  exit 1
fi

if [ -z "$LATEST" ]; then
  echo "❌ Could not fetch latest commit from upstream"
  exit 1
fi

echo "  Current: $CURRENT"
echo "  Latest:  $LATEST"

if [ "$CURRENT" = "$LATEST" ]; then
  echo "✓ Up to date with upstream"
else
  echo ""
  echo "⚠ Upstream has new commits!"
  echo "  View changes: https://github.com/levnikolaevich/claude-code-skills/compare/${CURRENT}...${LATEST}"
  echo ""
  echo "  Relevant upstream skills to check:"
  echo "    - ln-200-scope-decomposer"
  echo "    - ln-210-epic-coordinator"
  echo "    - ln-220-story-coordinator"
  echo "    - ln-221-story-creator"
  echo "    - ln-300-task-coordinator"
  echo "    - ln-301-task-creator"
  echo "    - ln-500-story-quality-gate"
  echo "    - ln-502-regression-checker"
  echo ""
  echo "  After reviewing, update the commit hash in $SOURCES_FILE"
fi
