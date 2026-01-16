# venture-template

Fork this repo when building a start-up for the venture

## Quick Start

1. Fork this repository for your new project
2. Clone your fork: `git clone <your-fork-url>`
3. Install dependencies: `pnpm install`
4. Create a `dev` branch: `git checkout -b dev`
5. Set up your environment files (`.env.local`)
6. Start building!

The repository includes pre-configured Git hooks and commit linting to maintain code quality and consistent Git history.

## Repository Rules

### Git Branching

`main` is a protected branch, there will be no auto-pushing or merging into main without a PR from a separate branch.
For consistency we will be utilizing `dev` branch which will mirror `main`, and you may create your branches from `dev`.
Only `dev` will be merged onto `main`.

### PR consistency

One logical change/feature per PR; aim for small, documented and identifiable diffs.
Branch from latest `dev`; rebase/merge frequently to avoid long-lived divergence.
Include: summary, motivation, screenshots for UI, and checklist (tests added/updated, breaking changes noted).

For each function or feature, write a small paragraph explaining what the purpose it serves, if there are any test cases
associated with it and supplementary images if it applies.

### Commit Style

(feat:, fix:, chore:, refactor:) to support automated changelogs and release notes.
This is built into the template of this project, ensure to include this for any coding Agent you use.
Squash noisy WIP commits before merge to keep history meaningful

`commit-message` formatting are auto managed by husky, however, if you are working on a non **JS/NODE** projects,
you may place the following code snippet in `.git/hooks/commit-message`

```bash
#!/bin/bash
commit_msg=$(cat "$1")

if ! echo "$commit_msg" | grep -qE "^(feat|fix|docs|style|refactor|test|chore)(\(.+\))?: .{1,50}"; then
    echo "❌ Commit message must follow format: type(scope): description"
    echo "   Types: feat, fix, docs, style, refactor, test, chore"
    exit 1
fi
```

## Project Setup

This template is pre-configured with essential development tooling and is optimized for Next.js + Supabase + Vercel deployments.

### Included Tooling

- **Husky**: Git hooks for automated checks
- **Commitlint**: Enforces conventional commit messages
- **Lint-staged**: Runs linters on staged files before commit
- **Prettier**: Code formatting

### Package Manager

This project uses `pnpm` for dependency management. If you don't have it installed:

```bash
npm install -g pnpm
```

After cloning, run:

```bash
pnpm install
```

### Environment Setup

When setting up a new project from this template:

1. Create your environment files (`.env.local`, `.env.development.local`, etc.)
2. Add your Supabase credentials and API keys
3. Configure Vercel project settings for deployments

All environment files are already included in `.gitignore` for security.

### Git Ignore Configuration

The `.gitignore` file is pre-configured to handle:

- **Current Setup**: Node modules, package manager files, IDE settings, OS files
- **Next.js**: Build outputs (`.next/`, `out/`), TypeScript artifacts
- **Supabase**: Local Supabase directories, function caches, temporary files
- **Vercel**: Deployment artifacts and configuration
- **Environment Variables**: All `.env` variants for different environments
- **Development Tools**: Cache directories, debug logs, test coverage

This ensures sensitive data and build artifacts never make it into version control.

## Coding Rules

### Code Style

- Use **Prettier** for consistent formatting (runs automatically on commit via lint-staged)
- Follow language-specific best practices and conventions
- Write self-documenting code with clear variable and function names
- Comment complex logic, but prefer refactoring over excessive comments

### Testing

- Write tests for new features and bug fixes
- Ensure all tests pass before creating a PR
- Include test updates in your PR checklist

### Documentation

- Update README when adding significant features or changing setup steps
- Document API endpoints, environment variables, and configuration options
- Include JSDoc comments for public functions and complex logic

### Security

- Never commit API keys, secrets, or credentials
- Use environment variables for all sensitive configuration
- Review dependencies regularly for security vulnerabilities
- Follow principle of least privilege for API keys and database access

## Tech Stack

This template is designed to support:

- **Frontend**: Next.js (React framework)
- **Backend/Database**: Supabase (PostgreSQL + Auth + Storage)
- **Deployment**: Vercel
- **Styling**: TailwindCSS (recommended)
- **Type Safety**: TypeScript (recommended)

You're free to adapt the stack to your project's needs, but the template is optimized for this combination.

## Support

For questions or issues with this template, open an issue or reach out to the platform team.
