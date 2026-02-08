#!/bin/bash
# Install agile-distributor skills for pi coding agent.
# Pi discovers project-level skills from .pi/skills/
# Pi discovers AGENTS.md by walking up from cwd.

SCRIPT_DIR="$(cd "$(dirname "$0")" && pwd)"
SKILLS_DIR="$SCRIPT_DIR/../../skills"

TARGET=".pi/skills/agile-distributor"
mkdir -p "$TARGET"

for skill in "$SKILLS_DIR"/*/; do
    name=$(basename "$skill")
    ln -sfn "$(realpath "$skill")" "$TARGET/$name"
    echo "✓ $name"
done

# Copy AGENTS.md to project root if not exists
# Pi walks up from cwd looking for AGENTS.md files
if [ ! -f "AGENTS.md" ]; then
    cp "$SCRIPT_DIR/AGENTS.md" AGENTS.md
    echo "✓ AGENTS.md → project root"
fi

echo "Done. Skills available in pi for this project."
echo "  Skills dir: .pi/skills/agile-distributor/"
