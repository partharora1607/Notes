# Basic Git Commands

## 📚 Table of Contents
- [Repository Setup](#repository-setup)
- [File Status](#file-status)
- [Viewing Changes](#viewing-changes)
- [Undoing Changes](#undoing-changes)
- [Viewing History](#viewing-history)
- [Working with Remotes](#working-with-remotes)

---

## Repository Setup

### Initialize Repository

```bash
# Create new Git repository
git init

# Initialize in existing directory
cd my-project
git init

# Initialize with branch name
git init -b main
```

### Clone Repository

```bash
# Clone from URL
git clone https://github.com/user/repo.git

# Clone to specific directory
git clone https://github.com/user/repo.git my-folder

# Clone specific branch
git clone -b feature-branch https://github.com/user/repo.git

# Shallow clone (only recent history)
git clone --depth 1 https://github.com/user/repo.git
```

---

## File Status

### Check Status

```bash
# Show status of working directory
git status

# Short format
git status -s
git status --short

# Show branch information
git status -b
git status --branch
```

**Status Output:**
- `??` - Untracked files
- `A` - Added (staged)
- `M` - Modified
- `D` - Deleted
- `R` - Renamed
- `C` - Copied

### Ignore Files

Create `.gitignore` file:

```bash
# Create .gitignore
touch .gitignore

# Common patterns:
node_modules/
*.log
.env
.DS_Store
dist/
build/
```

---

## Viewing Changes

### View Differences

```bash
# Show unstaged changes
git diff

# Show staged changes
git diff --staged
git diff --cached

# Show changes in specific file
git diff file.txt

# Show changes between commits
git diff commit1 commit2

# Show changes in branch
git diff main..feature

# Show word-level diff
git diff --word-diff

# Show statistics
git diff --stat
```

### View File History

```bash
# Show commit history
git log

# One line per commit
git log --oneline

# Show file changes
git log -p file.txt

# Show graph
git log --graph --oneline --all

# Show last N commits
git log -5

# Show commits by author
git log --author="John"

# Show commits in date range
git log --since="2024-01-01" --until="2024-12-31"
```

### View Specific Commit

```bash
# Show commit details
git show commit-hash

# Show commit with stats
git show --stat commit-hash

# Show only file names
git show --name-only commit-hash
```

---

## Undoing Changes

### Unstage Files

```bash
# Unstage all files
git reset

# Unstage specific file
git reset file.txt

# Unstage and keep changes
git reset HEAD file.txt
```

### Discard Changes

```bash
# Discard changes in working directory
git checkout -- file.txt

# Discard all changes
git checkout -- .

# Modern way (Git 2.23+)
git restore file.txt
git restore .

# Discard staged changes
git restore --staged file.txt
```

### Remove Files

```bash
# Remove file from Git and filesystem
git rm file.txt

# Remove from Git only (keep file)
git rm --cached file.txt

# Remove directory
git rm -r directory/
```

---

## Viewing History

### Log Commands

```bash
# Basic log
git log

# Compact one-line format
git log --oneline

# Show graph
git log --graph

# Show all branches
git log --all

# Show as graph with all branches
git log --graph --oneline --all

# Show last N commits
git log -10

# Show commits affecting specific file
git log -- file.txt

# Show commits by author
git log --author="John Doe"

# Show commits in date range
git log --since="2 weeks ago"
git log --until="2024-01-01"

# Show commits with message pattern
git log --grep="fix bug"

# Show commits with stats
git log --stat

# Show commits with patches
git log -p

# Custom format
git log --pretty=format:"%h - %an, %ar : %s"
```

### Log Format Options

```bash
# Predefined formats
git log --pretty=short
git log --pretty=medium  # default
git log --pretty=full
git log --pretty=fuller

# Custom format
git log --pretty=format:"%h | %an | %ar | %s"
```

**Format Placeholders:**
- `%h` - Abbreviated commit hash
- `%H` - Full commit hash
- `%an` - Author name
- `%ae` - Author email
- `%ar` - Author date (relative)
- `%ad` - Author date
- `%s` - Subject (commit message)
- `%b` - Body
- `%n` - Newline

### Reflog

```bash
# Show reflog (history of HEAD movements)
git reflog

# Show reflog for specific branch
git reflog show branch-name

# Show last N entries
git reflog -10
```

---

## Working with Remotes

### View Remotes

```bash
# List remotes
git remote

# List remotes with URLs
git remote -v

# Show remote details
git remote show origin
```

### Add Remote

```bash
# Add remote
git remote add origin https://github.com/user/repo.git

# Add remote with custom name
git remote add upstream https://github.com/original/repo.git
```

### Remove Remote

```bash
# Remove remote
git remote remove origin

# Or
git remote rm origin
```

### Rename Remote

```bash
# Rename remote
git remote rename old-name new-name
```

### Update Remote URL

```bash
# Change remote URL
git remote set-url origin https://github.com/user/new-repo.git

# Show current URL
git remote get-url origin
```

---

## Quick Reference

### Daily Workflow

```bash
# Check status
git status

# See what changed
git diff

# Stage changes
git add file.txt
git add .

# Commit
git commit -m "Your message"

# Push to remote
git push

# Pull latest changes
git pull
```

### Useful Aliases

```bash
# Add to .gitconfig
git config --global alias.st status
git config --global alias.co checkout
git config --global alias.br branch
git config --global alias.ci commit
git config --global alias.unstage 'reset HEAD --'
git config --global alias.last 'log -1 HEAD'
git config --global alias.visual '!gitk'
```

---

## Summary

**Essential Commands:**
- `git init` - Initialize repository
- `git clone` - Copy repository
- `git status` - Check status
- `git diff` - View changes
- `git log` - View history
- `git remote` - Manage remotes

**Daily Workflow:**
1. `git status` - Check what changed
2. `git add` - Stage changes
3. `git commit` - Save changes
4. `git push` - Send to remote
5. `git pull` - Get from remote

---

**Next Steps:**
- Learn [Git Configuration](./04-git-config.md)
- Study [Add and Commit](./05-add-commit.md)
- Understand [Local vs Remote](./06-local-vs-remote.md)
