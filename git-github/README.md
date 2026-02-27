# Git and GitHub Complete Guide

A comprehensive guide to Git and GitHub from basics to advanced topics, covering everything you need to know for version control and collaboration.

## 📚 Table of Contents

### Basics
1. [What is Git and GitHub](./basics/01-what-is-git-github.md) - Definitions, differences, how Git works
2. [How Git Works](./basics/02-how-git-works.md) - Internal mechanics, objects, commits, branches
3. [Basic Commands](./basics/03-basic-commands.md) - Essential Git commands
4. [Git Configuration](./basics/04-git-config.md) - Setup, aliases, configuration levels
5. [Add and Commit](./basics/05-add-commit.md) - Staging, committing, commit messages
6. [Local vs Remote](./basics/06-local-vs-remote.md) - Local repositories, remotes, push/pull

### Advanced
1. [Branching](./advance/01-branching.md) - Creating, switching, managing branches
2. [Merging](./advance/02-merging.md) - Merge types, strategies, fast-forward
3. [Merging Conflicts](./advance/03-conflicts.md) - Conflict resolution, strategies, tools
4. [Revert](./advance/04-revert.md) - Reverting commits, merges, strategies
5. [Upstream](./advance/05-upstream.md) - Tracking branches, upstream setup
6. [Important Flags](./advance/06-important-flags.md) - Essential Git flags and options
7. [GitHub Authentication](./advance/07-github-authentication.md) - SSH, HTTPS, tokens, setup

---

## 🚀 Quick Start

### Initial Setup

```bash
# Configure Git
git config --global user.name "Your Name"
git config --global user.email "your.email@example.com"
git config --global init.defaultBranch main

# Generate SSH key (for GitHub)
ssh-keygen -t ed25519 -C "your_email@example.com"
ssh-add ~/.ssh/id_ed25519
# Add public key to GitHub: Settings → SSH keys
```

### First Repository

```bash
# Initialize new repo
git init
git add .
git commit -m "Initial commit"

# Or clone existing
git clone https://github.com/user/repo.git
```

---

## 📋 Git Cheat Sheet

### Repository Setup

```bash
# Initialize repository
git init
git init -b main                    # With branch name

# Clone repository
git clone <url>
git clone <url> <directory>
git clone -b <branch> <url>         # Clone specific branch
```

### Basic Workflow

```bash
# Check status
git status
git status -s                       # Short format

# View changes
git diff                            # Unstaged changes
git diff --staged                   # Staged changes
git diff HEAD                       # All changes

# Stage changes
git add <file>
git add .                           # All files
git add -A                          # All files (including deleted)
git add -u                          # Only modified files
git add -p                          # Interactive staging

# Commit
git commit -m "Message"
git commit -am "Message"            # Add and commit tracked files
git commit --amend                  # Modify last commit
```

### Branching

```bash
# List branches
git branch                          # Local
git branch -r                       # Remote
git branch -a                       # All
git branch -vv                      # With tracking info

# Create branch
git branch <name>
git checkout -b <name>              # Create and switch
git switch -c <name>                # Modern way

# Switch branch
git checkout <name>
git switch <name>                   # Modern way

# Delete branch
git branch -d <name>                # Safe delete
git branch -D <name>                # Force delete
git push origin --delete <name>     # Delete remote
```

### Merging

```bash
# Merge branch
git merge <branch>
git merge --no-ff <branch>          # Force merge commit
git merge --ff-only <branch>        # Fast-forward only
git merge --squash <branch>         # Squash commits
git merge --abort                   # Cancel merge
```

### Remote Operations

```bash
# View remotes
git remote -v

# Add remote
git remote add <name> <url>
git remote add origin <url>

# Remove remote
git remote remove <name>

# Fetch
git fetch
git fetch <remote>
git fetch --all

# Pull
git pull
git pull --rebase
git pull <remote> <branch>

# Push
git push
git push -u origin <branch>        # Push and set upstream
git push --all                      # Push all branches
git push --tags                     # Push tags
git push --force                    # Force push (dangerous!)
git push --force-with-lease        # Safer force push
```

### History

```bash
# View log
git log
git log --oneline                   # One line per commit
git log --graph --oneline --all     # Visual graph
git log -10                          # Last 10 commits
git log --author="Name"              # By author
git log --since="2 weeks ago"        # Date range
git log --grep="pattern"            # Search messages
git log -p                          # With changes
git log --stat                      # With statistics

# View commit
git show <commit>
git show <commit> --stat            # With stats
```

### Undoing Changes

```bash
# Unstage
git reset
git reset <file>
git restore --staged <file>         # Modern way

# Discard changes
git checkout -- <file>
git restore <file>                  # Modern way
git restore .                       # All files

# Revert commit
git revert <commit>                 # Safe: creates new commit
git revert -m 1 <merge-commit>      # Revert merge

# Reset (dangerous!)
git reset --soft HEAD~1             # Keep changes staged
git reset --mixed HEAD~1            # Keep changes unstaged
git reset --hard HEAD~1             # Discard all (dangerous!)
```

### Stashing

```bash
# Stash changes
git stash
git stash save "Message"
git stash -u                        # Include untracked files

# List stashes
git stash list

# Apply stash
git stash apply                     # Keep stash
git stash pop                       # Apply and remove
git stash apply stash@{0}           # Apply specific stash

# Delete stash
git stash drop stash@{0}
git stash clear                     # Delete all
```

### Tags

```bash
# List tags
git tag

# Create tag
git tag <name>
git tag -a <name> -m "Message"      # Annotated tag
git tag <name> <commit>             # Tag specific commit

# Delete tag
git tag -d <name>
git push origin --delete <tag>      # Delete remote tag

# Push tags
git push --tags
git push origin <tag>
```

### Configuration

```bash
# View config
git config --list
git config --global --list
git config user.name

# Set config
git config --global user.name "Name"
git config --global user.email "email@example.com"
git config --global core.editor "vim"
git config --global init.defaultBranch main

# Aliases
git config --global alias.st status
git config --global alias.co checkout
git config --global alias.br branch
git config --global alias.ci commit
```

### Upstream/Tracking

```bash
# Set upstream
git push -u origin <branch>
git branch -u origin/<branch>

# View tracking
git branch -vv

# Unset upstream
git branch --unset-upstream
```

### Conflicts

```bash
# During merge conflict
git status                          # See conflicted files
git diff                            # View conflicts
# Edit files, remove conflict markers
git add <file>                      # Mark resolved
git commit                          # Complete merge

# Abort merge
git merge --abort
```

### GitHub Authentication

```bash
# SSH Setup
ssh-keygen -t ed25519 -C "email@example.com"
ssh-add ~/.ssh/id_ed25519
# Add public key to GitHub

# Test SSH
ssh -T git@github.com

# Change remote to SSH
git remote set-url origin git@github.com:user/repo.git

# HTTPS with token
# Create PAT on GitHub, use as password
git config --global credential.helper store
```

---

## 🔑 Key Concepts

### Git vs GitHub
- **Git**: Version control system (local)
- **GitHub**: Cloud hosting service (remote)

### Three States
1. **Working Directory**: Files you're editing
2. **Staging Area**: Files ready to commit
3. **Repository**: Committed snapshots

### Branch vs Commit
- **Commit**: Snapshot of repository
- **Branch**: Pointer to a commit

### Merge vs Rebase
- **Merge**: Creates merge commit, preserves history
- **Rebase**: Replays commits, linear history

### Local vs Remote
- **Local**: On your computer (`.git` folder)
- **Remote**: On server (GitHub, GitLab, etc.)

---

## 💡 Best Practices

### Commits
- ✅ Atomic commits (one logical change)
- ✅ Meaningful commit messages
- ✅ Commit often
- ❌ Don't commit broken code
- ❌ Don't commit large files

### Branches
- ✅ Use descriptive names
- ✅ Keep branches short-lived
- ✅ Delete merged branches
- ✅ Use consistent naming (feature/, bugfix/, etc.)

### Merging
- ✅ Update branches before merging
- ✅ Test before merging
- ✅ Use meaningful merge messages
- ✅ Clean up after merge

### Collaboration
- ✅ Pull before pushing
- ✅ Communicate with team
- ✅ Use pull requests
- ✅ Review code before merging

---

## 🛠️ Common Workflows

### Daily Workflow

```bash
# Start work
git pull                            # Get latest changes
git checkout -b feature/new-feature

# Make changes
git add .
git commit -m "Add feature"

# Push
git push -u origin feature/new-feature

# Create PR on GitHub, then merge
# Clean up
git checkout main
git pull
git branch -d feature/new-feature
```

### Fix Bug on Main

```bash
# Create hotfix branch
git checkout main
git pull
git checkout -b hotfix/critical-bug

# Fix bug
git add .
git commit -m "Fix critical bug"
git push -u origin hotfix/critical-bug

# Merge to main
git checkout main
git merge hotfix/critical-bug
git push
```

### Update Fork

```bash
# Add upstream
git remote add upstream <original-repo-url>

# Fetch upstream
git fetch upstream

# Merge upstream
git checkout main
git merge upstream/main
git push origin main
```

---

## 📚 Additional Resources

- [Official Git Documentation](https://git-scm.com/doc)
- [GitHub Docs](https://docs.github.com)
- [Atlassian Git Tutorials](https://www.atlassian.com/git/tutorials)
- [Git Visualizer](https://git-school.github.io/visualizing-git/)

---

## 🎯 Interview Topics

### Must Know
- Git basics (add, commit, push, pull)
- Branching and merging
- Conflict resolution
- Local vs remote
- SSH authentication

### Good to Know
- Git internals (objects, refs)
- Advanced merging strategies
- Rebase vs merge
- Git hooks
- Submodules

---

**Happy Coding! 🚀**
