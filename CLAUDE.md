# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

## Commands

```bash
pnpm install          # Install dependencies (use pnpm, not npm)
pnpm prepare          # Set up husky git hooks (runs automatically on install)
```

## Git Workflow

**Branching Strategy:**

- `main` is protected - no direct pushes
- Create feature branches from `dev`
- Only `dev` merges into `main` via PR

**Commit Message Format (enforced by commitlint):**

- Format: `type: description` (lowercase, max 100 chars)
- Allowed types: `feat`, `fix`, `chore`, `refactor`
- Example: `feat: add user authentication`

**Pre-commit Hooks:**

- `pre-commit`: Runs Prettier via lint-staged on staged files
- `commit-msg`: Validates commit message format via commitlint

## Code Formatting

Prettier runs automatically on commit for: `*.{js,jsx,ts,tsx,css,scss,json,md,mdx,yml,yaml}`
