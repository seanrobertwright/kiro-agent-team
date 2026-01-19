# Commit Changes

Analyze all code changes and create an appropriate commit with a well-crafted message.

## Process

1. **Analyze Changes**: Run `git status` and `git diff` to understand all modifications
2. **Categorize**: Determine the type of changes (feature, fix, docs, refactor, test, etc.)
3. **Draft Message**: Create a semantic commit message that explains the "why" not just the "what"
4. **Stage & Commit**: Stage relevant files and create the commit

## Commit Message Format

Use semantic commit format:
```
<type>(<scope>): <subject>

<body>

🤖 Generated with [Claude Code](https://claude.com/claude-code)

Co-Authored-By: Claude <noreply@anthropic.com>
```

### Types
- **feat**: New feature or capability
- **fix**: Bug fix
- **docs**: Documentation changes
- **refactor**: Code refactoring (no functional change)
- **test**: Adding or updating tests
- **chore**: Maintenance tasks, dependencies, config
- **style**: Formatting, whitespace (no code change)
- **perf**: Performance improvements

### Guidelines
- Subject line: Max 50 characters, imperative mood ("Add" not "Added")
- Body: Wrap at 72 characters, explain what and why (not how)
- Reference issues if applicable: "Fixes #123"

## Execution Steps

1. Run `git status` to see all changes
2. Run `git diff --stat` to see file change summary
3. Run `git diff` to see actual changes (or `git diff --staged` if already staged)
4. Analyze the changes and determine:
   - Primary type of change
   - Scope (if applicable)
   - Clear, concise description
5. Stage appropriate files with `git add`
6. Create commit with proper message using HEREDOC format

## Safety Rules

- NEVER commit files that may contain secrets (.env, credentials, tokens)
- NEVER use `--force` or destructive git commands
- NEVER skip pre-commit hooks unless explicitly requested
- If unsure about changes, ask for clarification before committing

## Now Execute

Analyze the current changes and create an appropriate commit.
