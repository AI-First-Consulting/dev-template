# Contributing

Thank you for contributing to this project!

## Development Setup

1. Fork the repository
2. Clone your fork: `git clone <your-fork-url>`
3. Install dependencies: `pnpm install`
4. Create a branch: `git checkout -b feat/your-feature`

## Code Standards

### Before Submitting

Run the full validation suite:

```bash
pnpm lint        # Must pass
pnpm type-check  # Must pass
pnpm test        # Must pass
```

### Code Style

- TypeScript strict mode is enforced
- ESLint + Prettier handle formatting
- Follow existing patterns in the codebase

### Testing

- Add tests for new functionality
- Update tests when changing behavior
- Aim for meaningful coverage, not 100%

### Commits

Follow conventional commit format:

```
type: description

Types: feat, fix, chore, refactor, docs, test, ci, perf
```

Examples:

- `feat: add export functionality`
- `fix: resolve race condition in auth`
- `test: add coverage for edge cases`

### Changesets

If your change affects users (new feature, bug fix, breaking change):

```bash
pnpm changeset
```

Select the appropriate bump type:

- `patch`: Bug fixes
- `minor`: New features (backward compatible)
- `major`: Breaking changes

## Pull Request Process

1. Create PR against `dev` branch (not `main`)
2. Fill out the PR template completely
3. Ensure CI passes
4. Request review
5. Address feedback
6. Squash and merge when approved

## Architecture Decisions

For significant technical decisions, create an ADR:

1. Copy template: `cp docs/adr/TEMPLATE.md docs/adr/NNNN-title.md`
2. Fill in context, decision, and consequences
3. Include ADR in your PR

## Questions?

Open an issue for questions or discussions.
