# Git Revert

## 📚 Table of Contents
- [What is Revert?](#what-is-revert)
- [Revert vs Reset](#revert-vs-reset)
- [Revert Commit](#revert-commit)
- [Revert Merge](#revert-merge)
- [Revert Multiple Commits](#revert-multiple-commits)
- [Revert Strategies](#revert-strategies)
- [Common Scenarios](#common-scenarios)

---

## What is Revert?

**Revert** creates a new commit that undoes changes from a previous commit. It's safe for shared branches.

### Key Characteristics

- **Safe**: Doesn't rewrite history
- **Creates new commit**: Undoes changes via new commit
- **Public-friendly**: Safe to use on shared branches
- **Non-destructive**: Original commits remain in history

### Revert Visualization

```
Before revert:
A---B---C---D

After revert D:
A---B---C---D---R
                (R reverts D)
```

---

## Revert vs Reset

### Git Revert

```bash
# Creates new commit
git revert commit-hash

# Safe for shared branches
# History preserved
# Can be pushed safely
```

### Git Reset

```bash
# Rewrites history
git reset --hard commit-hash

# Dangerous for shared branches
# History changed
# Requires force push
```

### When to Use Each

**Use Revert:**
- Shared/public branches
- Already pushed commits
- Want to preserve history

**Use Reset:**
- Local commits only
- Haven't pushed yet
- Want to rewrite history

---

## Revert Commit

### Basic Revert

```bash
# Revert last commit
git revert HEAD

# Revert specific commit
git revert abc123

# Revert with message
git revert abc123 -m "Revert feature X"

# Revert without committing (just stage)
git revert --no-commit abc123
```

### Revert Workflow

```bash
# 1. Find commit to revert
git log --oneline

# 2. Revert commit
git revert abc123

# 3. Edit commit message if needed
# (Opens editor)

# 4. Push changes
git push
```

### Revert Multiple Commits

```bash
# Revert range of commits (oldest to newest)
git revert abc123..def456

# Revert multiple specific commits
git revert abc123 def456 ghi789

# Revert in order (use --no-commit)
git revert --no-commit abc123
git revert --no-commit def456
git commit -m "Revert multiple commits"
```

---

## Revert Merge

### Revert Merge Commit

```bash
# Revert merge commit
git revert -m 1 merge-commit-hash

# -m 1 means: keep first parent (main branch)
# -m 2 means: keep second parent (feature branch)
```

### Why -m Flag?

Merge commits have multiple parents:

```
Merge commit M:
├── Parent 1: main (before merge)
└── Parent 2: feature (merged branch)
```

You need to specify which parent to revert to.

### Example

```bash
# Merge created commit abc123
git log --oneline
# abc123 Merge feature-branch into main

# Revert merge (keep main, remove feature)
git revert -m 1 abc123
```

---

## Revert Multiple Commits

### Revert Range

```bash
# Revert commits in range (exclusive)
git revert abc123^..def456

# Revert commits in range (inclusive)
git revert abc123..def456

# Note: Reverts in reverse order (newest first)
```

### Revert with Strategy

```bash
# Revert and auto-commit each
git revert abc123 def456

# Revert all, then commit once
git revert --no-commit abc123
git revert --no-commit def456
git commit -m "Revert multiple features"
```

---

## Revert Strategies

### Strategy: Ours

```bash
# In conflicts, keep current version
git revert -s ours abc123
```

### Strategy: Theirs

```bash
# In conflicts, use reverted version
git revert -s theirs abc123
```

### Strategy: Mainline

```bash
# For merge commits, specify mainline
git revert -m 1 merge-commit
```

---

## Common Scenarios

### Scenario 1: Revert Last Commit

```bash
# Made mistake in last commit
git revert HEAD

# Or if not pushed yet
git reset HEAD~1  # Safer if local only
```

### Scenario 2: Revert Feature

```bash
# Feature commit: abc123
git log --oneline
# abc123 Add user authentication

# Revert feature
git revert abc123 -m "Revert user authentication feature"

# Push
git push
```

### Scenario 3: Revert Merge

```bash
# Merge commit: def456
git log --oneline --graph
# def456 Merge feature-branch

# Revert merge
git revert -m 1 def456

# Push
git push
```

### Scenario 4: Revert with Conflicts

```bash
# Revert commit
git revert abc123

# Conflicts occur
# Resolve conflicts
vim file.txt
# Edit file, remove conflict markers

# Stage resolved file
git add file.txt

# Complete revert
git commit
```

---

## Revert Options

### No Commit

```bash
# Revert but don't commit (just stage)
git revert --no-commit abc123

# Review changes
git diff --cached

# Commit manually
git commit -m "Revert feature"
```

### Edit Message

```bash
# Revert and edit message
git revert --edit abc123

# Or specify message
git revert -m "Custom revert message" abc123
```

### Continue After Conflict

```bash
# After resolving conflicts
git revert --continue

# Or abort revert
git revert --abort
```

---

## Best Practices

### Before Reverting

```bash
# 1. Identify commit to revert
git log --oneline

# 2. Understand what will be reverted
git show abc123

# 3. Check if commit is merged
git branch --contains abc123

# 4. Backup if needed
git branch backup-before-revert
```

### After Reverting

```bash
# 1. Test reverted code
# Run tests, check functionality

# 2. Review changes
git show HEAD

# 3. Push if satisfied
git push

# 4. Communicate with team
# Let team know about revert
```

### Revert Message

```bash
# Good revert message
git revert abc123 -m "Revert user authentication feature

Reason: Causing login issues in production
Will re-implement with fixes in next release

Reverts commit abc123"
```

---

## Advanced Revert

### Revert and Re-apply

```bash
# Revert commit
git revert abc123

# Later, re-apply (revert the revert)
git revert HEAD
# This re-applies original commit
```

### Partial Revert

```bash
# Revert specific files from commit
git show abc123 -- file1.txt file2.txt | git apply -R

# Or manually
git revert --no-commit abc123
git reset HEAD file3.txt  # Don't revert this file
git commit -m "Partial revert"
```

---

## Summary

**Key Points:**
- Revert creates new commit (safe)
- Reset rewrites history (dangerous)
- Use revert for shared branches
- Use reset for local commits only

**Key Commands:**
- `git revert commit` - Revert commit
- `git revert -m 1 merge` - Revert merge
- `git revert --no-commit` - Revert without committing
- `git revert --abort` - Cancel revert

**Best Practices:**
- Understand what you're reverting
- Test after revert
- Communicate with team
- Use meaningful revert messages

---

**Next Steps:**
- Learn [Upstream](./05-upstream.md)
- Study [Important Flags](./06-important-flags.md)
- Understand [GitHub Authentication](./07-github-authentication.md)
