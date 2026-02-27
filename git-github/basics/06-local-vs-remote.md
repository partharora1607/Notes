# Local vs Remote Repositories

## 📚 Table of Contents
- [Local Repository](#local-repository)
- [Remote Repository](#remote-repository)
- [Connecting Local to Remote](#connecting-local-to-remote)
- [Push and Pull](#push-and-pull)
- [Fetch vs Pull](#fetch-vs-pull)
- [Tracking Branches](#tracking-branches)
- [Common Scenarios](#common-scenarios)

---

## Local Repository

### What is a Local Repository?

A **local repository** is stored on your computer in the `.git` folder.

**Characteristics:**
- Stored on your machine
- Works offline
- Fast operations
- Full history
- Private by default

**Location:**
```
your-project/
├── .git/          # Local repository
├── file1.txt
├── file2.txt
└── ...
```

### Local Operations

```bash
# All these work offline
git init
git add
git commit
git branch
git merge
git log
git diff
```

---

## Remote Repository

### What is a Remote Repository?

A **remote repository** is stored on a server (GitHub, GitLab, etc.).

**Characteristics:**
- Stored on server
- Requires internet
- Shared with team
- Backup of code
- Collaboration hub

**Common Remote Hosts:**
- GitHub
- GitLab
- Bitbucket
- Azure DevOps
- Self-hosted servers

### Remote URL Formats

```bash
# HTTPS
https://github.com/user/repo.git

# SSH
git@github.com:user/repo.git

# Git protocol (rare)
git://github.com/user/repo.git
```

---

## Connecting Local to Remote

### Add Remote

```bash
# Add remote (usually called 'origin')
git remote add origin https://github.com/user/repo.git

# Add remote with custom name
git remote add upstream https://github.com/original/repo.git

# Verify
git remote -v
```

### View Remotes

```bash
# List remotes
git remote

# List with URLs
git remote -v

# Show remote details
git remote show origin
```

### Remove Remote

```bash
# Remove remote
git remote remove origin

# Or
git remote rm origin
```

### Change Remote URL

```bash
# Change URL
git remote set-url origin https://github.com/user/new-repo.git

# Change from HTTPS to SSH
git remote set-url origin git@github.com:user/repo.git

# Verify
git remote -v
```

---

## Push and Pull

### Push (Local → Remote)

```bash
# Push current branch to remote
git push

# Push specific branch
git push origin branch-name

# Push all branches
git push --all

# Push tags
git push --tags

# Push and set upstream
git push -u origin branch-name

# Force push (DANGEROUS!)
git push --force
git push -f
```

### Pull (Remote → Local)

```bash
# Pull from remote
git pull

# Pull from specific remote and branch
git pull origin main

# Pull with rebase
git pull --rebase

# Pull specific branch
git pull origin feature-branch
```

### First Push

```bash
# First time pushing
git push -u origin main

# -u sets upstream tracking
# After this, just use: git push
```

---

## Fetch vs Pull

### Git Fetch

**Fetch** downloads changes but doesn't merge them.

```bash
# Fetch from remote
git fetch

# Fetch from specific remote
git fetch origin

# Fetch specific branch
git fetch origin branch-name

# Fetch all remotes
git fetch --all

# Fetch with tags
git fetch --tags

# Prune deleted branches
git fetch --prune
```

**What fetch does:**
- Downloads commits from remote
- Updates remote-tracking branches
- Does NOT modify your working directory
- Does NOT merge changes

### Git Pull

**Pull** = Fetch + Merge

```bash
# Pull (fetch + merge)
git pull

# Pull with rebase (fetch + rebase)
git pull --rebase

# Pull from specific remote
git pull origin main
```

**What pull does:**
- Fetches changes from remote
- Merges them into current branch
- Modifies your working directory

### When to Use Fetch vs Pull

```bash
# Use fetch when you want to:
# - See what changed without merging
# - Review changes before merging
# - Update remote-tracking branches

git fetch
git log origin/main..main  # See what's new
git merge origin/main      # Merge when ready

# Use pull when you want to:
# - Get and merge changes immediately
# - Quick update

git pull
```

---

## Tracking Branches

### What is Tracking?

A **tracking branch** links your local branch to a remote branch.

### Set Upstream

```bash
# Push and set upstream
git push -u origin branch-name

# Set upstream for existing branch
git branch --set-upstream-to=origin/branch-name branch-name

# Short form
git branch -u origin/branch-name
```

### View Tracking

```bash
# Show tracking info
git branch -vv

# Output:
# * main     abc123 [origin/main] Latest commit
#   feature  def456 [origin/feature: ahead 2] Feature work
```

### Unset Upstream

```bash
# Remove tracking
git branch --unset-upstream branch-name
```

---

## Common Scenarios

### Scenario 1: Clone Repository

```bash
# Clone creates local repo with remote configured
git clone https://github.com/user/repo.git

# Now you have:
# - Local repository
# - Remote 'origin' already configured
# - Tracking branches set up

# Check
git remote -v
git branch -vv
```

### Scenario 2: Initialize and Push

```bash
# Create local repo
git init
git add .
git commit -m "Initial commit"

# Add remote
git remote add origin https://github.com/user/repo.git

# Push (first time)
git push -u origin main
```

### Scenario 3: Work with Multiple Remotes

```bash
# Add upstream (original repo)
git remote add upstream https://github.com/original/repo.git

# Add your fork
git remote add origin https://github.com/yourname/repo.git

# Fetch from both
git fetch upstream
git fetch origin

# Merge from upstream
git merge upstream/main
```

### Scenario 4: Update Local from Remote

```bash
# Method 1: Pull (fetch + merge)
git pull

# Method 2: Fetch then merge (safer)
git fetch
git log HEAD..origin/main  # See what's new
git merge origin/main

# Method 3: Fetch then rebase
git fetch
git rebase origin/main
```

### Scenario 5: Push Local Changes

```bash
# Check status
git status

# Make sure you're up to date
git pull

# Push your changes
git push

# If branch doesn't exist on remote
git push -u origin branch-name
```

---

## Remote-Tracking Branches

### What are Remote-Tracking Branches?

Remote-tracking branches are local references to remote branches.

**Format:** `remote-name/branch-name`

**Example:**
```
origin/main      # Tracks origin's main branch
origin/feature   # Tracks origin's feature branch
upstream/main    # Tracks upstream's main branch
```

### View Remote Branches

```bash
# List remote branches
git branch -r

# List all branches (local + remote)
git branch -a

# Show remote-tracking info
git branch -vv
```

### Checkout Remote Branch

```bash
# Create local branch from remote
git checkout -b feature origin/feature

# Or (Git 2.23+)
git switch -c feature origin/feature

# Or (auto-tracking)
git checkout feature
# Git automatically creates tracking branch
```

---

## Summary

**Local Repository:**
- On your computer
- Works offline
- `.git` folder

**Remote Repository:**
- On server (GitHub, etc.)
- Requires internet
- Shared with team

**Key Commands:**
- `git remote add` - Add remote
- `git push` - Send to remote
- `git pull` - Get from remote
- `git fetch` - Download without merging
- `git branch -u` - Set tracking

**Workflow:**
1. Work locally (commit)
2. Push to remote (share)
3. Pull from remote (update)
4. Fetch to review (safe)

---

**Next Steps:**
- Learn [Branching](./../advance/01-branching.md)
- Study [Merging](./../advance/02-merging.md)
- Understand [Conflicts](./../advance/03-conflicts.md)
