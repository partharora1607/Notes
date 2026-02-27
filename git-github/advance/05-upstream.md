# Git Upstream

## 📚 Table of Contents
- [What is Upstream?](#what-is-upstream)
- [Setting Upstream](#setting-upstream)
- [Tracking Branches](#tracking-branches)
- [Upstream vs Origin](#upstream-vs-origin)
- [Common Upstream Operations](#common-upstream-operations)
- [Upstream Scenarios](#upstream-scenarios)

---

## What is Upstream?

**Upstream** refers to the remote branch that your local branch tracks. It's the "source" branch your local branch is based on.

### Upstream Relationship

```
Local Branch: feature
    ↓ (tracks)
Remote Branch: origin/feature
    ↑ (upstream)
```

### Why Upstream Matters

- **Simplifies commands**: `git push` instead of `git push origin branch`
- **Automatic tracking**: Git knows where to push/pull
- **Status information**: Shows ahead/behind status
- **Pull requests**: Easier to create PRs

---

## Setting Upstream

### When Pushing

```bash
# Push and set upstream
git push -u origin branch-name

# Or shorter
git push -u origin feature

# After this, just use:
git push
git pull
```

### For Existing Branch

```bash
# Set upstream for current branch
git branch --set-upstream-to=origin/branch-name

# Or shorter
git branch -u origin/branch-name

# Set upstream for specific branch
git branch -u origin/feature feature
```

### When Creating Branch

```bash
# Create branch from remote (auto-tracks)
git checkout -b feature origin/feature

# Or (Git 2.23+)
git switch -c feature origin/feature

# Or just checkout (auto-creates if remote exists)
git checkout feature
```

---

## Tracking Branches

### View Tracking Info

```bash
# Show tracking information
git branch -vv

# Output:
# * main     abc123 [origin/main: ahead 2] Latest commit
#   feature  def456 [origin/feature: behind 1] Feature work
```

### Check Upstream

```bash
# Show upstream for current branch
git rev-parse --abbrev-ref --symbolic-full-name @{u}

# Or
git branch --show-current | xargs git rev-parse --abbrev-ref --symbolic-full-name @{u}

# Show upstream URL
git config branch.main.remote
git config branch.main.merge
```

### Unset Upstream

```bash
# Remove upstream tracking
git branch --unset-upstream

# Or for specific branch
git branch --unset-upstream branch-name
```

---

## Upstream vs Origin

### Origin

**Origin** is the default name for the remote repository (usually your fork or the repo you cloned).

```bash
# View origin
git remote -v
# origin  https://github.com/yourname/repo.git (fetch)
# origin  https://github.com/yourname/repo.git (push)
```

### Upstream (Different Meaning)

In open source, **upstream** often refers to the original repository (not your fork).

```bash
# Add original repo as upstream
git remote add upstream https://github.com/original/repo.git

# Your setup:
# origin    → Your fork
# upstream  → Original repo
```

### Both Meanings

1. **Upstream branch**: The remote branch your local branch tracks
2. **Upstream remote**: The original repository (in fork workflow)

---

## Common Upstream Operations

### Push to Upstream

```bash
# With upstream set
git push

# Without upstream (explicit)
git push origin branch-name

# Push and set upstream
git push -u origin branch-name
```

### Pull from Upstream

```bash
# With upstream set
git pull

# Without upstream (explicit)
git pull origin branch-name

# Pull with rebase
git pull --rebase
```

### Fetch from Upstream

```bash
# Fetch from tracked upstream
git fetch

# Fetch from specific remote
git fetch origin
git fetch upstream
```

---

## Upstream Scenarios

### Scenario 1: First Push

```bash
# Create branch
git checkout -b feature

# Make commits
git add .
git commit -m "Add feature"

# Push and set upstream
git push -u origin feature

# Now upstream is set, future pushes are simple
git push
```

### Scenario 2: Clone and Track

```bash
# Clone repository
git clone https://github.com/user/repo.git

# Check tracking
git branch -vv
# * main  abc123 [origin/main] Latest commit
# Upstream already set!
```

### Scenario 3: Fork Workflow

```bash
# Clone your fork
git clone https://github.com/yourname/repo.git

# Add original as upstream
git remote add upstream https://github.com/original/repo.git

# View remotes
git remote -v
# origin    https://github.com/yourname/repo.git
# upstream  https://github.com/original/repo.git

# Fetch from upstream
git fetch upstream

# Merge upstream changes
git checkout main
git merge upstream/main

# Push to your fork
git push origin main
```

### Scenario 4: Update from Upstream

```bash
# Fetch from upstream remote
git fetch upstream

# Merge upstream/main into your main
git checkout main
git merge upstream/main

# Or rebase
git rebase upstream/main

# Push to your fork
git push origin main
```

### Scenario 5: Create PR from Upstream

```bash
# Create feature branch from upstream
git checkout -b feature upstream/main

# Or from your main
git checkout -b feature main

# Make changes
git add .
git commit -m "Add feature"

# Push to your fork
git push -u origin feature

# Create PR: yourname/repo feature → original/repo main
```

---

## Upstream Configuration

### View Upstream Config

```bash
# Show upstream for current branch
git config branch.main.remote
git config branch.main.merge

# Or view all branch configs
git config --get-regexp branch\.
```

### Manual Config

```bash
# Set upstream manually in config
git config branch.feature.remote origin
git config branch.feature.merge refs/heads/feature
```

---

## Common Issues

### Issue: No Upstream Set

```bash
# Error: "no upstream branch"
git push
# fatal: The current branch feature has no upstream branch.

# Solution:
git push -u origin feature
```

### Issue: Upstream Gone

```bash
# Remote branch deleted
git branch -vv
# feature  abc123 [origin/feature: gone] Feature work

# Solution: Unset upstream
git branch --unset-upstream

# Or set new upstream
git branch -u origin/new-branch
```

### Issue: Diverged Branches

```bash
# Local and remote diverged
git status
# Your branch and 'origin/feature' have diverged

# Solution:
git pull --rebase
# Or
git pull
# Resolve conflicts, then push
```

---

## Best Practices

### Always Set Upstream

```bash
# When pushing new branch
git push -u origin branch-name

# Makes future operations easier
```

### Keep Upstream Updated

```bash
# Regularly fetch from upstream
git fetch upstream

# Merge or rebase
git merge upstream/main
```

### Use Meaningful Names

```bash
# Clear remote names
git remote add upstream https://github.com/original/repo.git
git remote add origin https://github.com/yourname/repo.git
```

---

## Summary

**Key Concepts:**
- **Upstream branch**: Remote branch your local branch tracks
- **Upstream remote**: Original repository (in fork workflow)
- **Tracking**: Link between local and remote branch

**Key Commands:**
- `git push -u origin branch` - Push and set upstream
- `git branch -u origin/branch` - Set upstream
- `git branch -vv` - View tracking info
- `git branch --unset-upstream` - Remove tracking

**Best Practices:**
- Always set upstream when pushing
- Keep upstream updated
- Use clear remote names
- Check tracking with `git branch -vv`

---

**Next Steps:**
- Learn [Important Flags](./06-important-flags.md)
- Study [GitHub Authentication](./07-github-authentication.md)
- Review [Git Cheat Sheet](./../README.md#cheat-sheet)
