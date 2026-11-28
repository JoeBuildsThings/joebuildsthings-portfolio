#!/usr/bin/env bash
# Installs the design skills this repo is built with, pinned to reviewed commits.
# Usage: bash scripts/install-skills.sh
set -euo pipefail
cd "$(dirname "$0")/.."
tmp="$(mktemp -d)"; trap 'rm -rf "$tmp"' EXIT
fetch() { # repo commit dir
  git -C "$tmp" init -q "$3"
  git -C "$tmp/$3" fetch -q --depth 1 "https://github.com/$1.git" "$2"
  git -C "$tmp/$3" checkout -q FETCH_HEAD
}
fetch Leonxlnx/taste-skill 952435f taste
fetch emilkowalski/skills 64eb3de emil
fetch pbakaus/impeccable 2fc5e14 impeccable
mkdir -p .claude/skills
rm -rf .claude/skills/design-taste-frontend .claude/skills/impeccable
cp -r "$tmp/taste/skills/taste-skill" .claude/skills/design-taste-frontend
cp -r "$tmp/emil/skills/." .claude/skills/
cp -r "$tmp/impeccable/.claude/skills/impeccable" .claude/skills/impeccable
mkdir -p .claude/agents && cp "$tmp"/impeccable/.claude/agents/*.md .claude/agents/
echo "Skills installed into .claude/skills"
