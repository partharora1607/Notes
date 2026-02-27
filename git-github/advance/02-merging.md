# Git Merging

## 📚 Table of Contents
- [What is Merging?](#what-is-merging)
- [Basic Merge](#basic-merge)
- [Merge Types](#merge-types)
- [Merge Strategies](#merge-strategies)
- [Fast-Forward Merge](#fast-forward-merge)
- [Three-Way Merge](#three-way-merge)
- [Merge Commits](#merge-commits)
- [Aborting Merge](#aborting-merge)

---

## What is Merging?

**Merging** combines changes from different branches into one branch.

### Merge Visualization

```
Before merge:
main:     A---B---C
                \
feature:         D---E

After merge:
main:     A---B---C-----------M
                \           /
feature:         D---E-------/
```

---

## Basic Merge

### Merge Branch

```bash
# Switch to target branch
git checkout main

# Merge feature branch
git merge feature-branch

# Merge with message
git merge feature-branch -m "Merge feature branch"

# Merge without fast-forward (always create merge commit)
git merge --no-ff feature-branch

# Merge with fast-forward only (fail if not possible)
git merge --ff-only feature-branch
```

### Merge Multiple Branches

```bash
# Merge multiple branches
git merge branch1 branch2 branch3
```

---

## Merge Types

### 1. Fast-Forward Merge

Occurs when there are no new commits on the target branch.

```
Before:
main:     A---B
              \
feature:       C---D

After (fast-forward):
main:     A---B---C---D
```

**Command:**
```bash
git merge feature-branch
# Automatically fast-forwards if possible
```

### 2. Three-Way Merge

Occurs when both branches have new commits.

```
Before:
main:     A---B---C
              \
feature:       D---E

After (three-way):
main:     A---B---C-------M
              \         /
feature:       D---E---/
```

**Command:**
```bash
git merge feature-branch
# Creates merge commit M
```

### 3. Octopus Merge

Merges multiple branches at once.

```bash
git merge branch1 branch2 branch3
```

---

## Merge Strategies

### Default Strategy (Recursive)

```bash
# Uses recursive merge strategy
git merge feature-branch

# With options
git merge -s recursive -X ours feature-branch
git merge -s recursive -X theirs feature-branch
```

### Ours Strategy

Keeps current branch's version in conflicts.

```bash
git merge -s ours feature-branch
# Creates merge commit but ignores feature-branch changes
```

### Theirs Strategy

Uses incoming branch's version in conflicts.

```bash
git merge -s theirs feature-branch
# Uses feature-branch version for conflicts
```

### Ours vs Theirs Options

```bash
# In conflicts, prefer our changes
git merge -X ours feature-branch

# In conflicts, prefer their changes
git merge -X theirs feature-branch
```

---

## Fast-Forward Merge

### Enable Fast-Forward

```bash
# Allow fast-forward (default)
git merge feature-branch

# Force fast-forward only
git merge --ff-only feature-branch
# Fails if fast-forward not possible
```

### Disable Fast-Forward

```bash
# Always create merge commit
git merge --no-ff feature-branch

# Useful for:
# - Preserving branch history
# - Clear merge points
# - Better visualization
```

### Why Disable Fast-Forward?

```bash
# Without --no-ff:
main: A---B---C---D  # Can't see feature branch existed

# With --no-ff:
main: A---B---C-------M
          \         /
feature:   D---E---/  # Clear branch history
```

---

## Three-Way Merge

### How It Works

1. Find common ancestor (merge base)
2. Compare changes in both branches
3. Combine changes automatically
4. If conflicts, mark them for resolution

### Merge Base

```bash
# Find common ancestor
git merge-base main feature-branch

# Show merge base
git show $(git merge-base main feature-branch)

# Visualize merge base
git log --graph --oneline --all
```

---

## Merge Commits

### Merge Commit Structure

```
Merge commit M:
├── Parent 1: Current branch (main)
├── Parent 2: Merged branch (feature)
├── Author: Person who merged
└── Message: "Merge branch 'feature' into main"
```

### Custom Merge Message

```bash
# Merge with custom message
git merge feature-branch -m "Merge feature: Add user authentication"

# Or open editor
git merge feature-branch
# Edit merge message in editor
```

### Merge Commit Options

```bash
# Squash merge (combine into one commit)
git merge --squash feature-branch
git commit -m "Add feature"

# No commit (just update index)
git merge --no-commit feature-branch
# Review changes, then commit manually
```

---

## Aborting Merge

### Abort Merge

```bash
# Abort merge in progress
git merge --abort

# Or
git reset --merge

# Check status
git status
# Should show "nothing to commit, working tree clean"
```

### When to Abort

- Merge conflicts are too complex
- Realized you merged wrong branch
- Need to prepare differently
- Want to use different strategy

---

## Merge Scenarios

### Scenario 1: Simple Merge

```bash
# Feature branch is ahead of main
git checkout main
git merge feature-branch
# Fast-forward or three-way merge
```

### Scenario 2: Merge with Conflicts

```bash
git checkout main
git merge feature-branch
# Conflicts detected
# Resolve conflicts (see conflicts.md)
git add .
git commit
```

### Scenario 3: Merge Remote Branch

```bash
# Fetch remote changes
git fetch origin

# Merge remote branch
git merge origin/feature-branch

# Or pull (fetch + merge)
git pull origin feature-branch
```

### Scenario 4: Merge Tagged Release

```bash
# Merge specific tag
git merge v1.0.0

# Or merge commit
git merge abc123def456
```

---

## Best Practices

### Before Merging

```bash
# 1. Update your branch
git checkout main
git pull

# 2. Update feature branch
git checkout feature-branch
git merge main  # Or rebase

# 3. Test feature branch
# Run tests, check functionality

# 4. Merge to main
git checkout main
git merge feature-branch
```

### Merge Messages

```bash
# Good merge message
git merge feature-branch -m "Merge feature: Add user authentication

- Implements JWT-based auth
- Adds login/logout endpoints
- Includes password hashing

Closes #123"
```

### Clean Up After Merge

```bash
# Delete merged branch
git branch -d feature-branch

# Delete remote branch
git push origin --delete feature-branch
```

---

## Summary

**Merge Types:**
- Fast-forward: Linear history
- Three-way: Creates merge commit
- Octopus: Multiple branches

**Key Commands:**
- `git merge branch` - Merge branch
- `git merge --no-ff` - Force merge commit
- `git merge --ff-only` - Fast-forward only
- `git merge --abort` - Cancel merge

**Best Practices:**
- Update branches before merging
- Test before merging
- Use meaningful merge messages
- Clean up merged branches

---

**Next Steps:**
- Learn [Merging Conflicts](./03-conflicts.md)
- Study [Revert](./04-revert.md)
- Understand [Upstream](./05-upstream.md)
