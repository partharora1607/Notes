# Git Branching

## 📚 Table of Contents
- [What are Branches?](#what-are-branches)
- [Creating Branches](#creating-branches)
- [Switching Branches](#switching-branches)
- [Listing Branches](#listing-branches)
- [Deleting Branches](#deleting-branches)
- [Branch Management](#branch-management)
- [Branch Strategies](#branch-strategies)

---

## What are Branches?

A **branch** is a pointer to a commit. It allows you to work on different features simultaneously.

### Why Use Branches?

- **Isolation**: Work on features without affecting main code
- **Experimentation**: Try ideas safely
- **Collaboration**: Multiple people work on different features
- **Organization**: Keep work organized

### Branch Visualization

```
main:     A---B---C
                \
feature:         D---E
```

---

## Creating Branches

### Create Branch

```bash
# Create new branch
git branch feature-branch

# Create and switch to branch
git checkout -b feature-branch

# Modern way (Git 2.23+)
git switch -c feature-branch

# Create from specific commit
git branch feature-branch abc123

# Create from tag
git branch feature-branch v1.0.0

# Create from remote branch
git branch feature-branch origin/feature-branch
```

### Create Branch from Remote

```bash
# Create local branch tracking remote
git checkout -b feature-branch origin/feature-branch

# Or (auto-tracking)
git checkout feature-branch
# Git creates local branch if remote exists
```

---

## Switching Branches

### Switch Branch

```bash
# Switch to branch
git checkout branch-name

# Modern way (Git 2.23+)
git switch branch-name

# Switch and create if doesn't exist
git checkout -b new-branch
git switch -c new-branch
```

### Switch with Uncommitted Changes

```bash
# Stash changes, switch, then pop
git stash
git checkout other-branch
git stash pop

# Or commit changes first
git add .
git commit -m "WIP"
git checkout other-branch
```

---

## Listing Branches

### List Branches

```bash
# List local branches
git branch

# List remote branches
git branch -r

# List all branches (local + remote)
git branch -a

# List with last commit
git branch -v

# List with tracking info
git branch -vv

# List merged branches
git branch --merged

# List not merged branches
git branch --no-merged

# List branches containing commit
git branch --contains abc123
```

### Branch Information

```bash
# Show current branch
git branch --show-current

# Or
git rev-parse --abbrev-ref HEAD

# Show branch details
git show-branch
```

---

## Deleting Branches

### Delete Local Branch

```bash
# Delete merged branch
git branch -d branch-name

# Force delete (even if not merged)
git branch -D branch-name

# Delete multiple branches
git branch -d branch1 branch2 branch3
```

### Delete Remote Branch

```bash
# Delete remote branch
git push origin --delete branch-name

# Or
git push origin :branch-name

# Delete remote tracking branch (local reference)
git branch -dr origin/branch-name
```

### Clean Up Branches

```bash
# Delete all merged branches (except current)
git branch --merged | grep -v "\*\|main\|master" | xargs -n 1 git branch -d

# Prune remote tracking branches
git remote prune origin

# Or
git fetch --prune
```

---

## Branch Management

### Rename Branch

```bash
# Rename current branch
git branch -m new-name

# Rename specific branch
git branch -m old-name new-name

# Rename and update remote
git branch -m old-name new-name
git push origin -u new-name
git push origin --delete old-name
```

### Compare Branches

```bash
# Show commits in branch1 not in branch2
git log branch1..branch2

# Show commits in both branches
git log branch1...branch2

# Show diff between branches
git diff branch1..branch2

# Show file differences
git diff branch1..branch2 -- file.txt
```

### Merge Base

```bash
# Find common ancestor
git merge-base branch1 branch2

# Show merge base commit
git show $(git merge-base branch1 branch2)
```

---

## Branch Strategies

### Git Flow

```
main (production)
  └── develop (development)
       ├── feature/user-auth
       ├── feature/payment
       └── release/v1.0.0
            └── hotfix/critical-bug
```

### GitHub Flow

```
main (always deployable)
  ├── feature/login
  ├── feature/dashboard
  └── feature/api
```

### Simple Strategy

```
main
  ├── feature-1
  ├── feature-2
  └── bugfix-1
```

---

## Common Branch Patterns

### Feature Branch

```bash
# Create feature branch
git checkout -b feature/user-authentication

# Work on feature
git add .
git commit -m "Add login form"

# Push feature branch
git push -u origin feature/user-authentication

# Create pull request, then merge
# Delete after merge
git branch -d feature/user-authentication
```

### Hotfix Branch

```bash
# Create from main
git checkout main
git checkout -b hotfix/critical-bug

# Fix bug
git add .
git commit -m "Fix critical bug"

# Merge to main and develop
git checkout main
git merge hotfix/critical-bug
git checkout develop
git merge hotfix/critical-bug
```

### Release Branch

```bash
# Create release branch
git checkout -b release/v1.0.0

# Final testing and fixes
git add .
git commit -m "Prepare release"

# Merge to main and develop
git checkout main
git merge release/v1.0.0
git tag v1.0.0
git checkout develop
git merge release/v1.0.0
```

---

## Summary

**Key Commands:**
- `git branch` - List/create branches
- `git checkout -b` - Create and switch
- `git switch -c` - Modern create and switch
- `git branch -d` - Delete branch
- `git branch -m` - Rename branch

**Best Practices:**
- Use descriptive branch names
- Delete merged branches
- Keep branches short-lived
- Use consistent naming (feature/, bugfix/, etc.)

---

**Next Steps:**
- Learn [Merging](./02-merging.md)
- Study [Conflicts](./03-conflicts.md)
- Understand [Revert](./04-revert.md)
