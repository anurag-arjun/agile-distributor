#!/bin/bash
# Install agile-distributor skills for Kimi Code CLI.
# Kimi discovers project-level skills from (in priority order):
#   .agents/skills/  (recommended)
#   .kimi/skills/
#   .claude/skills/
#   .codex/skills/
# We use the recommended .agents/skills/ path.

SCRIPT_DIR="$(cd "$(dirname "$0")" && pwd)"
SKILLS_DIR="$SCRIPT_DIR/../../skills"

TARGET=".agents/skills/agile-distributor"
mkdir -p "$TARGET"

for skill in "$SKILLS_DIR"/*/; do
    name=$(basename "$skill")
    ln -sfn "$(realpath "$skill")" "$TARGET/$name"
    echo "✓ $name"
done

# Copy AGENTS.md to project root if not exists
# Kimi reads AGENTS.md from the working directory (injected via ${KIMI_AGENTS_MD})
if [ ! -f "AGENTS.md" ]; then
    cp "$SCRIPT_DIR/AGENTS.md" AGENTS.md
    echo "✓ AGENTS.md → project root"
fi

# Install flow skill (execute-task) as a proper SKILL.md with type: flow
FLOW_TARGET=".agents/skills/agile-distributor/execute-task"
if [ -f "$SCRIPT_DIR/flows/execute-task-skill.md" ]; then
    mkdir -p "$FLOW_TARGET"
    cp "$SCRIPT_DIR/flows/execute-task-skill.md" "$FLOW_TARGET/SKILL.md"
    echo "✓ flow: execute-task"
fi

echo "Done. Skills available in kimi for this project."
echo "  Skills dir: .agents/skills/agile-distributor/"
echo "  Invoke flow: /flow:execute-task"
