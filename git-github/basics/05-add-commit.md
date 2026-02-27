# Git Add and Commit

## 📚 Table of Contents
- [Git Add](#git-add)
- [Staging Area](#staging-area)
- [Git Commit](#git-commit)
- [Commit Messages](#commit-messages)
- [Amending Commits](#amending-commits)
- [Best Practices](#best-practices)

---

## Git Add

### Add Files to Staging Area

```bash
# Add specific file
git add file.txt

# Add multiple files
git add file1.txt file2.txt file3.txt

# Add all files in current directory
git add .

# Add all files (including subdirectories)
git add -A
git add --all

# Add files matching pattern
git add *.js
git add src/*.js

# Add files in directory
git add src/

# Add modified files only (not new files)
git add -u
git add --update

# Add interactively (choose chunks)
git add -p
git add --patch

# Add interactively (choose files)
git add -i
git add --interactive
```

### Interactive Add

```bash
# Patch mode - choose which changes to stage
git add -p file.txt

# Options in patch mode:
# y - stage this hunk
# n - don't stage this hunk
# q - quit
# a - stage this and all remaining hunks
# d - don't stage this or any remaining hunks
# s - split this hunk into smaller hunks
# e - manually edit the hunk
```

### Add with Force

```bash
# Force add (ignore .gitignore)
git add -f file.txt
git add --force file.txt
```

---

## Staging Area

### View Staged Files

```bash
# Show staged files
git diff --staged
git diff --cached

# Show staged files (names only)
git diff --staged --name-only

# Show status of staged files
git status
```

### Unstage Files

```bash
# Unstage all files
git reset

# Unstage specific file
git reset file.txt

# Unstage (explicit)
git reset HEAD file.txt

# Modern way (Git 2.23+)
git restore --staged file.txt
git restore --staged .
```

### Clear Staging Area

```bash
# Remove all files from staging
git reset HEAD

# Or
git restore --staged .
```

---

## Git Commit

### Basic Commit

```bash
# Commit staged changes
git commit

# Commit with message
git commit -m "Your commit message"

# Commit with multi-line message
git commit -m "First line" -m "Second line"
```

### Commit Options

```bash
# Commit all changes (skip staging)
git commit -a
git commit --all

# Commit with message (skip staging)
git commit -am "Your message"

# Amend last commit
git commit --amend

# Amend without changing message
git commit --amend --no-edit

# Amend and change message
git commit --amend -m "New message"

# Sign commit with GPG
git commit -S -m "Signed commit"

# Allow empty commit
git commit --allow-empty -m "Empty commit"
```

### Commit with Files

```bash
# Commit specific files (bypass staging)
git commit file1.txt file2.txt -m "Message"

# Commit all tracked files
git commit -a -m "Message"
```

---

## Commit Messages

### Good Commit Messages

```
Short summary (50 chars or less)

More detailed explanation if needed. Wrap at 72 characters.
Explain what and why, not how.

- Bullet points are okay
- Use present tense: "Add feature" not "Added feature"
- Reference issues: Fixes #123
```

### Commit Message Format

```
<type>(<scope>): <subject>

<body>

<footer>
```

**Types:**
- `feat`: New feature
- `fix`: Bug fix
- `docs`: Documentation
- `style`: Formatting
- `refactor`: Code restructuring
- `test`: Adding tests
- `chore`: Maintenance tasks

**Example:**
```
feat(auth): add user login functionality

Implement JWT-based authentication system.
Add login and logout endpoints.
Include password hashing with bcrypt.

Closes #123
```

### Multi-line Messages

```bash
# Open editor for multi-line message
git commit

# Or use -m multiple times
git commit -m "Summary" -m "Body line 1" -m "Body line 2"
```

---

## Amending Commits

### Amend Last Commit

```bash
# Amend last commit (add more changes)
git add file.txt
git commit --amend

# Amend message only
git commit --amend -m "New message"

# Amend without changing message
git commit --amend --no-edit

# Amend and add more files
git add forgotten-file.txt
git commit --amend --no-edit
```

### Amend Author/Date

```bash
# Change author
git commit --amend --author="John Doe <john@example.com>"

# Change date
git commit --amend --date="2024-01-15T10:30:00"

# Use current date
git commit --amend --date=now
```

### ⚠️ Warning: Amending Published Commits

**Don't amend commits that have been pushed!**

```bash
# If you already pushed, you'll need to force push
git commit --amend
git push --force  # DANGEROUS - only if you're sure!
```

---

## Best Practices

### Atomic Commits

```bash
# Good: One logical change per commit
git add feature-login.js
git commit -m "Add user login feature"

# Bad: Multiple unrelated changes
git add file1.js file2.js file3.js
git commit -m "Various changes"
```

### Meaningful Messages

```bash
# Good
git commit -m "Fix authentication bug in login endpoint"

# Bad
git commit -m "fix"
git commit -m "update"
git commit -m "changes"
```

### Review Before Commit

```bash
# Always review what you're committing
git status
git diff --staged
git commit
```

### Commit Often

- Commit small, logical changes
- Don't wait until everything is perfect
- Easier to track and revert if needed

---

## Common Workflows

### Standard Workflow

```bash
# 1. Make changes
vim file.txt

# 2. Check status
git status

# 3. Review changes
git diff

# 4. Stage changes
git add file.txt

# 5. Review staged changes
git diff --staged

# 6. Commit
git commit -m "Descriptive message"

# 7. Push
git push
```

### Quick Workflow

```bash
# For tracked files only
git commit -am "Quick commit message"
```

### Interactive Workflow

```bash
# Choose what to commit
git add -p
git commit -m "Message"
```

---

## Useful Commands

### View What Will Be Committed

```bash
# Show staged changes
git diff --staged

# Show all changes (staged + unstaged)
git diff HEAD

# Show file names only
git diff --staged --name-only
```

### Skip Hooks

```bash
# Skip pre-commit hook
git commit --no-verify -m "Message"

# Skip all hooks
git commit --no-gpg-sign --no-verify -m "Message"
```

### Commit Templates

```bash
# Set commit template
git config --global commit.template ~/.gitmessage

# Template file (~/.gitmessage):
# Subject line (50 chars)
#
# Body (wrap at 72 chars)
# - Use bullet points
# - Explain why, not what
```

---

## Summary

**Git Add:**
- `git add file.txt` - Stage specific file
- `git add .` - Stage all files
- `git add -p` - Interactive staging
- `git add -u` - Stage only modified files

**Git Commit:**
- `git commit` - Open editor
- `git commit -m "message"` - Commit with message
- `git commit -a` - Commit all tracked files
- `git commit --amend` - Modify last commit

**Best Practices:**
- Atomic commits (one logical change)
- Meaningful messages
- Review before committing
- Commit often

---

**Next Steps:**
- Learn [Local vs Remote](./06-local-vs-remote.md)
- Study [Branching](./../advance/01-branching.md)
- Understand [Merging](./../advance/02-merging.md)
